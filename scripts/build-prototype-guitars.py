"""Local-only Blender conversion. Originals are never overwritten.

blender --background --python scripts/build-prototype-guitars.py
Requires intake-guitar-assets.py --extract first. Generated candidates are ignored.
"""
import bpy
from mathutils import Matrix, Vector
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
INCOMING = ROOT / 'assets/incoming-3d'
WORK = json.loads((ROOT / 'docs/new-guitar-assets/intake.json').read_text(encoding='utf-8'))
EXTRACTED = {Path(r['path']).name: ROOT / r['extractedTo'] for r in WORK['files'] if 'extractedTo' in r}
OUT = ROOT / 'docs/new-guitar-assets'


def image(path, noncolor=False):
    im = bpy.data.images.load(str(path), check_existing=True)
    if noncolor:
        im.colorspace_settings.name = 'Non-Color'
    if max(im.size) > 1024:
        im.scale(1024, 1024)
    return im


def material(kind):
    mat = bpy.data.materials.new('Prototype PBR ' + kind)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get('Principled BSDF')

    def texture(path, noncolor=False):
        node = nodes.new('ShaderNodeTexImage')
        node.image = image(path, noncolor)
        return node.outputs['Color']

    if kind == 'acoustic':
        folder = EXTRACTED['textures.zip'] / '1k'
        prefix = 'Gitar_Low_lambert1_'
        links.new(texture(folder / (prefix + 'BaseColor.png')), bsdf.inputs['Base Color'])
        links.new(texture(folder / (prefix + 'Roughness.png'), True), bsdf.inputs['Roughness'])
        links.new(texture(folder / (prefix + 'Metallic.png'), True), bsdf.inputs['Metallic'])
        normal_color = texture(folder / (prefix + 'Normal.png'), True)
    else:
        folder = EXTRACTED['White+Variation+Textures.zip'] / 'White Variation Texutres'
        links.new(texture(folder / 'as_white_basecolour.png'), bsdf.inputs['Base Color'])
        packed = nodes.new('ShaderNodeSeparateColor')
        links.new(texture(folder / 'as_white_aorm.png', True), packed.inputs['Color'])
        links.new(packed.outputs['Green'], bsdf.inputs['Roughness'])
        links.new(packed.outputs['Blue'], bsdf.inputs['Metallic'])
        normal_color = texture(folder / 'as_white_normal.png', True)
    normal = nodes.new('ShaderNodeNormalMap')
    links.new(normal_color, normal.inputs['Color'])
    links.new(normal.outputs['Normal'], bsdf.inputs['Normal'])
    return mat


reports = []
for kind, filename in [('acoustic', 'Acoustic+guitar.fbx'), ('electric', 'angularstyle.glb')]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    source = INCOMING / filename
    if kind == 'acoustic':
        bpy.ops.import_scene.fbx(filepath=str(source))
        # Blender source: X width, Y instrument length, +Z front.
        basis = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
    else:
        bpy.ops.import_scene.gltf(filepath=str(source))
        # The source contains overlapping V and Explorer alternatives. Select angular.
        for obj in list(bpy.context.scene.objects):
            if obj.type != 'MESH' or obj.name != 'angular':
                bpy.data.objects.remove(obj, do_unlink=True)
        basis = Matrix(((0, 1, 0, 0), (-1, 0, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1)))
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == 'MESH']
    for obj in meshes:
        world = obj.matrix_world.copy()
        obj.parent = None
        obj.data.transform(basis @ world)
        obj.matrix_world = Matrix.Identity(4)
    points = [v.co.copy() for obj in meshes for v in obj.data.vertices]
    minimum = Vector(tuple(min(p[a] for p in points) for a in range(3)))
    maximum = Vector(tuple(max(p[a] for p in points) for a in range(3)))
    center = (minimum + maximum) / 2
    factor = 1.05 / (maximum.z - minimum.z)
    for obj in meshes:
        for vertex in obj.data.vertices:
            vertex.co = (vertex.co - center) * factor
        obj.data.update()
        obj.name = kind + '_complete_instrument'
        obj.data.materials.clear()
        obj.data.materials.append(material(kind))
        for polygon in obj.data.polygons:
            polygon.material_index = 0
        triangulate = obj.modifiers.new('Export triangles', 'TRIANGULATE')
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=triangulate.name)
    output = ROOT / f'assets/models/{kind}/prototype/{kind}-candidate.glb'
    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(output), export_format='GLB',
                              export_animations=False, export_skins=False,
                              export_yup=True, export_texcoords=True,
                              export_normals=True, export_tangents=True)
    # Record geometry in glTF coordinates (+Y neck, +Z visible face).
    points = [Vector((v.co.x, v.co.z, -v.co.y)) for obj in meshes for v in obj.data.vertices]
    reports.append({'kind': kind, 'source': filename, 'output': output.relative_to(ROOT).as_posix(),
                    'bytes': output.stat().st_size,
                    'bounds': {'min': [min(p[a] for p in points) for a in range(3)],
                               'max': [max(p[a] for p in points) for a in range(3)]}})

    # Orthographic calibration reference, not a substitute for WebGL verification.
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 16
    scene.render.resolution_x = 700
    scene.render.resolution_y = 1400
    scene.render.resolution_percentage = 100
    scene.world = bpy.data.worlds.new('Studio')
    scene.world.use_nodes = True
    tree = scene.world.node_tree
    env = tree.nodes.new('ShaderNodeTexEnvironment')
    env.image = bpy.data.images.load(str(INCOMING / 'studio_small_09_4k.exr'))
    tree.links.new(env.outputs['Color'], tree.nodes.get('Background').inputs['Color'])
    tree.nodes.get('Background').inputs['Strength'].default_value = 0.6
    bpy.ops.object.camera_add(location=(0, -3, 0))
    camera = bpy.context.object
    camera.rotation_euler = (Vector((0, 0, 0)) - camera.location).to_track_quat('-Z', 'Y').to_euler()
    camera.data.type = 'ORTHO'
    camera.data.ortho_scale = 1.2
    scene.camera = camera
    scene.render.filepath = str(INCOMING / '.working' / (kind + '-calibration.png'))
    bpy.ops.render.render(write_still=True)

(OUT / 'converted-models.json').write_text(json.dumps(reports, indent=2) + '\n', encoding='utf-8')
environment = bpy.data.images.load(str(INCOMING / 'studio_small_09_4k.exr'), check_existing=False)
environment.scale(1024, 512)
environment.file_format = 'HDR'
lighting = ROOT / 'assets/models/lighting/prototype/studio-small-09-1k.hdr'
lighting.parent.mkdir(parents=True, exist_ok=True)
environment.filepath_raw = str(lighting)
environment.save()
print(json.dumps(reports, indent=2))

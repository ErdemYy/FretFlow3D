"""Blender background inspection; run via blender --background --python ..."""
import bpy
import json
from pathlib import Path
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
records = []
for name in ('Acoustic+guitar.fbx', 'angularstyle.glb'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    path = ROOT / 'assets/incoming-3d' / name
    if path.suffix == '.fbx':
        bpy.ops.import_scene.fbx(filepath=str(path))
    else:
        bpy.ops.import_scene.gltf(filepath=str(path))
    objects = []
    for obj in bpy.context.scene.objects:
        if obj.type != 'MESH':
            continue
        points = [obj.matrix_world @ Vector(corner) for corner in obj.bound_box]
        obj.data.calc_loop_triangles()
        objects.append({'name': obj.name, 'vertices': len(obj.data.vertices),
                        'triangles': len(obj.data.loop_triangles),
                        'bounds': {'min': [min(p[a] for p in points) for a in range(3)],
                                   'max': [max(p[a] for p in points) for a in range(3)]},
                        'uvLayers': [uv.name for uv in obj.data.uv_layers],
                        'materials': [slot.material.name if slot.material else None for slot in obj.material_slots]})
    records.append({'file': name, 'meshes': objects,
                    'images': [{'name': im.name, 'path': im.filepath, 'size': list(im.size)} for im in bpy.data.images]})
out = ROOT / 'docs/new-guitar-assets/source-models.json'
out.write_text(json.dumps(records, indent=2) + '\n', encoding='utf-8')
print(json.dumps(records, indent=2))

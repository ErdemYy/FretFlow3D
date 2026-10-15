# FretFlow 3D Rendering Architecture

## Runtime choice

The Studio uses `@react-three/fiber/native` on top of Three.js and `expo-gl`. This keeps rendering native to the Expo GL surface on Android and iOS; there is no WebView. The installed React Three Fiber v9 line matches React 19, while Expo GL and Expo Asset are resolved for Expo SDK 57.

`GuitarViewport` owns React Native gestures and user-facing loading/error states. `GuitarScene` owns the GL canvas, GLTF loading, lighting, camera interpolation, model cloning, and the note target. Static `require()` calls in `modelRegistry.ts` make both GLB files part of Metro's asset graph.

## Lifecycle and resources

GLTF data is cached by React Three Fiber's loader. A per-mount scene clone prevents mutations from crossing model switches. Materials on that clone are cloned and disposed on unmount; source geometry and textures remain in the loader cache so switching back does not re-download or re-parse the model. The scene error boundary resets when the guitar type changes.

The loading overlay remains visible until the cloned scene is ready. A load/render exception removes the GL scene content and shows an explicit “3D görünüm devre dışı” state; it does not substitute a static guitar image.

## Interaction and quality

- One finger rotates the model. Practice mode intentionally limits vertical rotation more tightly.
- Two fingers change camera zoom between guarded limits.
- Reset restores rotation and zoom.
- Low/medium/high quality selects pixel ratio (`1.0`/`1.35`/`1.75`), antialiasing, and shadows. It is configurable in Settings.
- Acoustic/electric studio presets use a hemisphere fill, one key directional light, one rim spotlight, and one restrained fill point light. Only High renders a 1024² shadow map.
- The renderer uses sRGB output and ACES filmic tone mapping. Target/highway materials use restrained emissive highlights without per-marker point lights.

The current models contain multiple material groups, so draw calls are primarily asset-defined. Texture files are embedded in the GLB. Any future asset optimization should preserve visual quality, calibration, and attribution.

## Validation boundary

TypeScript, lint, geometry tests, asset parsing, and Android JavaScript export can be automated here. An accepted export must contain application routes, both production GLBs, and the offline audio bank; the OneDrive Files On-Demand checkout can otherwise produce a misleading empty-router bundle. These checks do not prove a native GPU frame was presented. Expo GL behavior, gesture feel, thermals, memory, and frame rate must be measured on physical Android and iOS devices; no 60 FPS claim is made.

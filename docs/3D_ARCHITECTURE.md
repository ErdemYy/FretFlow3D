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
- Low/medium/high quality selects pixel ratio, antialiasing, and shadows. It is configurable in Settings.
- Lighting uses one ambient, one directional, one spotlight, one fill point light, and a small target light.

The current models contain multiple material groups, so draw calls are primarily asset-defined. Texture files are embedded in the GLB. Any future asset optimization should preserve visual quality, calibration, and attribution.

## Validation boundary

TypeScript, lint, geometry tests, asset parsing, and Android JavaScript export can be automated here. Those checks do not prove a native GPU frame was presented. Expo GL behavior, gesture feel, thermals, memory, and frame rate must be measured on physical Android and iOS devices; no 60 FPS claim is made.

# Workstation renderer

[Three.js r188](https://github.com/mrdoob/three.js/tree/r188), released under the [MIT license](LICENSE), powers the optional interactive workstation. The runtime is local to this site and includes RoundedBoxGeometry, RoomEnvironment and the mergeGeometries function. No external 3D models or environment maps are needed.

Whitespace at the ends of embedded shader lines was trimmed for Git. The ESM build uses these exports from npm package `three@0.188.0`, bundled with esbuild using `--bundle --minify --format=esm --target=es2020`.

```js
export {Scene, Color, OrthographicCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, PlaneGeometry, BoxGeometry, CylinderGeometry, TorusGeometry, ExtrudeGeometry, Shape, CanvasTexture, SRGBColorSpace, DirectionalLight, HemisphereLight, WebGLRenderer, PMREMGenerator, PCFShadowMap, Vector2, Vector3, Raycaster, DoubleSide, LineDashedMaterial, Line, BufferGeometry, Float32BufferAttribute, ShadowMaterial, InstancedMesh, Matrix4} from "three";
export {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
export {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
export {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";
```

[Workstation code](../../workstation-model.js) · [Canvas fallback](../../workstation-fallback.js)

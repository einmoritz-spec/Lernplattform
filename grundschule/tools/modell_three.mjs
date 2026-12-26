/* Baut grundschule/modelle/three-klein.js: three.js, gekürzt auf das, was unsere 3D-Modelle brauchen.
   In einem leeren Ordner außerhalb des Repos: npm i three@0.188.0 esbuild, dann dort
   node <Repo>/grundschule/tools/modell_three.mjs
   Fehlt einem neuen Modell ein Name, hier ergänzen und neu bauen. */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const { build } = createRequire(process.cwd() + "/")("esbuild");
const NAMEN = `AdditiveBlending BackSide BufferAttribute BufferGeometry CanvasTexture ClampToEdgeWrapping Color ConeGeometry CylinderGeometry DataTexture DirectionalLight DoubleSide Float32BufferAttribute FrontSide Group
  HemisphereLight LineBasicMaterial LineLoop LineSegments LinearFilter LinearMipmapLinearFilter Matrix4 Mesh MeshBasicMaterial MeshPhysicalMaterial MeshStandardMaterial HalfFloatType FloatType NearestFilter NeutralToneMapping NoColorSpace PMREMGenerator PCFShadowMap
  PerspectiveCamera PlaneGeometry Points PointsMaterial Quaternion RGBAFormat Raycaster RedFormat RepeatWrapping SRGBColorSpace Scene ShaderMaterial SphereGeometry Sprite
  SpriteMaterial Texture UnsignedByteType Vector2 Vector3 Vector4 WebGLRenderer WebGLRenderTarget`.split(/\s+/);
await build({
  stdin: { contents: `export { ${NAMEN.join(", ")} } from "three";`, resolveDir: process.cwd() },
  bundle: true, minify: true, format: "esm", target: "es2020", legalComments: "none", banner: { js: "/* three.js 0.188.0, MIT-Lizenz, Copyright 2010-2026 three.js authors (threejs.org). Gekürzte Fassung, gebaut mit grundschule/tools/modell_three.mjs. */" },
  outfile: fileURLToPath(new URL("../modelle/three-klein.js", import.meta.url)),
});

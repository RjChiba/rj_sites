
let mouseX = 0, mouseY = 0; 
let windowHalfX = window.innerWidth / 2; 
let windowHalfY = window.innerHeight / 2;  

// シーンを追加 
const scene = new THREE.Scene(); 
scene.background = new THREE.Color(0x000000); 

// ライトを追加 
// 環境光 
const ambientLight = new THREE.AmbientLight(0xcccccc, 0.5); 
scene.add(ambientLight); 
// 太陽光 
const light = new THREE.DirectionalLight(0xFFFFFF, 1); 
scene.add(light); 
// ポイントライト 
const pointLight = new THREE.PointLight(0xffffff, 0.8); 
scene.add(pointLight); 
 
// カメラの追加 
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 2000); 
camera.position.z = 500; 
camera.position.y = 1000;
scene.add(camera);

// 1km四方の地面を追加 
const geometry = new THREE.PlaneGeometry( 1000, 1000 ); 
const material = new THREE.MeshBasicMaterial( {color: 0x666666, side: THREE.DoubleSide} ); 
// const plane = new THREE.Mesh( geometry, material ); 
// console.log(plane)
// plane.rotation.x = 90 * Math.PI / 180; 
// scene.add( plane ); 
 
// レンダラーを追加 
const renderer = new THREE.WebGLRenderer(); 
renderer.setPixelRatio(window.devicePixelRatio); 
renderer.setSize(window.innerWidth, window.innerHeight); 
document.body.appendChild(renderer.domElement);  
 
// OBJファイルを読み込む 

function getParams(key, default_ = null) {
  let url = new URL(window.location.href);
  let params = url.searchParams;
  console.log(params);
  return params.get(key) || default_
}

const filename = getParams("filename", "533946212");
const OBJFILE = `./gltf/LOD2/${filename}/${filename}_bldg_6677.obj`; 

// y-position of the ground
let objheight = 0;

const objLoader = new THREE.OBJLoader() 
objLoader.load(OBJFILE, (obj) => { 
  obj.traverse( function ( child ) {
    if ( child instanceof THREE.Mesh ) {
      child.material = material;
      child.material.transparent = true;
      child.material.opacity = 0.1;
      child.geometry.center();
      objheight = child.geometry.boundingBox.min.z;
    }
  })

  scene.add(obj); 

  obj.rotation.x = - 90 * Math.PI / 180;

}, undefined, (error) => { 
  console.error(error); 
}); 
 
// マウスイベントなどを設定 
// document.addEventListener('mousemove', onDocumentMouseMove); 
document.addEventListener('keydown', onDocumentKeyDown);
window.addEventListener('resize', onWindowResize); 

// 描画開始 
animate(); 

// 描画処理 
function animate() { 
  requestAnimationFrame(animate); 
  render(objheight);
} 
  
function render(height) { 
  camera.position.y -= Math.round((camera.position.y - height) * .05, 2);
  renderer.render(scene, camera); 

  // カメラの位置を表示
  let cameraPosition = document.getElementById('cameraPosition');
  let cameraRotation = document.getElementById('cameraRotation');
  cameraPosition.innerHTML = `Position: (x,y,z) = (${Math.round(camera.position.x * 10)/10},${Math.round(camera.position.y * 10)/10},${Math.round(camera.position.z * 10)/10})`;
  cameraRotation.innerHTML = `Rotation: (x,y,z) = (${Math.round(camera.rotation.x * 10)/10},${Math.round(camera.rotation.y * 10)/10},${Math.round(camera.rotation.z * 10)/10})`;
} 

// リサイズ時のカメラ調整 
function onWindowResize() { 
  windowHalfX = window.innerWidth / 2; 
  windowHalfY = window.innerHeight / 2; 
  camera.aspect = window.innerWidth / window.innerHeight; 
  camera.updateProjectionMatrix(); 
  renderer.setSize(window.innerWidth, window.innerHeight); 
} 

// キーボードイベント
async function onDocumentKeyDown(event) {

  // forward
  if (event.key === 'ArrowUp') {
    camera.position.z -= 10 * Math.cos(camera.rotation.y);
    camera.position.x -= 10 * Math.sin(camera.rotation.y);

  }

  // backward
  if (event.key === 'ArrowDown') {
    camera.position.z += 10 * Math.cos(camera.rotation.y);
    camera.position.x += 10 * Math.sin(camera.rotation.y);

  }

  let N = 60;

  // rotation
  if (event.key === 'ArrowLeft') {
    for (let i = 0; i <= N/10; i++) {
      // await sleep(1000/60);
      camera.rotation.y += Math.PI / 2 / N;
    }

  }

  if (event.key === 'ArrowRight') {
    for (let i = 0; i <= N/10; i++) {
      // await sleep(1000/60);
      camera.rotation.y -= Math.PI / 2 / N;
    }

  }
} 
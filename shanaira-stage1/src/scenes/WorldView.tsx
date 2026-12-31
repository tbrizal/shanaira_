import {useEffect} from 'react'
import {Canvas,useThree} from '@react-three/fiber'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {SCENES} from './worlds'
function Orbit(){
 const {camera,gl}=useThree()
 useEffect(()=>{const c=new OrbitControls(camera,gl.domElement);c.target.set(0,2,0);c.enablePan=false;c.minDistance=10;c.maxDistance=34;c.maxPolarAngle=1.45;c.update();return()=>c.dispose()},[camera,gl])
 return null
}
export default function WorldView({index,high}:{index:number,high:boolean}){
 const {View,sky,light}=SCENES[index]
 return <Canvas key={`${index}${high}`} shadows={high} dpr={high?[1,2]:1} camera={{position:[0,10,24],fov:50}} style={{touchAction:'none'}}>
  <color attach="background" args={[sky]}/><fog attach="fog" args={[sky,28,65]}/>
  <hemisphereLight args={['#fff5fb','#7a6aa8',light]}/>
  <directionalLight position={[8,15,10]} intensity={light} castShadow={high} shadow-mapSize={[1024,1024]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}/>
  <View/><Orbit/>
 </Canvas>
}

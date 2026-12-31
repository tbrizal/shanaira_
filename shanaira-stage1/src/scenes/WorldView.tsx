import {Canvas} from '@react-three/fiber'
import Play from '../characters/Play'
import Pad from '../characters/Pad'
import {SCENES} from './worlds'
export default function WorldView({index,high,dress}:{index:number,high:boolean,dress:string}){
 const {View,sky,light}=SCENES[index]
 return <><Canvas key={`${index}${high}`} shadows={high} dpr={high?[1,2]:1} camera={{position:[0,10,24],fov:50}} style={{touchAction:'none'}}>
  <color attach="background" args={[sky]}/><fog attach="fog" args={[sky,28,65]}/>
  <hemisphereLight args={['#fff5fb','#7a6aa8',light]}/>
  <directionalLight position={[8,15,10]} intensity={light} castShadow={high} shadow-mapSize={[1024,1024]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}/>
  <View/><Play dress={dress} limit={index===2?14:18}/>
 </Canvas><Pad/></>
}

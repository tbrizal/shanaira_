import {Canvas} from '@react-three/fiber'
import {SCENES} from './worlds'
import {Crystal,Party} from './extras'
import Play from '../characters/Play'
import Pad from '../characters/Pad'
type Props={index:number,high:boolean,dress:string,got:number,need:number,onGet:()=>void,party?:boolean,blown?:boolean}
export default function WorldView({index,high,dress,got,need,onGet,party,blown}:Props){
 const {View,sky,light}=SCENES[index]
 return <><Canvas key={`${index}${high}`} shadows={high} dpr={high?[1,2]:1} camera={{position:[0,6,20],fov:55}}>
  <color attach="background" args={[party?'#6b4fa8':sky]}/><fog attach="fog" args={[party?'#6b4fa8':sky,28,65]}/>
  <hemisphereLight args={['#fff5fb','#7a6aa8',light]}/>
  <directionalLight position={[8,15,10]} intensity={light} castShadow={high}/>
  <View/><Play dress={dress} limit={index===2?14:18}/>
  {!party&&got<need&&<Crystal key={got} world={index} n={got} onGet={onGet}/>}
  {party&&<Party blown={!!blown}/>}
 </Canvas>{!party&&<Pad/>}</>
}

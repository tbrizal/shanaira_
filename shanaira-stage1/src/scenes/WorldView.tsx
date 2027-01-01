import {Canvas} from '@react-three/fiber'
import {SCENES} from './worlds'
import {Crystal,Party,Portal,Bits} from './extras'
import Play from '../characters/Play'
import {OBSTACLES} from './obstacles'
import Pad from '../characters/Pad'
type Props={index:number,high:boolean,dress:string,got:number,need:number,onGet:()=>void,onPortal:()=>void,gate?:boolean,party?:boolean,blown?:boolean}
export default function WorldView({index,high,dress,got,need,onGet,onPortal,gate,party,blown}:Props){
 const {View,sky,light}=SCENES[index]
 return <><Canvas key={`${index}${high}${!!party}`} shadows={high} dpr={high?[1,2]:1} camera={{position:[0,6,20],fov:55}}>
  <color attach="background" args={[party?'#6b4fa8':sky]}/><fog attach="fog" args={[party?'#6b4fa8':sky,50,120]}/>
  <hemisphereLight args={['#fff5fb','#7a6aa8',light]}/>
  <directionalLight position={[8,15,10]} intensity={light} castShadow={high}/>
  <View open={gate||party}/><Play party={party} world={index} gate={gate} solid={party?[...OBSTACLES[index],[2.6,9,1.4]]:OBSTACLES[index]} dress={dress} limit={index===2?14:31}/>
  {!party&&got<need&&<Crystal key={got} world={index} n={got} onGet={onGet}/>}
  {!party&&index<2&&got>=need&&<Portal onEnter={onPortal}/>}
  {gate&&<Bits n={160} y={9} fall={2}/>}
  {party&&<Party blown={!!blown}/>}
 </Canvas>{!party&&!gate&&<Pad/>}</>
}

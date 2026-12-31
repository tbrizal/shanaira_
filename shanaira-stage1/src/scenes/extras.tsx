import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import * as THREE from 'three'
import {M,ball,cyl,cone,Float,Rainbow,RAINBOW,around,rnd,V} from './parts'
import {input} from '../characters/input'
import {STAIRS,top} from './obstacles'
const stair=(w:number,i:number):V=>{const t=top(w,STAIRS[w][i]);return [t.x,t.y,t.z]}
// [x, tinggi pijakan, z]
const SPOTS:V[][]=[[[0,0,27],stair(0,0),[-23,0,-12],stair(0,1),[26,0,2],stair(0,2),stair(0,3)],[stair(1,0),stair(1,1),stair(1,2)],[[-9,0,3],[9,0,1],[-6,0,10]]]
export function Crystal({world,n,onGet}:{world:number,n:number,onGet:()=>void}){
 const ref=useRef<THREE.Group>(null),beam=useRef<THREE.Group>(null),done=useRef(false),age=useRef(0),p=SPOTS[world][n]
 useFrame(({clock},dt)=>{const t=clock.elapsedTime,g=ref.current!;age.current+=Math.min(dt,.1)
  g.position.set(p[0],p[1]+1.3,p[2]);g.rotation.y=t*2
  beam.current!.position.set(p[0],p[1]+6,p[2]);beam.current!.visible=world===2||age.current>60
  if(!done.current&&Math.hypot(input.px-p[0],input.pz-p[2])<1.5&&input.py>p[1]-.1){done.current=true;onGet()}})
 return <><group ref={ref}><M s={[.45,.75,.45]} c={RAINBOW[(world*2+n)%6]} glow={.7} g={<octahedronGeometry/>}/></group><group ref={beam}><M s={[.08,8,.08]} c="#fff6a8" glow={1} g={cyl}/></group></>
}
export function Bits({n,y,fall}:{n:number,y:number,fall:number}){
 const ref=useRef<THREE.Group>(null)
 useFrame(({clock})=>ref.current!.children.forEach((c,i)=>{c.position.y=y-((clock.elapsedTime*fall+rnd(i,6)*y)%y);c.rotation.set(clock.elapsedTime+i,i,0)}))
 return <group ref={ref}>{Array.from({length:n},(_,i)=>{const [x,,z]=around(i,1,12);return <mesh key={i} position={[x,0,z+5]}><planeGeometry args={[.18,.28]}/><meshBasicMaterial color={RAINBOW[i%6]} side={2}/></mesh>})}</group>
}
function Firework({p,i}:{p:V,i:number}){
 const ref=useRef<THREE.Group>(null)
 useFrame(({clock})=>ref.current!.scale.setScalar(.1+((clock.elapsedTime*.6+i*.37)%1)*3))
 return <group ref={ref} position={p}>{Array.from({length:18},(_,j)=>{const a=j/18*6.28;return <M key={j} p={[Math.cos(a),Math.sin(a),0]} s={.05} c={RAINBOW[(i+j%2)%6]} glow={1} g={ball}/>})}</group>
}
export function Party({blown}:{blown:boolean}){return <>
 <group position={[2.6,0,9]}>
  <M p={[0,.4,0]} s={[1.3,.8,1.3]} c="#ffb6d5" g={cyl}/><M p={[0,1.1,0]} s={[.95,.6,.95]} c="#fff4e6" g={cyl}/>
  {Array.from({length:7},(_,i)=>{const a=i/7*6.28;return <group key={i} position={[Math.cos(a)*.65,1.4,Math.sin(a)*.65]}><M p={[0,.22,0]} s={[.05,.45,.05]} c={RAINBOW[i%6]} g={cyl}/>{!blown&&<M p={[0,.58,0]} s={[.09,.22,.09]} c="#ffb629" glow={1} g={cone}/>}</group>})}
 </group>
 <Rainbow p={[0,1,-4]} s={1.9}/>
 {[-4,-2.8,5,6.2].map((x,i)=><Float key={x} p={[x,1,7+i%2]}><M s={.45} c={RAINBOW[i]} g={ball}/><M p={[0,.55,0]} s={.3} c={RAINBOW[i]} g={ball}/><M p={[0,.95,0]} s={[.06,.3,.06]} c="#ffd35c" g={cone}/></Float>)}
 {([[-6,7,-2],[5,8,-3],[0,10,-5]] as V[]).map((p,i)=><Firework key={i} p={p} i={i}/>)}
 <Bits n={120} y={9} fall={1.6}/></>}

export function Portal({onEnter}:{onEnter:()=>void}){
 const ref=useRef<THREE.Group>(null),done=useRef(false)
 useFrame(({clock})=>{ref.current!.rotation.z=clock.elapsedTime;if(!done.current&&Math.hypot(input.px,input.pz-1)<1.3){done.current=true;onEnter()}})
 return <group position={[0,2,1]}><group ref={ref}>{RAINBOW.map((c,i)=><M key={c} c={c} glow={.8} r={[0,0,i]} g={<torusGeometry args={[1.9-i*.25,.11,10,40,5.6]}/>}/>)}</group></group>
}

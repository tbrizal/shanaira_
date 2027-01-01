import {useMemo} from 'react'
import * as THREE from 'three'
import {M,ball} from '../scenes/parts'
const HAIR='#432a20',SKIN='#ffd2ae'
function paint(draw:(c:CanvasRenderingContext2D)=>void){
 const el=document.createElement('canvas');el.width=el.height=256;draw(el.getContext('2d')!)
 const t=new THREE.CanvasTexture(el);t.colorSpace=THREE.SRGBColorSpace;return t
}
const oval=(c:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,color:string)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
export function useFloral(base:string){
 return useMemo(()=>{const t=paint(c=>{c.fillStyle=base;c.fillRect(0,0,256,256)
  for(let i=0;i<48;i++){const x=(i%8)*32+(i%16<8?8:24),y=Math.floor(i/8)*44+16
   for(let k=0;k<5;k++)oval(c,x+Math.cos(k*1.256)*6,y+Math.sin(k*1.256)*6,4,4,i%3?'#fff6d8':'#8f9fd8')
   oval(c,x,y,3,3,'#f2b63d')}});t.wrapS=THREE.RepeatWrapping;t.repeat.set(2,1);return t},[base])
}
const Hair=({g,p,side}:{g:JSX.Element,p:[number,number,number],side?:boolean})=><mesh position={p} castShadow>{g}<meshStandardMaterial color={HAIR} roughness={.55} side={side?THREE.DoubleSide:THREE.FrontSide}/></mesh>
// titik di permukaan wajah (x,y dari pusat kepala)
const front=(x:number,y:number,lift=0):[number,number,number]=>[x,2.17+y,Math.sqrt(Math.max(0,.56*.56-x*x-y*y))+lift]
const Arc=({x,y,r,tube,color,flip}:{x:number,y:number,r:number,tube:number,color:string,flip?:boolean})=><mesh position={front(x,y,.008)} rotation={[0,Math.asin(x/.56),flip?Math.PI+.45:.45]}><torusGeometry args={[r,tube,8,24,Math.PI-.9]}/><meshBasicMaterial color={color}/></mesh>
export default function Head(){
 return <>
  <M p={[0,2.17,0]} s={.56} c={SKIN} g={ball} glow={.1}/>
  {[-1,1].map(s=><group key={s}>
   <group position={front(s*.2,-.04,-.012)} rotation={[0,s*.36,0]}>
    <mesh scale={[.082,.105,.035]}><sphereGeometry args={[1,24,18]}/><meshStandardMaterial color="#2b1610" roughness={.25}/></mesh>
    <mesh position={[.028,.038,.034]} scale={.027}><sphereGeometry/><meshBasicMaterial color="#fff"/></mesh>
    <mesh position={[-.028,-.04,.033]} scale={.012}><sphereGeometry/><meshBasicMaterial color="#fff"/></mesh>
   </group>
   <Arc x={s*.2} y={0} r={.1} tube={.011} color="#4a2c22"/>
   <mesh position={front(s*.31,-.17,.004)} rotation={[.3,s*.6,0]} scale={[1,.65,1]}><circleGeometry args={[.085,24]}/><meshBasicMaterial color="#ff8f98" transparent opacity={.45}/></mesh>
  </group>)}
  <Arc x={0} y={-.15} r={.095} tube={.017} color="#c65660" flip/>
  {/* poni rata berhelai dan rambut panjang halus */}
  <Hair p={[0,2.18,0]} side g={<sphereGeometry args={[.6,48,24,0,Math.PI*2,0,1.36]}/>}/>
  <Hair p={[0,2.18,0]} side g={<sphereGeometry args={[.598,40,24,Math.PI/2+1.1,Math.PI*2-2.2,0,2.25]}/>}/>
  <M p={[0,1.68,-.27]} s={[.62,.82,.3]} c={HAIR} g={ball}/>
  {[-.5,.5].map(x=><M key={x} p={[x,1.77,.02]} s={[.13,.62,.17]} r={[0,0,x*.16]} c={HAIR} g={ball}/>)}
 </>
}

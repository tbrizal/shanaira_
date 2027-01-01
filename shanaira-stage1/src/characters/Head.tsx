import {useMemo} from 'react'
import * as THREE from 'three'
import {M,ball,cyl} from '../scenes/parts'
const HAIR='#34211c',SKIN='#f9cfae'
function paint(draw:(c:CanvasRenderingContext2D)=>void){
 const el=document.createElement('canvas');el.width=el.height=256;draw(el.getContext('2d')!)
 const t=new THREE.CanvasTexture(el);t.colorSpace=THREE.SRGBColorSpace;return t
}
const oval=(c:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,color:string)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
const curve=(c:CanvasRenderingContext2D,a:number[],w:number,color:string)=>{c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[2],a[3],a[4],a[5]);c.stroke()}
const face=(c:CanvasRenderingContext2D)=>{for(const s of [-1,1]){const x=128+s*44
  curve(c,[x-21,103,x,94,x+21,103],5,'#5a3a2e')
  oval(c,x,127,19,15,'#fff');oval(c,x,128,13,14,'#2a1712');oval(c,x+5,122,5,5,'#fff');oval(c,x-4,134,2,2,'#fff')
  curve(c,[x-22,123,x,105,x+22,121],5,'#24130f')
  const g=c.createRadialGradient(x+s*16,160,2,x+s*16,160,27);g.addColorStop(0,'#f0807099');g.addColorStop(1,'#f0807000');oval(c,x+s*16,160,27,22,g as unknown as string)}
 curve(c,[121,153,128,159,135,153],3,'#d9957a')
 curve(c,[103,176,128,199,153,174],7,'#c4585c');curve(c,[108,177,128,183,148,176],3,'#e8898a')}
export function useFloral(base:string){
 return useMemo(()=>{const t=paint(c=>{c.fillStyle=base;c.fillRect(0,0,256,256)
  for(let i=0;i<48;i++){const x=(i%8)*32+(i%16<8?8:24),y=Math.floor(i/8)*44+16
   for(let k=0;k<5;k++)oval(c,x+Math.cos(k*1.256)*6,y+Math.sin(k*1.256)*6,4,4,i%3?'#fff6d8':'#8f9fd8')
   oval(c,x,y,3,3,'#f2b63d')}});t.wrapS=THREE.RepeatWrapping;t.repeat.set(2,1);return t},[base])
}
const Hair=({g,p,side}:{g:JSX.Element,p:[number,number,number],side?:boolean})=><mesh position={p} castShadow>{g}<meshStandardMaterial color={HAIR} roughness={.55} side={side?THREE.DoubleSide:THREE.FrontSide}/></mesh>
export default function Head(){
 const map=useMemo(()=>paint(face),[])
 return <>
  <M p={[0,2.15,0]} s={[.55,.54,.53]} c={SKIN} g={ball}/>
  <mesh position={[0,2.15,0]} scale={[1,.98,.97]}><sphereGeometry args={[.556,32,32,Math.PI/2-.9,1.8,.9,1.5]}/><meshStandardMaterial map={map} transparent roughness={.8}/></mesh>
  <M p={[0,2.05,.53]} s={[.035,.03,.035]} c={SKIN} g={ball}/>
  {/* poni rata, rambut belakang panjang, dan dua juntaian depan */}
  <Hair p={[0,2.16,0]} side g={<sphereGeometry args={[.59,40,20,0,Math.PI*2,0,1.37]}/>}/>
  <Hair p={[0,2.16,0]} side g={<sphereGeometry args={[.585,32,24,Math.PI/2+1.05,Math.PI*2-2.1,0,2.2]}/>}/>
  <Hair p={[0,1.5,-.04]} side g={<cylinderGeometry args={[.56,.66,1.35,32,1,true,Math.PI-1.9,3.8]}/>}/>
  {[-.47,.47].map(x=><M key={x} p={[x,1.62,.17]} s={[.12,.68,.11]} r={[0,0,x*.12]} c={HAIR} g={ball}/>)}
  {[-.3,-.1,.12,.32].map(x=><M key={x} p={[x,2.38,.535-x*x*.5]} s={[.008,.19,.008]} r={[-.35,0,x*.2]} c="#6b4637" g={cyl}/>)}
 </>
}

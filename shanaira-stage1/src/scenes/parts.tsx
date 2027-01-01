import {useLayoutEffect,useMemo,useRef,ReactNode} from 'react'
import {useFrame} from '@react-three/fiber'
import * as THREE from 'three'
export type V=[number,number,number]
export const RAINBOW=['#ff7fab','#ffab7a','#ffe36e','#9be8b0','#8fd0ff','#c3a1ff']
export const rnd=(i:number,n=1)=>{const x=Math.sin(i*127.1+n*311.7)*43758.5;return x-Math.floor(x)}
export const around=(i:number,min:number,max:number):V=>{const a=rnd(i)*Math.PI*2,r=min+rnd(i,2)*(max-min);return [Math.cos(a)*r,0,Math.sin(a)*r]}
export function M({p,s,c,g,glow=0,r}:{p?:V,s?:V|number,c:string,g:ReactNode,glow?:number,r?:V}){
 return <mesh position={p} scale={s} rotation={r} castShadow receiveShadow>{g}<meshStandardMaterial color={c} emissive={c} emissiveIntensity={glow} roughness={.7} toneMapped={c!=='#ffd2ae'}/></mesh>
}
export const ball=<sphereGeometry args={[1,20,14]}/>
export const cyl=<cylinderGeometry args={[1,1,1,20]}/>
export const cone=<coneGeometry args={[1,1,20]}/>
export function Scatter({n,colors,size,y,min=3,max=18}:{n:number,colors:string[],size:number,y:number,min?:number,max?:number}){
 const ref=useRef<THREE.InstancedMesh>(null)
 useLayoutEffect(()=>{const o=new THREE.Object3D(),c=new THREE.Color();for(let i=0;i<n;i++){o.position.set(...around(i,min,max));o.position.y=y;o.scale.setScalar(size*(.6+rnd(i,3)));o.updateMatrix();ref.current!.setMatrixAt(i,o.matrix);ref.current!.setColorAt(i,c.set(colors[i%colors.length]))}
  ref.current!.instanceMatrix.needsUpdate=true},[n])
 return <instancedMesh ref={ref} args={[undefined,undefined,n]}>{ball}<meshStandardMaterial/></instancedMesh>
}
export function Sparkles({n,color}:{n:number,color:string}){
 const ref=useRef<THREE.Points>(null)
 const pos=useMemo(()=>new Float32Array(Array.from({length:n},(_,i)=>{const [x,,z]=around(i+99,1,18);return [x,.5+rnd(i,5)*7,z]}).flat()),[n])
 useFrame(({clock})=>{ref.current!.position.y=Math.sin(clock.elapsedTime*.7)*.4;ref.current!.rotation.y=clock.elapsedTime*.02})
 return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry><pointsMaterial color={color} size={.15}/></points>
}
export function Float({p,children}:{p:V,children:ReactNode}){
 const ref=useRef<THREE.Group>(null)
 useFrame(({clock})=>{ref.current!.position.y=p[1]+Math.sin(clock.elapsedTime+p[0])*.35})
 return <group ref={ref} position={p}>{children}</group>
}
export const Rainbow=({p,s=1}:{p:V,s?:number})=><group position={p} scale={s}>{RAINBOW.map((c,i)=><M key={c} c={c} glow={.35} g={<torusGeometry args={[6-i*.35,.18,10,60,Math.PI]}/>}/>)}</group>
export const Waterfall=({p}:{p:V})=><group position={p}><M p={[0,2,-.8]} s={[3,4,1.4]} c="#a99bc4" g={<boxGeometry/>}/><M p={[0,2,0]} s={[1.3,4,.2]} c="#8fe0ff" glow={.4} g={<boxGeometry/>}/><M p={[0,.05,1]} s={[2,.1,2]} c="#8fe0ff" g={cyl}/></group>

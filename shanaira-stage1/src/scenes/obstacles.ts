import {around,rnd} from './parts'
type C=[number,number,number] // x, z, radius
const many=(n:number)=>Array.from({length:n},(_,i)=>i)
const at=(i:number,min:number,max:number,r:number,dx=0,dz=0):C=>{const [x,,z]=around(i,min,max);return [x+dx,z+dz,r]}
export const OBSTACLES:C[][]=[
 [...many(12).map(i=>at(i,8,15,.9)),...many(7).map((i):C=>[Math.cos(i/7*6.28)*18,Math.sin(i/7*6.28)*18,3.8]),[11,-6,1.9],[-6.7,-11,1.3],[6.7,-11,1.3]],
 [...many(14).map(i=>at(i,5,16,.7*(.6+rnd(i,4)*1.6))),...many(10).map(i=>at(i+40,13,19,.8)),...many(16).map(i=>at(i+70,3,6,.35,-8,4)),[5,3,3.3],[-3,-12,1.9]],
 [...[-3.2,-1.6,0,1.6,3.2].map((x):C=>[x,-6,1.5]),[-4.5,-6,1.1],[4.5,-6,1.1],[0,4,2.1]]
]
export function push(p:{x:number,z:number},list:C[]){
 for(const [x,z,r] of list){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),min=r+.4;if(d<min&&d>0){p.x=x+dx/d*min;p.z=z+dz/d*min}}
}

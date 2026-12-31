import {around,rnd} from './parts'
type C=[number,number,number] // x, z, radius
const many=(n:number)=>Array.from({length:n},(_,i)=>i)
// tangga balok: [x, z, anak tangga]. Balok ke-j tingginya j.
export const STAIRS:C[][]=[[[-20,8,2],[14,12,3],[-6,-22,3],[18,-12,2]],[[14,14,3],[-22,-9,3],[6,-23,2]],[]]
export const BLOCKS=STAIRS.map(l=>l.flatMap(([x,z,k])=>many(k).map(j=>({x:x+j*2.4,z,top:j+1}))))
export const top=(w:number,[x,z,k]:C)=>({x:x+(k-1)*2.4,z,y:k})
// area muncul dan sekitar tangga dibiarkan kosong
const clear=(w:number)=>([x,z]:number[])=>!(Math.abs(x)<7&&z>-2&&z<24)&&BLOCKS[w].every(b=>Math.hypot(b.x-x,b.z-z)>4)
const spot=(i:number,min:number,max:number)=>{const [x,,z]=around(i,min,max);return [x,z]}
export const TREES=many(40).map(i=>spot(i,9,28)).filter(clear(0))
export const SHROOMS=many(44).map(i=>[...spot(i,6,27),.6+rnd(i,4)*1.6]).filter(clear(1))
export const PINES=many(18).map(i=>spot(i+40,25,31)).filter(clear(1))
export const GEMS=many(16).map(i=>{const [x,z]=spot(i+70,3,6);return [x-15,z+2,i]}).filter(clear(1))
export const LAKE=[13,1]
export const OBSTACLES:C[][]=[
 [...TREES.map(([x,z]):C=>[x,z,.9]),...many(9).map((i):C=>[Math.cos(i/9*6.28)*31,Math.sin(i/9*6.28)*31,3.8]),[11,-6,1.9],[-6.7,-11,1.3],[6.7,-11,1.3]],
 [...SHROOMS.map(([x,z,s]):C=>[x,z,.7*s]),...PINES.map(([x,z]):C=>[x,z,.8]),...GEMS.map(([x,z]):C=>[x,z,.35]),[LAKE[0],LAKE[1],3.3],[-3,-12,1.9]],
 [...[-3.2,-1.6,0,1.6,3.2].map((x):C=>[x,-6,1.5]),[-4.5,-6,1.1],[4.5,-6,1.1],[0,4,2.1]]
]
export function push(p:{x:number,z:number},list:C[]){
 for(const [x,z,r] of list){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),min=r+.4;if(d<min&&d>0){p.x=x+dx/d*min;p.z=z+dz/d*min}}
}
// balok menahan dari samping, dan bisa dinaiki dari atas. Mengembalikan tinggi pijakan.
export function climb(p:{x:number,y:number,z:number},w:number){
 let floor=0
 for(const b of BLOCKS[w]){const dx=p.x-b.x,dz=p.z-b.z,h=1.5,ox=h-Math.abs(dx),oz=h-Math.abs(dz)
  if(ox<=0||oz<=0)continue
  if(p.y>=b.top-.15)floor=Math.max(floor,b.top)
  else if(ox<oz)p.x=b.x+(dx<0?-h:h);else p.z=b.z+(dz<0?-h:h)}
 return floor
}

import {useState} from 'react'
const QUESTIONS=[
 {q:'Berapa 3 + 4?',a:['6','7','8'],ok:'7'},
 {q:'Hewan apa yang punya belalai panjang?',a:['Kelinci','Gajah','Kucing'],ok:'Gajah'},
 {q:'Apa yang kita ucapkan setelah dibantu?',a:['Terima kasih','Selamat tidur','Sampai jumpa'],ok:'Terima kasih'}
]
export default function Quiz({n,onRight}:{n:number,onRight:()=>void}){
 const [wrong,setWrong]=useState(false),item=QUESTIONS[n]
 return <div className="absolute inset-0 z-20 grid place-items-center bg-purple-900/50 p-4"><div role="dialog" aria-label="Pertanyaan" className="card w-full max-w-sm grid gap-3 text-center">
  <h2 className="text-2xl font-extrabold">{item.q}</h2>
  {item.a.map(x=><button key={x} className="btn" onClick={()=>x===item.ok?onRight():setWrong(true)}>{x}</button>)}
  <p role="status">{wrong?'Belum tepat. Coba lagi, kamu pasti bisa!':'Jawab untuk mendapatkan kristalnya.'}</p>
 </div></div>
}

import {useEffect,useState} from 'react'
export const WORLDS = [
 {name:'Rainbow Meadow',crystals:7,missions:['Kumpulkan 7 kristal','Masuk ke portal ajaib']},
 {name:'Enchanted Forest',crystals:3,missions:['Cari 3 kristal','Jawab 3 pertanyaan']},
 {name:'Birthday Castle',crystals:3,missions:['Kumpulkan 3 kristal','Buka gerbang istana']}
]
export const DRESSES = [['Bunga Lavender','#d5c0de'],['Merah Muda','#ff8fc0'],['Lavender','#b79cf0'],['Biru Langit','#8fd0ff'],['Hijau Mint','#8fe3bd']]
const initial = {crystals:[0,0,0],stars:0,coins:0,badges:[] as string[],dress:0,music:70,sfx:80,mute:false,quality:'tinggi' as 'rendah'|'tinggi'}
export type Save = typeof initial
const KEY='shanaira-save-v2'
function load():Save{
 try{return {...initial,...JSON.parse(localStorage.getItem(KEY)??'{}')}}catch{return initial}
}
export const unlocked=(s:Save,i:number)=>WORLDS.slice(0,i).every((w,j)=>s.crystals[j]>=w.crystals)
export function useSave(){
 const [save,set]=useState(load)
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{/* penyimpanan tidak tersedia */}},[save])
 return {save,update:(p:Partial<Save>)=>set(s=>({...s,...p})),reset:()=>set(initial)}
}

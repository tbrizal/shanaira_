import {useEffect,useState} from 'react'
export const WORLDS = [
 {name:'Rainbow Meadow',crystals:2,missions:['Kumpulkan Bintang','Teka-teki Warna Pelangi','Cari Benda Ajaib','Bantu Bayi Unicorn']},
 {name:'Enchanted Forest',crystals:3,missions:['Teka-teki Bentuk Ajaib','Berburu Kristal','Lompat Panggung Pelangi','Bantu Hewan Hutan']},
 {name:'Birthday Castle',crystals:2,missions:['Teka-teki Sihir Terakhir','Kumpulkan 2 Kristal','Buka Gerbang Istana','Temui Teman Unicorn','Nyalakan Pesta']}
]
export const DRESSES = [['Merah Muda','#ff8fc0'],['Lavender','#b79cf0'],['Biru Langit','#8fd0ff'],['Hijau Mint','#8fe3bd']]
const initial = {crystals:[0,0,0],stars:0,coins:0,badges:[] as string[],dress:0,music:70,sfx:80,mute:false,quality:'tinggi' as 'rendah'|'tinggi'}
export type Save = typeof initial
const KEY='shanaira-save-v1'
function load():Save{
 try{return {...initial,...JSON.parse(localStorage.getItem(KEY)??'{}')}}catch{return initial}
}
export const unlocked=(s:Save,i:number)=>WORLDS.slice(0,i).every((w,j)=>s.crystals[j]>=w.crystals)
export function useSave(){
 const [save,set]=useState(load)
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{/* penyimpanan tidak tersedia */}},[save])
 return {save,update:(p:Partial<Save>)=>set(s=>({...s,...p})),reset:()=>set(initial)}
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
interface AppState { favorites:string[]; toggleFavorite:(id:string)=>void; dark:boolean; toggleDark:()=>void; }
const State = createContext<AppState>({ favorites:[],toggleFavorite:()=>{},dark:false,toggleDark:()=>{} });
export function DealsProvider({children}:{children:ReactNode}) {
 const [favorites,setFavorites]=useState<string[]>([]); const [dark,setDark]=useState(false); const [ready,setReady]=useState(false);
 useEffect(()=>{try {const saved:unknown=JSON.parse(localStorage.getItem('pabr-favorites')??'[]');if(Array.isArray(saved))setFavorites(saved.filter((s):s is string=>typeof s==='string'));setDark(localStorage.getItem('pabr-theme')==='dark');}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready){localStorage.setItem('pabr-favorites',JSON.stringify(favorites));localStorage.setItem('pabr-theme',dark?'dark':'light');document.documentElement.classList.toggle('dark',dark);}},[favorites,dark,ready]);
 return <State.Provider value={{favorites,dark,toggleDark:()=>setDark(v=>!v),toggleFavorite:(id)=>setFavorites(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])}}>{children}</State.Provider>;
}
export const useDeals=()=>useContext(State);
export async function copyText(text:string){try{await navigator.clipboard.writeText(text);toast.success('Código copiado!');}catch{toast.error('Não foi possível copiar. Código: '+text);}}
export async function shareProduct(slug:string,title:string){const url=new URL('/oferta/'+slug,window.location.origin).href;try{if(navigator.share)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);toast.success('Link da oferta copiado!');}}catch(error){if(!(error instanceof DOMException && error.name==='AbortError'))toast.error('Não foi possível compartilhar.');}}
export const comingSoon=()=>toast.info('Em breve! Nossos canais de ofertas ainda estão sendo preparados.');

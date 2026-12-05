import { Link } from '@tanstack/react-router';
import { Headphones, Laptop, Armchair, CookingPot, Gamepad2, Shirt, Sparkles, Dumbbell, Wrench, Package, TicketPercent, type LucideIcon } from 'lucide-react';
import { categories } from '@/services/products';
export const categoryIcons:LucideIcon[]=[Headphones,Laptop,Armchair,CookingPot,Gamepad2,Shirt,Sparkles,Dumbbell,Wrench,Package,TicketPercent];
export function CategoryBar(){return <div className="category-band"><nav className="content category-nav" aria-label="Categorias de produtos">{categories.map((c,i)=>{const Icon=categoryIcons[i]??Package;return <Link key={c} to={c==='Cupons'?'/cupons':'/ofertas'} search={c==='Cupons'?{}:{category:c}}><Icon size={17}/><span>{c}</span></Link>;})}</nav></div>;}
export function Categories({compact=false}:{compact?:boolean}){return <div className={compact?'popular-categories':'category-grid'}>{categories.map((c,i)=>{const Icon=categoryIcons[i]??Package;return <Link key={c} to={c==='Cupons'?'/cupons':'/ofertas'} search={c==='Cupons'?{}:{category:c}}><span className="category-symbol"><Icon size={28}/></span><strong>{c}</strong></Link>;})}</div>;}

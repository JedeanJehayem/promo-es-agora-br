import { queryOptions } from '@tanstack/react-query';
import mockProducts from './products.mock';
export interface Product {
 id: string; slug: string; title: string; description: string; category: string; marketplace: string; affiliateUrl: string; productUrl: string; images: string[]; videoUrl?: string; originalPrice?: number; currentPrice: number; discountPercentage?: number; coupon?: string; rating?: number; sales?: number; score?: number; publishedAt: string; expiresAt?: string; status: 'active' | 'expired';
}
export const categories = ['Eletrônicos','Informática','Casa e decoração','Cozinha','Gamer','Moda','Beleza','Esporte','Ferramentas','Utilidades','Cupons'];
export const stores = ['Amazon','Shopee','Mercado Livre','Magalu'];
export const storeUrls: Record<string,string> = { Amazon:'https://www.amazon.com.br', Shopee:'https://shopee.com.br', 'Mercado Livre':'https://www.mercadolivre.com.br', Magalu:'https://www.magazineluiza.com.br' };
// Replace this adapter with an API request. Visual components depend only on Product.
export const productService = { async list(): Promise<Product[]> { return mockProducts; }, async get(slug:string):Promise<Product|undefined> { return mockProducts.find(p => p.slug === slug); } };
export const productsQuery = queryOptions({queryKey:['products'],queryFn:() => productService.list(),staleTime:60_000});
export type SortOrder = 'recent' | 'popular' | 'discount' | 'price-low' | 'price-high';
export interface Filters { q?:string; category?:string; store?:string; min?:number; max?:number; discount?:number; video?:boolean; coupon?:boolean; sort?:SortOrder; }
export function filterProducts(products:Product[],filters:Filters):Product[] {
 const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 return products.filter(p=>p.status==='active' && (!filters.q || normalize(p.title+' '+p.category+' '+p.marketplace).includes(normalize(filters.q))) && (!filters.category || p.category===filters.category) && (!filters.store || p.marketplace===filters.store) && (filters.min===undefined || p.currentPrice>=filters.min) && (filters.max===undefined || p.currentPrice<=filters.max) && (!filters.discount || (p.discountPercentage??0)>=filters.discount) && (!filters.video || !!p.videoUrl) && (!filters.coupon || !!p.coupon)).sort((a,b)=> {
 switch(filters.sort) {case 'popular':return (b.score??0)-(a.score??0);case 'discount':return (b.discountPercentage??0)-(a.discountPercentage??0);case 'price-low':return a.currentPrice-b.currentPrice;case 'price-high':return b.currentPrice-a.currentPrice; default:return Date.parse(b.publishedAt)-Date.parse(a.publishedAt);}
 });
}
export const money=(value:number)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(value);
export interface CatalogSearch { q?:string; category?:string; store?:string; }
export function validateCatalogSearch(search:Record<string,unknown>):CatalogSearch { return { ...(typeof search['q']==='string'?{q:search['q']}:{}),...(typeof search['category']==='string'?{category:search['category']}:{}),...(typeof search['store']==='string'?{store:search['store']}:{}), }; }

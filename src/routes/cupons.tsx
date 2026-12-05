import { createFileRoute } from '@tanstack/react-router';
import { Coupons } from '@/components/deals/coupons';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/cupons')({head:()=>pageHead('Cupons de desconto','Cupons de Amazon, Shopee, Mercado Livre e Magalu para economizar ainda mais.'),component:Page});
function Page(){return <main className="content page-main" id="main-content"><div className="page-title"><h1>Uma economia extra? Temos.</h1><p>Cupons para suas lojas favoritas. Copie, confira as condições e aproveite.</p></div><div className="test-note">Estes códigos são fictícios e demonstram a experiência de cupons. Não são válidos para compras.</div><Coupons/></main>;}

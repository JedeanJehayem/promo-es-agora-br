import { Link, createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { stores, productsQuery } from '@/services/products';
import { StoreMark } from '@/components/deals/product-card';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/lojas')({loader:({context})=>context.queryClient.ensureQueryData(productsQuery),head:()=>pageHead('Ofertas por loja','Descubra promoções nas suas lojas favoritas: Amazon, Shopee, Mercado Livre e Magalu.'),component:Page});
function Page(){const {data}=useSuspenseQuery(productsQuery);return <main className="content page-main" id="main-content"><div className="page-title"><h1>Suas lojas favoritas, por aqui.</h1><p>Escolha uma loja e descubra as oportunidades que selecionamos.</p></div><div className="store-grid">{stores.map(s=><article key={s} className="store-card"><StoreMark name={s}/><p>{data.filter(p=>p.marketplace===s).length} ofertas selecionadas</p><Button asChild variant="outline"><Link to="/ofertas" search={{store:s}}>Explorar ofertas →</Link></Button></article>)}</div></main>;}

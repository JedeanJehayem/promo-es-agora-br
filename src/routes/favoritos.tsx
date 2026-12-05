import { Link, createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDeals } from '@/components/deals/state';
import { ProductGrid } from '@/components/deals/product-card';
import { LoadingCatalog } from '@/components/deals/catalog';
import { productsQuery } from '@/services/products';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/favoritos')({loader:({context})=>context.queryClient.ensureQueryData(productsQuery),pendingComponent:LoadingCatalog,head:()=>pageHead('Meus favoritos','Suas ofertas favoritas, reunidas para você conferir depois.'),component:Page});
function Page(){const {data}=useSuspenseQuery(productsQuery);const {favorites}=useDeals();const products=data.filter(p=>favorites.includes(p.id));return <main className="content page-main" id="main-content"><div className="page-title"><h1>Seus próximos achadinhos</h1><p>{products.length} ofertas favoritas · Salvas neste navegador.</p></div>{products.length?<ProductGrid products={products}/>:<div className="empty-state"><Heart size={40}/><h2>O que você gostou fica aqui.</h2><p>Guarde suas ofertas favoritas para voltar quando quiser.</p><Button asChild><Link to="/ofertas">Encontrar ofertas</Link></Button></div>}</main>;}

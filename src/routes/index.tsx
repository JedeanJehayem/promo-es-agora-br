import { createFileRoute } from '@tanstack/react-router';
import { Catalog, LoadingCatalog } from '@/components/deals/catalog';
import { productsQuery } from '@/services/products';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/')({loader:({context})=>context.queryClient.ensureQueryData(productsQuery),head:()=>pageHead('Ofertas, cupons e achadinhos','Descubra ofertas selecionadas de Amazon, Shopee, Mercado Livre e Magalu. Seu próximo achadinho está aqui.'),pendingComponent:LoadingCatalog,component:Index});
function Index(){return <Catalog home/>;}

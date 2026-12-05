import { createFileRoute } from '@tanstack/react-router';
import { Catalog, LoadingCatalog } from '@/components/deals/catalog';
import { productsQuery, validateCatalogSearch } from '@/services/products';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/ofertas')({validateSearch:validateCatalogSearch,loader:({context})=>context.queryClient.ensureQueryData(productsQuery),head:()=>pageHead('Todas as ofertas','Encontre promoções por categoria, loja, preço e desconto. Compare os melhores achadinhos.'),pendingComponent:LoadingCatalog,component:Offers});
function Offers(){return <Catalog search={Route.useSearch()}/>;}

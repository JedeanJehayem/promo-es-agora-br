import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { productsQuery } from '@/services/products';
import { ImmersiveVideos } from '@/components/deals/video';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/achadinhos')({loader:({context})=>context.queryClient.ensureQueryData(productsQuery),head:()=>pageHead('Achadinhos em vídeo','Dê o play e descubra produtos selecionados em uma experiência de vídeos curtos.'),component:Page});
function Page(){const {data}=useSuspenseQuery(productsQuery);return <main className="content page-main" id="main-content"><div className="page-title"><h1>Achadinhos em vídeo</h1><p>Uma descoberta de cada vez. Seu próximo favorito pode estar aqui.</p></div><ImmersiveVideos products={data}/></main>;}

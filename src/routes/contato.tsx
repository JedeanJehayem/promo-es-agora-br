import { createFileRoute } from '@tanstack/react-router';
import { Institutional } from '@/components/deals/institutional';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/contato')({head:()=>pageHead('Contato','Fale com o Promoções Agora BR e conheça nossos canais.'),component:Page});
function Page(){return <Institutional type="contato"/>;}

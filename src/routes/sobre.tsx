import { createFileRoute } from '@tanstack/react-router';
import { Institutional } from '@/components/deals/institutional';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/sobre')({head:()=>pageHead('Sobre a plataforma','Conheça nossa curadoria de ofertas e a transparência dos links de afiliados.'),component:Page});
function Page(){return <Institutional type="sobre"/>;}

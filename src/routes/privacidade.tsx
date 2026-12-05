import { createFileRoute } from '@tanstack/react-router';
import { Institutional } from '@/components/deals/institutional';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/privacidade')({head:()=>pageHead('Política de privacidade','Saiba como favoritos e preferências são armazenados e como seus dados são tratados.'),component:Page});
function Page(){return <Institutional type="privacidade"/>;}

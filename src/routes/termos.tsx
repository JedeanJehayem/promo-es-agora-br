import { createFileRoute } from '@tanstack/react-router';
import { Institutional } from '@/components/deals/institutional';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/termos')({head:()=>pageHead('Termos de uso','Confira as condições de uso, preços, disponibilidade e links afiliados.'),component:Page});
function Page(){return <Institutional type="termos"/>;}

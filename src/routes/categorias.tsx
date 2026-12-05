import { createFileRoute } from '@tanstack/react-router';
import { Categories } from '@/components/deals/categories';
import { pageHead } from '@/services/seo';
export const Route=createFileRoute('/categorias')({head:()=>pageHead('Categorias','Explore eletrônicos, informática, casa, cozinha, moda e muito mais.'),component:Page});
function Page(){return <main className="content page-main" id="main-content"><div className="page-title"><h1>O que você quer encontrar?</h1><p>Tem achadinho para cada parte do seu dia.</p></div><Categories/></main>;}

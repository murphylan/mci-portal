import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProductPage, products } from "../../components/portal-v3";
type Props={params:Promise<{product:string}>};
function valid(product:string):product is keyof typeof products {return Object.prototype.hasOwnProperty.call(products,product);}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {product}=await params;
 if(!valid(product)) notFound();
 const i=(await getLocale())==="zh"?1:0,d=products[product];
 const title=d.name+" | Murphy Code Innovations";
 return {title,description:d.desc[i],openGraph:{title,description:d.desc[i],siteName:"Murphy Code Innovations",type:"website",locale:i?"zh_CN":"en_US"},twitter:{card:"summary",title,description:d.desc[i]}};
}
export default async function Page({params}:Props){
 const {product}=await params;
 if(!valid(product)) notFound();
 return <ProductPage product={product} locale="en"/>;
}

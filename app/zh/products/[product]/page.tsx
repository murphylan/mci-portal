import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {ProductPage,products} from "../../../components/portal-v3";
type Props={params:Promise<{product:string}>};
function valid(k:string):k is keyof typeof products{return Object.prototype.hasOwnProperty.call(products,k)}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {product}=await params;if(!valid(product))notFound();return {title:products[product].name+" | Murphy Code Innovations",description:products[product].desc[1],openGraph:{locale:"zh_CN",siteName:"Murphy Code Innovations"}}}
export default async function Page({params}:Props){const {product}=await params;if(!valid(product))notFound();return <ProductPage product={product} locale="zh"/>;}

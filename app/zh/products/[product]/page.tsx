import {notFound} from "next/navigation";
import {ProductPage,products} from "../../../components/portal-v3";
import {portalMetadata} from "../../../components/portal-metadata";
type Props={params:Promise<{product:string}>};
function valid(k:string):k is keyof typeof products{return Object.prototype.hasOwnProperty.call(products,k)}
export async function generateMetadata({params}:Props){const {product}=await params;if(!valid(product))notFound();return portalMetadata(products[product].name+" | Murphy Code Innovations",products[product].desc[1],"/products/"+product,true);}
export default async function Page({params}:Props){const {product}=await params;if(!valid(product))notFound();return <ProductPage product={product} locale="zh"/>;}

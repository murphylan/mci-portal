import { notFound } from "next/navigation";
import { ProductPage, products } from "../../components/portal-v3";
export default async function Page({params}:{params:Promise<{product:string}>}) {
 const {product}=await params;
 if(!Object.hasOwn(products,product)) notFound();
 return <ProductPage product={product as keyof typeof products}/>;
}

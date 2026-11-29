import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PortalHome } from "./components/portal-v3";
export async function generateMetadata():Promise<Metadata>{
 const zh=(await getLocale())==="zh";
 const title=zh?"Murphy Code Innovations | 智能软件与自动化":"Murphy Code Innovations | Software, AI & Automation";
 const description=zh?"软件产品、企业定制开发与实用 AI 自动化解决方案。":"Software products, custom engineering and practical AI automation for businesses.";
 return {title,description,openGraph:{title,description,siteName:"Murphy Code Innovations",type:"website",locale:zh?"zh_CN":"en_US"},twitter:{card:"summary",title,description}};
}
export default function Home(){return <PortalHome locale="en"/>;}

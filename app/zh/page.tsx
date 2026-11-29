import type {Metadata} from "next";
import {PortalHome} from "../components/portal-v3";
export const metadata:Metadata={title:"Murphy Code Innovations | 智能软件与自动化",description:"软件产品、企业定制开发与实用 AI 自动化解决方案。",openGraph:{locale:"zh_CN",siteName:"Murphy Code Innovations"}};
export default function Page(){return <PortalHome locale="zh"/>;}

import type { Metadata } from "next";
const origin = "https://portal.murphycode.net";
export function portalMetadata(title:string,description:string,path:string,zh:boolean):Metadata {
 const canonical=origin+(zh?"/zh":"")+path;
 return {metadataBase:new URL(origin),title,description,alternates:{canonical,languages:{"en-US":origin+path,"zh-CN":origin+"/zh"+path,"x-default":origin+path}},icons:{icon:[{url:"/mci-mark.svg",type:"image/svg+xml"}]},openGraph:{title,description,url:canonical,siteName:"Murphy Code Innovations",type:"website",locale:zh?"zh_CN":"en_US",alternateLocale:[zh?"en_US":"zh_CN"],images:[]},twitter:{card:"summary",title,description,images:[]}};
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import HeaderScrollState from "./components/header-scroll-state";
import LocaleSwitcher from "./components/locale-switcher";
import SolutionCards from "./components/solution-cards";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE_URL = "https://murphylan.cloud";
const EMAIL = "murphylan@hotmail.com";

// 概念页原 <style> 块逐字移植（类名/选择器保持不变）。
// 说明：Next.js App Router 不允许在 page.tsx 里 import 全局 CSS，
// 故以内联 <style> 形式挂载，仅作用于本页。
const CONCEPT_CSS = `
.concept-home{--ink:#071d49;--blue:#0878f9;--muted:#526f98;color:var(--ink);min-height:100vh;background:#edf6ff;font-family:var(--font-inter),"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
.concept-home *{box-sizing:border-box}
.concept-home a{color:inherit;text-decoration:none}
.concept-home{--hh:100px;--navy:#071d49;--hero-blue:#0a66e4}
.concept-home .wrap{width:min(1560px,calc(100% - 9.2vw));margin-inline:auto}
.concept-home section{scroll-margin-top:calc(var(--hh) - 16px)}
.concept-home .mci-site-header{position:sticky;top:0;z-index:30;height:var(--hh);margin-bottom:calc(var(--hh)*-1);background:transparent;border-bottom:1px solid transparent;transition:background-color .25s ease,border-color .25s ease}
.concept-home .mci-site-header[data-scrolled="true"]{background:rgba(238,246,255,.84);border-bottom-color:rgba(117,165,220,.22);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.concept-home .nav{height:var(--hh);display:flex;align-items:center;justify-content:space-between;gap:28px}
.concept-home .brand{display:flex;align-items:center;gap:14px;flex-shrink:0;color:#0a2a6b}
.concept-home .brand-mark{width:46px;height:34px;flex:none;display:block}
.concept-home .brand-text{display:block;font-weight:700;letter-spacing:-.035em;font-size:27px;line-height:1}
.concept-home .brand-text small{display:block;font-size:11px;letter-spacing:.52em;color:#3d5278;margin-top:7px;font-weight:600}
.concept-home nav{display:flex;align-items:center;gap:clamp(18px,2.7vw,44px);font-size:clamp(15px,1.02vw,17px);font-weight:500;color:#10295c}
.concept-home nav>a:not(.navcta),.concept-home .menu-trigger{transition:color .2s ease}
.concept-home nav>a:not(.navcta):hover,.concept-home .has-menu:hover .menu-trigger,.concept-home .has-menu:focus-within .menu-trigger{color:var(--blue)}
.concept-home .has-menu{position:relative}
.concept-home .menu-trigger{display:inline-flex;align-items:center;gap:6px;padding:12px 0}
.concept-home .menu-trigger svg{width:16px;height:16px;transition:transform .2s ease}
.concept-home .has-menu:hover .menu-trigger svg,.concept-home .has-menu:focus-within .menu-trigger svg{transform:rotate(180deg)}
.concept-home .menu{position:absolute;top:100%;left:-18px;min-width:210px;padding:8px;border-radius:16px;background:rgba(255,255,255,.97);border:1px solid rgba(117,165,220,.28);box-shadow:0 18px 40px rgba(30,90,180,.16);opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .18s ease,transform .18s ease,visibility .18s}
.concept-home .has-menu:hover .menu,.concept-home .has-menu:focus-within .menu{opacity:1;visibility:visible;transform:none}
.concept-home .menu a{display:block;padding:11px 14px;border-radius:10px;font-size:14px;font-weight:550;color:#1b3a6b;white-space:nowrap}
.concept-home .menu a:hover,.concept-home .menu a:focus-visible{background:#eaf3ff;color:var(--blue)}
.concept-home .mci-lang{position:relative;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 16px;border-radius:999px;border:1px solid rgba(120,160,215,.4);background:rgba(255,255,255,.55);color:#10295c;font-size:15px;font-weight:500;cursor:pointer;transition:background-color .2s ease}
.concept-home .mci-lang:hover{background:rgba(255,255,255,.85)}
.concept-home .mci-lang:focus-within{box-shadow:0 0 0 3px rgba(8,120,249,.28)}
.concept-home .mci-lang svg{width:18px;height:18px;flex:none}
.concept-home .mci-lang select{field-sizing:content;appearance:none;-webkit-appearance:none;background:transparent;border:0;outline:none;color:inherit;font:inherit;cursor:pointer;padding:0}
.concept-home .navcta{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:999px;font-size:16px;font-weight:600;color:#fff;background:linear-gradient(115deg,#0a5fe0,#1479f0);box-shadow:0 8px 22px rgba(10,100,230,.28);white-space:nowrap;transition:transform .2s ease,box-shadow .2s ease}
.concept-home .navcta:hover{transform:translateY(-1px);box-shadow:0 12px 26px rgba(10,100,230,.34)}
.concept-home .hero{min-height:100svh;position:relative;display:flex;align-items:center;padding:calc(var(--hh) + 24px) 0 clamp(56px,6vw,96px);isolation:isolate;overflow:hidden;background-color:#cfe2fb;background-image:linear-gradient(rgba(200,223,253,.66),rgba(200,223,253,.66)),url(/hero-silk-bg.webp),linear-gradient(165deg,#eaf2ff 0%,#d4e5ff 42%,#a8cbfa 78%,#6ea6f1 100%);background-size:cover,cover,cover;background-position:center,center,center;background-repeat:no-repeat}
.concept-home .hero:before{content:"";position:absolute;z-index:0;inset:0;background:linear-gradient(100deg,rgba(247,251,255,.6) 0%,rgba(238,246,255,.22) 45%,rgba(255,255,255,0) 72%);pointer-events:none}
.concept-home .hero:after{content:"";position:absolute;z-index:0;left:0;right:0;bottom:0;height:44%;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 420' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.85'/%3E%3Cstop offset='.55' stop-color='%23ffffff' stop-opacity='.35'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='.1'/%3E%3C/linearGradient%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.1'/%3E%3Cstop offset='1' stop-color='%232f7cf0' stop-opacity='.55'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M0 200C240 120 520 215 830 300S1380 400 1600 270V420H0Z' fill='url(%23a)'/%3E%3Cpath d='M0 300C300 240 560 330 900 372S1420 430 1600 360V420H0Z' fill='%23ffffff' fill-opacity='.55'/%3E%3Cpath d='M700 420C1000 360 1330 330 1600 190V420Z' fill='url(%23b)'/%3E%3C/svg%3E") bottom center/100% 100% no-repeat;pointer-events:none}
.concept-home .hero-glow{position:absolute;z-index:0;width:62vw;height:54vw;right:-10vw;top:2%;background:radial-gradient(ellipse,rgba(255,255,255,.62),rgba(120,180,255,.2) 45%,transparent 70%);pointer-events:none}
.concept-home .hero-inner{position:relative;z-index:2;width:min(1560px,calc(100% - 9.2vw));margin-inline:auto}
.concept-home .hero-content{position:relative;z-index:3;max-width:min(62vw,900px)}
.concept-home .eyebrow{font-size:clamp(12px,.9vw,15px);letter-spacing:.38em;font-weight:650;color:var(--hero-blue);margin:0 0 clamp(22px,2.3vw,38px);text-transform:uppercase}
.concept-home .hero h1{font-size:clamp(42px,4.35vw,80px);line-height:1.08;letter-spacing:-.04em;margin:0 0 clamp(22px,1.9vw,32px);font-weight:700;color:#06173f;max-width:none}
.concept-home .hero h1:lang(zh){font-size:clamp(34px,3.7vw,66px);letter-spacing:-.02em;line-height:1.2}
.concept-home .hero h1 span{display:inline-block;color:var(--hero-blue)}
.concept-home .hero-description:lang(zh){max-width:560px}
.concept-home .hero-description{font-size:clamp(16px,1.27vw,22px);line-height:1.62;color:#4a5876;max-width:640px;margin:0 0 clamp(28px,2.4vw,40px);font-weight:400}
.concept-home .hero-buttons{display:flex;gap:20px;flex-wrap:wrap}
.concept-home .button{min-height:60px;padding:0 32px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:9px;font-size:clamp(15px,1.06vw,18px);font-weight:550;text-decoration:none;white-space:nowrap;transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}
.concept-home .button:hover{transform:translateY(-2px)}
.concept-home .button-primary{color:#fff;background:linear-gradient(100deg,#0a5fe0,#1479f0);box-shadow:0 12px 26px rgba(10,100,230,.28)}
.concept-home .button-primary:hover{box-shadow:0 16px 32px rgba(10,100,230,.36)}
.concept-home .button-secondary{color:#0a2454;background:rgba(255,255,255,.32);border:1.5px solid #1f6fdc}
.concept-home .button-secondary:hover{background:rgba(255,255,255,.7)}
.concept-home .hero-visual{position:absolute;z-index:1;right:-2.7vw;top:50%;width:min(48.5vw,88svh,900px);aspect-ratio:785/800;transform:translateY(-50%);pointer-events:none}
.concept-home .hero-art{position:relative;width:100%;height:100%;animation:hero-float 9s ease-in-out infinite}
.concept-home .hero-art img{object-fit:contain;object-position:center;mix-blend-mode:multiply}
@keyframes hero-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
/* ---------- 下方各区块：字号体系（英文 / 中文分别排版） ---------- */
.concept-home section:not(.hero){padding:clamp(60px,6.5vw,104px) 0}
.concept-home .kicker{font-size:13px;text-transform:uppercase;letter-spacing:.16em;font-weight:700;color:#1687f7;margin:0}
.concept-home h2{font-size:clamp(30px,3.1vw,48px);line-height:1.12;letter-spacing:-.035em;font-weight:700;margin:14px 0 18px;color:var(--navy)}
.concept-home .lead{color:#4a6389;font-size:clamp(16px,1.2vw,19px);line-height:1.7;max-width:46em;margin:0}
.concept-home .grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,1.6vw,24px);margin-top:clamp(28px,3vw,44px)}
.concept-home .card{padding:clamp(24px,2.1vw,34px);border-radius:24px;background:linear-gradient(145deg,rgba(255,255,255,.9),rgba(235,245,255,.7));border:1px solid white;box-shadow:0 12px 32px rgba(40,100,180,.08)}
.concept-home .ico{width:48px;height:48px;border-radius:15px;display:grid;place-items:center;flex:none;background:linear-gradient(145deg,#e3f6ff,#c9e4ff);color:#0875e8;font-size:22px;font-weight:800}
.concept-home .card h3{font-size:clamp(19px,1.45vw,23px);line-height:1.3;font-weight:650;letter-spacing:-.02em;color:var(--navy);margin:20px 0 10px}
.concept-home .card p{font-size:clamp(15px,1.08vw,17px);line-height:1.65;color:#4f6a91;margin:0}
.concept-home .platform{border-radius:32px;padding:clamp(26px,4.2vw,64px);background:linear-gradient(135deg,rgba(255,255,255,.9),rgba(208,231,255,.82));border:1px solid white;box-shadow:0 20px 60px rgba(35,103,189,.12)}
.concept-home .platform-grid{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(28px,4vw,64px);align-items:center}
.concept-home .platform h2{margin-top:14px}
.concept-home .feature-list{display:grid;gap:14px}
.concept-home .feature{display:flex;gap:16px;align-items:center;padding:clamp(16px,1.5vw,22px);border-radius:18px;background:rgba(255,255,255,.78);border:1px solid white;box-shadow:0 6px 18px rgba(40,100,180,.05)}
.concept-home .feature b{display:block;font-size:clamp(16px,1.2vw,18px);font-weight:650;color:var(--navy);margin-bottom:4px}
.concept-home .feature span{display:block;font-size:clamp(14px,1vw,16px);line-height:1.55;color:#587298}
.concept-home .solutions .card{min-height:clamp(190px,15vw,240px)}
.concept-home .tag{display:inline-block;margin-top:18px;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;color:#1765b8;background:#d9efff}
.concept-home .tag.mint{color:#087b72;background:#d7f7f0}.concept-home .tag.violet{color:#5148bf;background:#e5e2ff}
.concept-home .pills{display:flex;flex-wrap:wrap;gap:12px;margin-top:clamp(24px,2.6vw,36px)}
.concept-home .pills span{padding:12px 20px;border-radius:999px;background:rgba(255,255,255,.75);border:1px solid white;box-shadow:0 4px 14px rgba(40,100,180,.05);color:#37557f;font-size:clamp(14px,1vw,16px);font-weight:600}
.concept-home .cta{text-align:center;padding:clamp(48px,6vw,88px) clamp(20px,4vw,48px);border-radius:32px;background:linear-gradient(135deg,#0b4fc5,#138ff5 58%,#47c5ff);color:#fff;box-shadow:0 22px 54px rgba(12,103,223,.22)}
.concept-home .cta .kicker{color:#cdeeff!important}
.concept-home .cta h2{color:#fff;margin:14px auto 16px;max-width:20em}
.concept-home .cta p{color:rgba(255,255,255,.88);font-size:clamp(16px,1.25vw,19px);line-height:1.7;max-width:36em;margin:0 auto}
.concept-home .cta .actions{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:clamp(26px,2.6vw,38px)}
.concept-home .btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 30px;border-radius:999px;font-size:16px;font-weight:600;white-space:nowrap;transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}
.concept-home .btn:hover{transform:translateY(-2px)}
.concept-home .cta .btn{background:#fff;color:#0a3f9c;box-shadow:0 10px 24px rgba(5,40,120,.2)}
.concept-home .cta .btn:last-child{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.75);box-shadow:none}
.concept-home .cta .btn:last-child:hover{background:rgba(255,255,255,.14)}
.concept-home .solution-modal .btn{background:linear-gradient(100deg,#0a5fe0,#1479f0);color:#fff;box-shadow:0 10px 24px rgba(10,100,230,.25)}
.concept-home .solution-modal h3{font-weight:700;color:var(--navy)}
.concept-home footer{padding:32px 0 44px;color:#587298;font-size:14px}
.concept-home .foot{border-top:1px solid rgba(108,151,204,.24);padding-top:24px;display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
/* 中文：更大的行高、不收紧字距、不做大写字距 */
.concept-home:lang(zh) .kicker{font-size:14px;letter-spacing:.12em;font-weight:650}
.concept-home:lang(zh) h2{font-size:clamp(28px,2.7vw,42px);line-height:1.3;letter-spacing:0;margin:12px 0 16px}
.concept-home:lang(zh) .lead{font-size:clamp(16px,1.15vw,18px);line-height:1.9;max-width:36em}
.concept-home:lang(zh) .card h3{letter-spacing:0;font-size:clamp(19px,1.4vw,22px)}
.concept-home:lang(zh) .card p{font-size:clamp(15px,1.05vw,16px);line-height:1.85}
.concept-home:lang(zh) .feature span{line-height:1.7}
.concept-home:lang(zh) .tag{font-size:13px}
.concept-home:lang(zh) .cta h2{max-width:none}
.concept-home:lang(zh) .cta p{line-height:1.9;max-width:30em}
.concept-home:lang(zh) .hero-description{line-height:1.85;font-size:clamp(16px,1.2vw,20px)}
.concept-home:lang(zh) .eyebrow{letter-spacing:.3em}
.concept-home:lang(zh) .btn,.concept-home:lang(zh) .button{letter-spacing:.02em}
@media(max-width:1050px){.concept-home{--hh:84px}.concept-home .wrap,.concept-home .hero-inner{width:min(100% - 48px,900px)}.concept-home nav{gap:16px}.concept-home .hero-content{max-width:58vw}.concept-home .hero h1,.concept-home .hero h1:lang(zh){font-size:clamp(34px,5vw,54px)}.concept-home .hero-visual{right:-6vw;width:min(54vw,88svh)}}
@media(max-width:900px){.concept-home .platform-grid{grid-template-columns:1fr}.concept-home nav>a:not(.navcta),.concept-home .has-menu{display:none}.concept-home .hero{min-height:auto;display:block;padding:calc(var(--hh) + 44px) 0 56px}.concept-home .hero-content{max-width:none}.concept-home .hero h1,.concept-home .hero h1:lang(zh){font-size:clamp(34px,8.4vw,60px)}.concept-home .hero-visual{position:relative;right:auto;top:auto;transform:none;width:min(100%,600px);margin:28px auto 0}.concept-home .hero:after{height:30%}}
@media(max-width:760px){.concept-home{--hh:72px}.concept-home .wrap,.concept-home .hero-inner{width:calc(100% - 36px)}.concept-home .hero-description{font-size:16px;line-height:1.65}.concept-home .hero-buttons{gap:12px}.concept-home .button{min-height:54px;padding:0 24px}.concept-home section:not(.hero){padding:54px 0}.concept-home .platform-grid{grid-template-columns:1fr}.concept-home .grid3{grid-template-columns:1fr}.concept-home .foot{flex-direction:column}.concept-home .mci-lang,.concept-home .navcta{height:42px}.concept-home .navcta{padding:0 16px;font-size:14px}.concept-home .mci-lang{padding:0 12px;font-size:14px}}
@media(max-width:480px){.concept-home .brand{gap:10px}.concept-home .brand-mark{width:36px;height:27px}.concept-home .brand-text{font-size:20px}.concept-home .brand-text small{font-size:8px;margin-top:5px}.concept-home .mci-lang>svg:first-child{display:none}.concept-home .hero h1,.concept-home .hero h1:lang(zh){font-size:36px}.concept-home .hero-buttons .button{width:100%}}
@media(prefers-reduced-motion:reduce){.concept-home .hero-art{animation:none}.concept-home *{scroll-behavior:auto!important;transition:none!important}}
`;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ConceptHome.meta");
  const locale = await getLocale();

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/" },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: "/",
      siteName: "Murphy Code Innovations, LLC",
      locale: locale === "zh" ? "zh_CN" : "en_US",
      type: "website",
    },
  };
}

// JSON-LD：保留 Organization / WebSite，文案随概念页更新。
function getStructuredData(orgDescription: string) {
  const orgId = `${SITE_URL}/#org`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: "Murphy Code Innovations, LLC",
        alternateName: ["MurphyCode", "MCI"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/og-logo.png`,
        description: orgDescription,
        foundingDate: "2026",
        email: EMAIL,
        telephone: "+1-346-515-8280",
        address: {
          "@type": "PostalAddress",
          streetAddress: "5900 Balcones Drive, Suite 100",
          addressLocality: "Austin",
          addressRegion: "TX",
          postalCode: "78731",
          addressCountry: "US",
        },
        areaServed: { "@type": "Country", name: "United States" },
        knowsAbout: [
          "Enterprise software architecture",
          "AI automation platforms",
          "Custom software development",
          "Cloud-native and distributed systems",
          "Digital transformation",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        url: `${SITE_URL}/`,
        name: "Murphy Code Innovations, LLC",
        publisher: { "@id": orgId },
      },
    ],
  };
}

type ServiceItem = { icon: string; title: string; body: string };
type FeatureItem = { icon: string; title: string; body: string };

/* ---- Services 详情（虚构内容，中英双语）---- */
const SERVICE_DETAILS: Record<string, { en: { detailLead: string; features: string[] }; zh: { detailLead: string; features: string[] } }> = {
  "Software Engineering": {
    en: {
      detailLead: "From system architecture to production deployment, we design and build software that lasts: clean architecture, rigorous engineering practices, and systems built for scale from day one.",
      features: [
        "Enterprise architecture & system design",
        "Custom full-stack software development",
        "Cloud-native apps (AWS, Kubernetes)",
        "Distributed systems & microservices",
        "Code review & engineering mentorship",
        "Legacy system modernization",
        "API design & platform engineering",
        "Performance optimization & scalability tuning",
        "DevOps pipelines & cloud infrastructure",
      ],
    },
    zh: {
      detailLead: "从系统架构到生产部署，我们设计和构建经久耐用的软件：清晰的架构、严谨的工程实践，以及从第一天就为扩展而生的系统。",
      features: [
        "企业架构与系统设计",
        "定制全栈软件开发",
        "云原生应用（AWS、Kubernetes）",
        "分布式系统与微服务",
        "代码审查与工程指导",
        "遗留系统现代化改造",
        "API 设计与平台工程",
        "性能优化与扩展调优",
        "DevOps 流水线与云基础设施",
      ],
    },
  },
  "AI Automation": {
    en: {
      detailLead: "We put AI to work on real business problems — not demos. Every automation is scoped, approved, and verifiable, so you get the efficiency without the risk.",
      features: [
        "AI workflow design & implementation",
        "Intelligent document processing",
        "Human-in-the-loop approval gates",
        "Execution audit trails & receipts",
        "LLM integration (OpenAI, Claude, local models)",
        "Rollback-safe deployment",
        "Scope guardrails: AI operates within approved boundaries",
        "Cost visibility: token usage and ROI tracked per workflow",
        "Continuous improvement: workflows refined from execution data",
      ],
    },
    zh: {
      detailLead: "我们让 AI 解决真实的业务问题——不是做演示。每一次自动化都经过范围界定、审批和验证，让您在零风险的前提下获得效率提升。",
      features: [
        "AI 工作流设计与实施",
        "智能文档处理",
        "人工审核关卡",
        "执行审计追踪与凭证",
        "大模型集成（OpenAI、Claude、本地模型）",
        "可回滚的安全部署",
        "范围护栏：AI 只在审批通过的边界内运行",
        "成本可见：每个工作流的 token 消耗与 ROI 可查",
        "持续优化：根据执行数据不断打磨工作流",
      ],
    },
  },
  "Digital Platforms": {
    en: {
      detailLead: "We build the digital products your business runs on: customer portals, booking systems, internal tools — designed for the people who use them every day.",
      features: [
        "Customer-facing web portals",
        "Booking & scheduling systems",
        "Internal dashboards & admin tools",
        "Multi-language support (EN/ZH/ES/FR)",
        "Mobile-responsive design",
        "Third-party integrations (Stripe, etc.)",
        "SEO & analytics built in from day one",
        "Accessibility (WCAG) compliance",
        "Ongoing maintenance & iteration support",
      ],
    },
    zh: {
      detailLead: "我们构建您业务赖以运行的数字产品：客户门户、预约系统、内部工具——为每天使用它们的人而设计。",
      features: [
        "面向客户的网页门户",
        "预约与排期系统",
        "内部仪表盘与管理工具",
        "多语言支持（中/英/西/法）",
        "移动端响应式设计",
        "第三方集成（Stripe 等）",
        "SEO 与数据分析从第一天就内置",
        "无障碍（WCAG）合规",
        "持续维护与迭代支持",
      ],
    },
  },
};
type SolutionItem = {
  icon: string;
  name: string;
  desc: string;
  tag: string;
  tagVariant: string;
  detailLead: string;
  features: string[];
};

export default async function ConceptHomePage() {
  const t = await getTranslations("ConceptHome");
  const locale = await getLocale();
  const lang = locale === "zh" ? "zh" : "en";
  const services = t.raw("services.items") as ServiceItem[];
  const features = t.raw("platform.features") as FeatureItem[];
  const solutions = t.raw("solutions.items") as SolutionItem[];
  const pills = t.raw("about.pills") as string[];
  const structuredData = getStructuredData(t("meta.description"));
  /* Services 转为 SolutionCards 可用的详情格式 */
  const SERVICE_KEYS = ["Software Engineering", "AI Automation", "Digital Platforms"];
  const serviceDetails = services.map((s, i) => {
    const d = SERVICE_DETAILS[SERVICE_KEYS[i]]?.[lang];
    return {
      icon: s.icon,
      name: s.title,
      desc: s.body,
      detailLead: d?.detailLead ?? s.body,
      features: d?.features ?? [],
    };
  });
  const servicesBackText = lang === "zh" ? "全部服务" : "All services";

  return (
    <div className={`concept-home ${inter.variable}`}>
      <style>{CONCEPT_CSS}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeaderScrollState />
      <header className="mci-site-header">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Murphy Code Innovations">
            <svg className="brand-mark" viewBox="0 0 92 68" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="mci-mark" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#3cc2ff" />
                  <stop offset="1" stopColor="#0a56e0" />
                </linearGradient>
              </defs>
              <path
                d="M10 60 L28 12 L46 44 L64 12 L82 60"
                fill="none"
                stroke="url(#mci-mark)"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="brand-text">
              Murphy Code<small>INNOVATIONS</small>
            </span>
          </a>
          <nav aria-label="Primary">
            <div className="has-menu">
              <a className="menu-trigger" href="#services">
                {t("header.services")}
                <ChevronDown aria-hidden="true" />
              </a>
              <div className="menu">
                {services.map((item) => (
                  <a key={item.title} href="#services">
                    {item.title}
                  </a>
                ))}
              </div>
            </div>
            <a href="#platform">{t("header.platform")}</a>
            <div className="has-menu">
              <a className="menu-trigger" href="#solutions">
                {t("header.solutions")}
                <ChevronDown aria-hidden="true" />
              </a>
              <div className="menu">
                {solutions.map((item) => (
                  <a key={item.name} href="#solutions">
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
            <a href="#about">{t("header.about")}</a>
            <a href="#contact">{t("header.contact")}</a>
            <Suspense>
              <LocaleSwitcher className="mci-lang" />
            </Suspense>
            <a className="navcta" href="https://book.murphycode.net/m/murphy" target="_blank" rel="noopener noreferrer">
              {t("header.cta")}
            </a>
          </nav>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-inner">
            <div className="hero-content">
              <p className="eyebrow">{t("hero.kicker")}</p>
              <h1>{t("hero.titleA")}<br /><span>{t("hero.titleB")}</span></h1>
              <p className="hero-description">{t("hero.lead")}</p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#platform">{t("hero.ctaPrimary")}</a>
                <a className="button button-secondary" href="https://book.murphycode.net/m/murphy" target="_blank" rel="noopener noreferrer">{t("hero.ctaSecondary")}</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-art">
                <Image src="/images/hero-architecture.webp" alt={t("hero.imageAlt")} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="kicker">{t("services.kicker")}</div>
            <h2>{t("services.title")}</h2>
            <p className="lead">{t("services.lead")}</p>
            <SolutionCards solutions={serviceDetails} ctaText={t("contact.ctaPrimary")} backText={servicesBackText} />
          </div>
        </section>

        <section id="platform">
          <div className="wrap">
            <div className="platform">
              <div className="platform-grid">
                <div>
                  <div className="kicker">{t("platform.kicker")}</div>
                  <h2>{t("platform.title")}</h2>
                  <p className="lead">{t("platform.lead")}</p>
                </div>
                <div className="feature-list">
                  {features.map((f) => (
                    <div className="feature" key={f.title}>
                      <div className="ico">{f.icon}</div>
                      <div>
                        <b>{f.title}</b>
                        <span>{f.body}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="solutions">
          <div className="wrap">
            <div className="kicker">{t("solutions.kicker")}</div>
            <h2>{t("solutions.title")}</h2>
            <p className="lead">{t("solutions.lead")}</p>
            <SolutionCards solutions={solutions} ctaText={t("contact.ctaPrimary")} backText={t("solutions.back")} />
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <div className="kicker">{t("about.kicker")}</div>
            <h2>{t("about.title")}</h2>
            <p className="lead">{t("about.lead")}</p>
            <div className="pills">
              {pills.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="cta">
              <div className="kicker" style={{ color: "#bceaff" }}>
                {t("contact.kicker")}
              </div>
              <h2>{t("contact.title")}</h2>
              <p>{t("contact.body")}</p>
              <div className="actions" style={{ justifyContent: "center" }}>
                <a
                  className="btn secondary"
                  href="https://book.murphycode.net/m/murphy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("contact.ctaPrimary")}
                </a>
                <a
                  className="btn secondary"
                  href="https://book.murphycode.net/m/murphy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("contact.ctaSecondary")}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap foot">
          <div>{t("footer.rights")}</div>
          <div>{t("footer.tagline")}</div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";

export type SolutionDetail = {
  icon: string;
  name: string;
  desc: string;
  detailLead: string;
  features: string[];
};

/* ---- 方案插画：扁平风 SVG，与站点蓝白配色统一 ---- */
function SolArt({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 280 220",
    role: "img" as const,
    "aria-hidden": true,
  };
  if (name === "JobPipe")
    return (
      <svg {...common}>
        <rect x="20" y="30" width="150" height="160" rx="14" fill="#e8f3fd" />
        <rect x="20" y="30" width="150" height="34" rx="14" fill="#1b84d6" />
        <circle cx="36" cy="47" r="4" fill="#fff" opacity=".7" />
        <circle cx="50" cy="47" r="4" fill="#fff" opacity=".7" />
        <rect x="36" y="80" width="90" height="10" rx="5" fill="#b9d9f5" />
        <rect x="36" y="100" width="118" height="10" rx="5" fill="#d3e8fa" />
        <rect x="36" y="120" width="70" height="10" rx="5" fill="#d3e8fa" />
        <rect x="36" y="146" width="118" height="26" rx="13" fill="#1b84d6" />
        <rect x="52" y="154" width="60" height="10" rx="5" fill="#fff" opacity=".85" />
        <circle cx="208" cy="110" r="44" fill="#fff" stroke="#1b84d6" strokeWidth="6" />
        <line x1="208" y1="110" x2="208" y2="88" stroke="#1b84d6" strokeWidth="6" strokeLinecap="round" />
        <line x1="208" y1="110" x2="224" y2="118" stroke="#1b84d6" strokeWidth="6" strokeLinecap="round" />
        <circle cx="232" cy="164" r="22" fill="#22c55e" />
        <path d="M223 164l6 6 12-12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="60" cy="196" r="6" fill="#f59e0b" />
        <circle cx="238" cy="52" r="8" fill="#f59e0b" opacity=".8" />
      </svg>
    );
  if (name === "eZBook")
    return (
      <svg {...common}>
        <rect x="40" y="36" width="170" height="150" rx="14" fill="#e8f3fd" />
        <rect x="40" y="36" width="170" height="40" rx="14" fill="#1b84d6" />
        <rect x="40" y="62" width="170" height="14" fill="#1b84d6" />
        <rect x="62" y="22" width="12" height="30" rx="6" fill="#0a5fe0" />
        <rect x="176" y="22" width="12" height="30" rx="6" fill="#0a5fe0" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={62 + c * 38}
              y={96 + r * 28}
              width="26"
              height="18"
              rx="6"
              fill={r === 1 && c === 2 ? "#1b84d6" : "#cfe6fa"}
            />
          ))
        )}
        <circle cx="212" cy="158" r="34" fill="#fff" stroke="#1b84d6" strokeWidth="6" />
        <line x1="212" y1="158" x2="212" y2="142" stroke="#1b84d6" strokeWidth="5" strokeLinecap="round" />
        <line x1="212" y1="158" x2="224" y2="164" stroke="#1b84d6" strokeWidth="5" strokeLinecap="round" />
        <circle cx="52" cy="196" r="7" fill="#f59e0b" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="30" y="50" width="220" height="120" rx="14" fill="#e8f3fd" />
      <text x="58" y="122" fontSize="52" fontWeight="700" fill="#1b84d6" fontFamily="monospace">&lt;/&gt;</text>
      <circle cx="196" cy="80" r="12" fill="#1b84d6" />
      <circle cx="226" cy="110" r="12" fill="#22c55e" />
      <circle cx="196" cy="140" r="12" fill="#f59e0b" />
      <path d="M150 84 C170 84 172 80 184 80" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M150 110 C176 110 188 110 214 110" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M150 136 C170 136 172 140 184 140" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M196 92v36M196 92c8 8 18 10 30 14" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="70" cy="188" r="6" fill="#1b84d6" opacity=".5" />
      <circle cx="92" cy="192" r="4" fill="#1b84d6" opacity=".3" />
    </svg>
  );
  if (name === "Software Engineering")
    return (
      <svg {...common}>
        <rect x="50" y="150" width="180" height="26" rx="8" fill="#1b84d6" opacity=".9" />
        <rect x="60" y="118" width="160" height="26" rx="8" fill="#5aa9e6" />
        <rect x="70" y="86" width="140" height="26" rx="8" fill="#9ec9ef" />
        <rect x="80" y="54" width="120" height="26" rx="8" fill="#cfe6fa" />
        <circle cx="140" cy="30" r="14" fill="#f59e0b" />
        <text x="140" y="37" fontSize="18" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="monospace">⌘</text>
        <circle cx="52" cy="60" r="6" fill="#22c55e" />
        <circle cx="228" cy="100" r="8" fill="#22c55e" opacity=".7" />
        <circle cx="220" cy="180" r="5" fill="#1b84d6" opacity=".4" />
      </svg>
    );
  if (name === "AI Automation")
    return (
      <svg {...common}>
        <rect x="90" y="40" width="100" height="110" rx="30" fill="#e8f3fd" stroke="#1b84d6" strokeWidth="5" />
        <circle cx="122" cy="90" r="10" fill="#1b84d6" />
        <circle cx="158" cy="90" r="10" fill="#1b84d6" />
        <path d="M118 122q22 14 44 0" stroke="#1b84d6" strokeWidth="5" fill="none" strokeLinecap="round" />
        <line x1="140" y1="40" x2="140" y2="22" stroke="#1b84d6" strokeWidth="5" strokeLinecap="round" />
        <circle cx="140" cy="16" r="7" fill="#f59e0b" />
        <rect x="40" y="160" width="200" height="14" rx="7" fill="#cfe6fa" />
        <circle cx="60" cy="167" r="9" fill="#22c55e" />
        <path d="M56 167l3 3 6-6" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="220" cy="167" r="9" fill="#22c55e" />
        <path d="M216 167l3 3 6-6" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M70 60l-14-14M210 60l14-14" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        <path d="M63 46l0-8M210 46l8-8" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  if (name === "Digital Platforms")
    return (
      <svg {...common}>
        <rect x="30" y="40" width="110" height="140" rx="12" fill="#e8f3fd" stroke="#1b84d6" strokeWidth="4" />
        <rect x="30" y="40" width="110" height="26" rx="12" fill="#1b84d6" />
        <rect x="48" y="82" width="74" height="10" rx="5" fill="#b9d9f5" />
        <rect x="48" y="100" width="60" height="10" rx="5" fill="#d3e8fa" />
        <rect x="48" y="124" width="74" height="22" rx="11" fill="#1b84d6" />
        <rect x="160" y="60" width="90" height="110" rx="12" fill="#fff" stroke="#9ec9ef" strokeWidth="4" />
        <circle cx="180" cy="84" r="8" fill="#f59e0b" />
        <rect x="194" y="78" width="40" height="10" rx="5" fill="#d3e8fa" />
        <rect x="174" y="104" width="62" height="8" rx="4" fill="#e8f3fd" />
        <rect x="174" y="118" width="48" height="8" rx="4" fill="#e8f3fd" />
        <rect x="174" y="138" width="62" height="16" rx="8" fill="#22c55e" />
        <circle cx="70" cy="196" r="6" fill="#1b84d6" opacity=".4" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="30" y="50" width="220" height="120" rx="14" fill="#e8f3fd" />
      <text x="58" y="122" fontSize="52" fontWeight="700" fill="#1b84d6" fontFamily="monospace">&lt;/&gt;</text>
      <circle cx="196" cy="80" r="12" fill="#1b84d6" />
      <circle cx="226" cy="110" r="12" fill="#22c55e" />
      <circle cx="196" cy="140" r="12" fill="#f59e0b" />
      <path d="M150 84 C170 84 172 80 184 80" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M150 110 C176 110 188 110 214 110" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M150 136 C170 136 172 140 184 140" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M196 92v36M196 92c8 8 18 10 30 14" stroke="#9ec9ef" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="70" cy="188" r="6" fill="#1b84d6" opacity=".5" />
      <circle cx="92" cy="192" r="4" fill="#1b84d6" opacity=".3" />
    </svg>
  );
}

export default function SolutionCards({
  solutions,
  ctaText,
  backText,
}: {
  solutions: SolutionDetail[];
  ctaText: string;
  backText: string;
}) {
  const [selected, setSelected] = useState<SolutionDetail | null>(null);

  const pick = (s: SolutionDetail) =>
    setSelected((prev) => (prev?.name === s.name ? null : s));

  const onCardKey = (e: React.KeyboardEvent, s: SolutionDetail) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(s);
    }
  };

  /* ---- 浏览模式：三卡横排 ---- */
  if (!selected) {
    return (
      <>
        <div className="grid3 sol-browse">
          {solutions.map((s, i) => (
            <article
              key={s.name}
              className="card solution-card"
              style={{ animationDelay: `${i * 0.08}s` }}
              onClick={() => pick(s)}
              onKeyDown={(e) => onCardKey(e, s)}
              tabIndex={0}
              role="button"
              aria-label={`${s.name}`}
            >
              <div className="sol-browse-head">
                <div className="ico">{s.icon}</div>
                <h3>{s.name}</h3>
              </div>
              <p>{s.desc}</p>
              <span className="solution-more" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
        <style>{`
          .sol-browse .solution-card{cursor:pointer;animation:cardIn .5s ease both;transition:transform .25s ease,box-shadow .25s ease}
          .sol-browse .solution-card:hover{transform:translateY(-4px);box-shadow:0 18px 44px rgba(40,100,180,.14)}
          .sol-browse .solution-card:focus-visible{outline:2px solid #1687f7;outline-offset:3px}
          .sol-browse-head{display:flex;align-items:center;gap:12px;margin:0 0 10px}
          .sol-browse-head .ico{flex:none}
          .sol-browse-head h3{margin:0 !important}
          .solution-more{position:absolute;right:22px;bottom:20px;color:#1687f7;font-weight:800;opacity:0;transform:translateX(-6px);transition:opacity .25s ease,transform .25s ease}
          .sol-browse .solution-card:hover .solution-more{opacity:1;transform:none}
          @keyframes cardIn{from{opacity:0;transform:translateY(14px)}}
        `}</style>
      </>
    );
  }

  /* ---- 详情模式：左侧竖排三卡 + 右侧详情 ---- */
  return (
    <>
      <div className="sol-detail-layout">
        <div className="sol-rail" role="listbox" aria-label="solutions">
          {solutions.map((s) => {
            const isActive = s.name === selected.name;
            return (
              <article
                key={s.name}
                role="option"
                aria-selected={isActive}
                tabIndex={0}
                className={`card solution-card sol-rail-card${isActive ? " active" : ""}`}
                onClick={() => pick(s)}
                onKeyDown={(e) => onCardKey(e, s)}
              >
                <div className="sol-browse-head">
                  <div className="ico">{s.icon}</div>
                  <h3>{s.name}</h3>
                </div>
                <p>{s.desc}</p>
                <span className="solution-more" aria-hidden="true">→</span>
              </article>
            );
          })}
        </div>

        <section
          key={selected.name}
          className="card sol-panel"
          aria-live="polite"
        >
          <button
            className="sol-panel-back"
            onClick={() => setSelected(null)}
            aria-label={backText}
          >
            ← {backText}
          </button>
          <div className="sol-panel-body">
            <div className="sol-panel-head">
              <div className="ico sol-panel-ico">{selected.icon}</div>
              <h3>{selected.name}</h3>
            </div>
            <div className="sol-panel-main">
              <div className="sol-panel-text">
                <p className="sol-panel-lead">{selected.detailLead}</p>
                <ul className="sol-panel-features">
                  {selected.features.map((f, i) => (
                    <li key={f} style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sol-panel-art">
                <SolArt name={selected.name} />
              </div>
            </div>
            <a
              className="sol-cta"
              href="https://book.murphycode.net/m/murphy"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ctaText}
            </a>
          </div>
        </section>
      </div>

      <style>{`
        .sol-detail-layout{display:grid;grid-template-columns:1fr 2fr;gap:20px;align-items:stretch;animation:layoutIn .4s ease}
        @keyframes layoutIn{from{opacity:0}}
        .sol-rail{display:flex;flex-direction:column;gap:14px}
        .sol-detail-layout .sol-rail-card{cursor:pointer;animation:railIn .45s ease both;transition:transform .25s ease,box-shadow .25s ease,border-color .3s ease}
        .sol-rail-card:nth-child(2){animation-delay:.07s}
        .sol-rail-card:nth-child(3){animation-delay:.14s}
        @keyframes railIn{from{opacity:0;transform:translateX(-16px)}}
        .sol-rail-card:hover{transform:translateX(4px);box-shadow:0 12px 30px rgba(40,100,180,.12)}
        .sol-rail-card:focus-visible{outline:2px solid #1687f7;outline-offset:2px}
        .sol-rail-card.active{border-color:#1687f7;box-shadow:0 12px 30px rgba(40,100,180,.16)}
        .sol-rail-card.active .solution-more{opacity:1;transform:none}
        .sol-detail-layout .sol-panel{padding:24px 36px 32px !important;min-height:0 !important;border-radius:24px;background:linear-gradient(145deg,rgba(255,255,255,.9),rgba(235,245,255,.7));border:1px solid #fff;box-shadow:0 12px 32px rgba(40,100,180,.08);animation:panelIn .45s cubic-bezier(.22,.8,.3,1);display:flex;flex-direction:column}
        .sol-panel-body{flex:1;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;min-width:0;max-width:100%}
        .sol-panel-body .sol-panel-lead,.sol-panel-body .sol-panel-features{width:100%;max-width:100%;overflow-wrap:break-word;word-break:break-word}
        .sol-panel-body .sol-cta{align-self:flex-start;flex:none;margin-top:auto}
        .sol-panel-main{display:flex;gap:28px;align-items:flex-start;width:100%;flex:1;min-height:0}
        .sol-panel-text{flex:1;min-width:0}
        .sol-panel-art{flex:none;width:280px;align-self:flex-start;margin-top:-70px;animation:fadeUp .5s ease .2s both}
        .sol-panel-art svg{width:100%;height:auto;display:block}
        @keyframes panelIn{from{opacity:0;transform:translateX(28px)}}
        .sol-panel-back{border:0;background:none;color:#1687f7;font-size:13.5px;font-weight:600;cursor:pointer;padding:0;margin-bottom:10px;display:inline-flex;align-items:center;gap:4px;transition:transform .2s ease}
        .sol-panel-back:hover{transform:translateX(-3px)}
        .sol-panel-head{display:flex;align-items:center;gap:14px;margin:0 0 12px}
        .sol-panel-head h3{margin:0 !important}
        .sol-panel-ico{width:52px;height:52px;font-size:24px;flex:none;animation:popIn .4s ease .1s both}
        @keyframes popIn{from{opacity:0;transform:scale(.8)}}
        .sol-panel h3{font-size:24px;margin:14px 0 10px;animation:fadeUp .4s ease .12s both}
        .sol-panel-lead{font-size:14.5px;line-height:1.75;color:#39577f;margin:0;animation:fadeUp .4s ease .18s both}
        .sol-panel-features{list-style:none;margin:2rem 0 24px;padding:0;display:grid;gap:9px}
        .sol-panel-features li{position:relative;padding-left:26px;font-size:13.5px;line-height:1.6;color:#43628b;animation:fadeUp .4s ease both}
        .sol-panel-features li:before{content:"✓";position:absolute;left:0;color:#1687f7;font-weight:800}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}}
        .sol-cta{display:inline-flex;align-items:center;gap:6px;padding:12px 26px;border-radius:999px;background:linear-gradient(115deg,#0a5fe0,#1479f0);color:#fff !important;font-size:14.5px;font-weight:600;box-shadow:0 8px 22px rgba(10,100,230,.28);transition:transform .2s ease,box-shadow .2s ease;animation:fadeUp .4s ease .3s both}
        .sol-cta:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(10,100,230,.36);color:#fff !important}
        @media (max-width:860px){
          .sol-detail-layout{grid-template-columns:1fr}
          .sol-panel-main{flex-direction:column;align-items:stretch}
          .sol-panel-art{width:100%;max-width:300px;margin:0 auto}
        }
      `}</style>
    </>
  );
}

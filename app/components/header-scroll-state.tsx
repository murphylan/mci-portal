"use client";

import { useEffect } from "react";

// 首页头部在 Hero 顶部保持完全透明（与设计图一致），
// 页面向下滚动后再启用半透明磨砂底，避免遮挡正文。
export default function HeaderScrollState({
  selector = ".mci-site-header",
}: {
  selector?: string;
}) {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;

    const update = () => {
      el.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [selector]);

  return null;
}

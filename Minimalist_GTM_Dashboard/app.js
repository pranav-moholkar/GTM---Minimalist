(() => {
  const D = window.GTM_DATA;

  const urlTab = new URLSearchParams(window.location.search).get("tab");
  const validTabs = ["exec", "market", "competitor", "customer", "pricing", "financial", "marketing"];

  const SC_PARAMS = {
    Conservative: { label: "Cold Paid Stress", disc: 0.15, gst: 0.18, mfg: 65, pkg: 48, washExtra: 75, fwd: 75, rev: 55, cod: 0.50, rto: 0.22, ret: 0.03, dmg: 0.20, pg: 0.022, codFee: 25, cacPre: 367.70, crmRep: 120, ord12m: 1.35, fixedMo: 85000, m1Setup: 120000 },
    Base:         { label: "Balanced Cross-Sell", disc: 0.10, gst: 0.18, mfg: 52, pkg: 38, washExtra: 65, fwd: 65, rev: 45, cod: 0.43, rto: 0.17, ret: 0.02, dmg: 0.15, pg: 0.020, codFee: 20, cacPre: 236.95, crmRep: 95,  ord12m: 1.85, fixedMo: 100000, m1Setup: 150000 },
    Optimistic:   { label: "Organic & CRM Pull", disc: 0.05, gst: 0.18, mfg: 42, pkg: 30, washExtra: 55, fwd: 55, rev: 40, cod: 0.35, rto: 0.12, ret: 0.01, dmg: 0.10, pg: 0.020, codFee: 15, cacPre: 180.45, crmRep: 55,  ord12m: 2.50, fixedMo: 120000, m1Setup: 180000 }
  };

  const SKU_META = {
    "Solo ₹549":       { mrp: 549, featured: true,  desc: "Recommended solo floor. Matches Fixderma ₹550 MRP and yields 56.2% CM1 / 1.36x Base LTV:CAC (pending BOM <=₹90)." },
    "Solo ₹499":       { mrp: 499, featured: false, desc: "Margin-destructive standalone paid SKU (1.09x LTV:CAC, -₹16.96L Y1 EBITDA). Restrict to Cell A smoke test only." },
    "Solo ₹599":       { mrp: 599, featured: false, desc: "WTP ceiling case (+₹11.48 Day-1 CM2, 1.62x LTV:CAC). Unlocks if deferred survey confirms Share_C >= 0.85 * Share_A." },
    "Duo PRC003 ₹749": { mrp: 898, featured: false, desc: "Step 1 SA Wash (₹349) + Step 2 Spray (₹549) cold paid wedge (+₹119.75 Day-1 CM2, 2.39x LTV:CAC)." }
  };

  const TAB_TITLES = {
    exec: "Decision Intelligence",
    market: "Market Analysis",
    competitor: "Competitor Intelligence",
    customer: "Customer Insights",
    pricing: "Pricing Intelligence",
    financial: "Financial Performance",
    marketing: "Marketing Performance"
  };

  const state = {
    activeTab: validTabs.includes(urlTab) ? urlTab : "exec",
    scenario: "Base",
    sku: "Solo ₹549",
    horizon: 12,
    cacMult: 1.00,
    diffMode: false,
    carouselSlide: 0,
    pnlSearch: "",
    compSearch: "",
    compCat: "All",
    compSortCol: "Sale_Price_INR",
    compSortAsc: true,
    marketScope: "All",
    fxBasis: "FY26",
    budgetPlan: "Plan_C_Recommended",
    channelFilter: "All",
    trendsImport: { rows: [], errors: [], warnings: [], state: "unavailable", filename: null }
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtINR = (v, d = 0) => (v == null || Number.isNaN(Number(v))) ? "N/A" : `${Number(v) < 0 ? "-" : ""}₹${Math.abs(Number(v)).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d })}`;
  const fmtCompact = (v) => {
    if (v == null || Number.isNaN(Number(v))) return "N/A";
    const n = Number(v), sign = n < 0 ? "-" : "", a = Math.abs(n);
    if (a >= 1e7) return `${sign}₹${(a / 1e7).toFixed(2)} Cr`;
    if (a >= 1e5) return `${sign}₹${(a / 1e5).toFixed(2)}L`;
    if (a >= 1e3) return `${sign}₹${(a / 1e3).toFixed(1)}K`;
    return fmtINR(n, 0);
  };
  const fmtPct = (v, d = 1) => (v == null || Number.isNaN(Number(v))) ? "N/A" : `${(Math.round(Number(v) * Math.pow(10, d + 2)) / Math.pow(10, d)).toFixed(d)}%`;
  const fmtNum = (v, d = 0) => (v == null || Number.isNaN(Number(v))) ? "N/A" : Number(v).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

  function statusPillHtml(status) {
    const raw = String(status || "");
    const s = raw.toLowerCase();
    let cls = "pill-stone";
    if ((s.includes("resolved") && !s.includes("partial")) || s === "closed" || (s.includes("verified") && !s.includes("unverified") && !s.includes("partial")) || s.includes("retain as primary") || s.includes("pass")) {
      cls = "pill-mint";
    } else if (s.includes("pending") || s.includes("blocked") || s.includes("awaiting") || s.includes("deferred") || s.includes("not validated") || s.includes("unavailable") || s.includes("429") || s.includes("403") || s.includes("exclude") || s.includes("fail") || s.includes("not disclosed")) {
      cls = "pill-rose";
    } else if (s.includes("partial") || s.includes("hypothesis") || s.includes("unverified") || s.includes("assumed") || s.includes("assumption") || s.includes("under review") || s.includes("scenario") || s.includes("bmk002") || s.includes("contextual")) {
      cls = "pill-peach";
    } else if (s.includes("launch") || s.includes("scale") || s.includes("mobe") || s.includes("payback") || s.includes("observed")) {
      cls = "pill-sky";
    }
    return `<span class="status-pill ${cls}">${esc(raw)}</span>`;
  }

  function calcUE(scenarioKey, skuKey, cacMult = 1.0) {
    const p = SC_PARAMS[scenarioKey];
    const isDuo = skuKey.includes("Duo");
    const mrp = isDuo ? 898 : Number(skuKey.replace(/[^0-9]/g, ""));
    const invoice = isDuo ? 749 : mrp * (1 - p.disc);
    const discVal = mrp - invoice;
    const netRev = invoice / (1 + p.gst);
    const gstVal = invoice - netRev;
    const cogs = p.mfg + p.pkg + (isDuo ? p.washExtra : 0);
    const gp = netRev - cogs;
    const rtoShare = p.cod * p.rto;
    const failRate = rtoShare + p.ret;
    const delivRate = 1 - failRate;
    const fwdAlloc = p.fwd / delivRate;
    const rtoLoss = (failRate * p.rev + (rtoShare * p.dmg + p.ret) * cogs) / delivRate;
    const pgCod = (1 - p.cod) * invoice * p.pg + p.cod * p.codFee;
    const shipTotal = fwdAlloc + rtoLoss;
    const cm1 = gp - shipTotal - pgCod;
    const effCacBase = p.cacPre / delivRate;
    const effCac = effCacBase * cacMult;
    const coldCac = 640 / delivRate;
    const cm2 = cm1 - effCac;
    const ltvCm = cm1 + (p.ord12m - 1) * (cm1 - p.crmRep);
    const ltvCac = effCac > 0 ? ltvCm / effCac : 0;
    const maxCac3x = ltvCm / 3;
    const bepPre = cm1 > 0 ? Math.ceil(p.fixedMo / cm1) : null;
    const bepPost1 = cm2 > 0 ? Math.ceil(p.fixedMo / cm2) : null;
    const cohortProfit = ltvCm - effCac;
    const bepCust = cohortProfit > 0 ? Math.ceil(p.fixedMo / cohortProfit) : null;
    const bepOrdCoh = bepCust ? Math.ceil(bepCust * p.ord12m) : null;
    const coldOrdersPayback = (cm1 - p.crmRep) > 0 ? 1 + Math.max(0, (coldCac - cm1) / (cm1 - p.crmRep)) : null;
    return {
      mrp, invoice, discVal, gstVal, netRev, cogs, gp, delivRate, fwdAlloc, rtoLoss, shipTotal, pgCod,
      cm1, cm1Pct: (cm1 / netRev) * 100, effCacBase, effCac, coldCac, cm2,
      ltvCm, ltvCac, cohortProfit, maxCac3x, bepPre, bepPost1, bepOrdCoh, coldOrdersPayback,
      fixedMo: p.fixedMo, m1Setup: p.m1Setup, crmRep: p.crmRep, ord12m: p.ord12m
    };
  }

  function runBentoModel(scenarioKey, skuKey, horizon, cacMult) {
    const p = SC_PARAMS[scenarioKey];
    const u = calcUE(scenarioKey, skuKey, cacMult);
    const pnlKey = scenarioKey === "Base" ? "Base_Solo_549" : (scenarioKey === "Conservative" ? "Conservative_Solo_549" : "Optimistic_Solo_549");
    const block = D.pnl_monthly[pnlKey];
    const rowBy = (sub) => block.find((r) => String(r["P&L Line Item (INR unless noted)"]).includes(sub)) || {};
    const newRow = rowBy("New Delivered Orders");
    const repRow = rowBy("Repeat Delivered Orders");
    const totRow = rowBy("Total Delivered Orders");
    const opexRow = rowBy("Fixed Monthly Overhead");

    let cumCash = 0;
    let mobeMonth = null;
    let paybackMonth = null;
    const calLabels = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"];

    const series = Array.from({ length: horizon }, (_, i) => {
      const mk = `M${i + 1}`;
      const newUnits = Math.round(Number(newRow[mk] || 0));
      const units = Math.round(Number(totRow[mk] || 0)) || (newUnits + Math.round(Number(repRow[mk] || 0)));
      const repeatUnits = Math.max(0, units - newUnits);
      const fixedOpex = Number(opexRow[mk] || p.fixedMo);
      const netRevenue = units * u.netRev;
      const gstExcluded = units * u.gstVal;
      const cogsTotal = units * u.cogs;
      const shipPayTotal = units * (u.shipTotal + u.pgCod);
      const cm1Total = units * u.cm1;
      const acqSpend = newUnits * u.effCac;
      const crmSpend = repeatUnits * p.crmRep;
      const paidSpend = acqSpend + crmSpend;
      const cm2Total = cm1Total - paidSpend;
      const operatingProfit = cm2Total - fixedOpex;
      cumCash += operatingProfit;
      if (!mobeMonth && operatingProfit > 0) mobeMonth = mk;
      if (!paybackMonth && cumCash >= 0 && i > 0) paybackMonth = mk;

      let badge = i < 3 ? "Launch" : "Scale";
      if (paybackMonth === mk) badge = "Payback";
      else if (mobeMonth === mk) badge = "MoBE";

      return {
        idx: i,
        code: calLabels[i],
        label: `Month ${i + 1}`,
        badge,
        units, newUnits, repeatUnits,
        repeatShare: units > 0 ? (repeatUnits / units) * 100 : 0,
        netRevenue, gstExcluded, cogsTotal, shipPayTotal,
        cm1Total, acqSpend, crmSpend, paidSpend, cm2Total,
        fixedOpex, operatingProfit,
        cm1Pct: netRevenue > 0 ? (cm1Total / netRevenue) * 100 : 0,
        cm2Pct: netRevenue > 0 ? (cm2Total / netRevenue) * 100 : 0,
        cumCash
      };
    });

    const totals = series.reduce((a, r) => {
      a.units += r.units; a.newUnits += r.newUnits; a.repeatUnits += r.repeatUnits;
      a.netRevenue += r.netRevenue; a.gstExcluded += r.gstExcluded;
      a.cm1Total += r.cm1Total; a.paidSpend += r.paidSpend;
      a.cm2Total += r.cm2Total; a.operatingProfit += r.operatingProfit;
      return a;
    }, { units: 0, newUnits: 0, repeatUnits: 0, netRevenue: 0, gstExcluded: 0, cm1Total: 0, paidSpend: 0, cm2Total: 0, operatingProfit: 0 });

    const blendedCm1Pct = totals.netRevenue > 0 ? (totals.cm1Total / totals.netRevenue) * 100 : 0;
    const blendedRoas = totals.paidSpend > 0 ? totals.netRevenue / totals.paidSpend : 0;
    const endCash = series.length ? series[series.length - 1].cumCash : 0;

    return {
      scenarioKey, skuKey, skuMeta: SKU_META[skuKey], scenMeta: p, horizon,
      unit: u, series, totals, blendedCm1Pct, blendedRoas, endCash, mobeMonth, paybackMonth
    };
  }

  function getActiveModel() {
    const active = runBentoModel(state.scenario, state.sku, state.horizon, state.cacMult);
    const baseline = runBentoModel("Base", "Solo ₹549", state.horizon, 1.00);
    const resolvedCount = D.meta.evidence_resolved || 1;
    const totalCount = D.meta.evidence_total || 14;
    const closurePct = (resolvedCount / totalCount) * 100;
    const partialCount = (D.evidence_register || []).filter((e) => e.Current_Status === "Partially Resolved").length;
    return { ...active, baseline, gov: { resolvedCount, partialCount, totalCount, closurePct } };
  }

  // Tooltip & Crosshair Engine
  const tooltipEl = document.getElementById("chart-tooltip");
  function moveTooltip(e) {
    if (!tooltipEl) return;
    const pad = 14, rect = tooltipEl.getBoundingClientRect();
    let x = e.clientX + pad, y = e.clientY + pad;
    if (x + rect.width > window.innerWidth - 10) x = e.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 10) y = e.clientY - rect.height - pad;
    tooltipEl.style.left = `${Math.max(8, x)}px`;
    tooltipEl.style.top = `${Math.max(8, y)}px`;
  }

  function bindChartEvents(root) {
    if (!root || !tooltipEl) return;
    root.querySelectorAll("[data-tip]").forEach((el) => {
      el.style.cursor = "pointer";
      el.addEventListener("mouseenter", (e) => {
        tooltipEl.innerHTML = el.getAttribute("data-tip");
        tooltipEl.classList.add("visible");
        moveTooltip(e);
      });
      el.addEventListener("mousemove", moveTooltip);
      el.addEventListener("mouseleave", () => tooltipEl.classList.remove("visible"));
    });

    root.querySelectorAll("svg[data-crosshair='true']").forEach((svg) => {
      const line = svg.querySelector(".svg-crosshair");
      const zones = svg.querySelectorAll(".svg-scrub-zone");
      if (!line || !zones.length) return;
      zones.forEach((z) => {
        z.addEventListener("mouseenter", (e) => {
          const cx = z.getAttribute("data-cx");
          line.setAttribute("x1", cx); line.setAttribute("x2", cx); line.setAttribute("opacity", "1");
          tooltipEl.innerHTML = z.getAttribute("data-scrub-tip");
          tooltipEl.classList.add("visible");
          moveTooltip(e);
        });
        z.addEventListener("mousemove", moveTooltip);
        z.addEventListener("mouseleave", () => {
          line.setAttribute("opacity", "0");
          tooltipEl.classList.remove("visible");
        });
      });
    });
  }

  // SVG Chart Builders
  function smoothPath(pts) {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      d += ` C ${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(1)}, ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function renderRingSVG(pct, color) {
    const r = 24, c = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, pct));
    const offset = c - (clamped / 100) * c;
    return `
      <svg width="62" height="62" viewBox="0 0 62 62" aria-hidden="true">
        <circle cx="31" cy="31" r="${r}" fill="none" stroke="#e7e5e4" stroke-width="4.5" />
        <circle cx="31" cy="31" r="${r}" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 31 31)" />
        <text x="31" y="35" text-anchor="middle" font-size="11.2" font-weight="600" fill="#0c0a09">${pct < 10 ? pct.toFixed(1) : Math.round(clamped)}%</text>
      </svg>`;
  }

  function renderWaveCarouselSVG(m) {
    const slide = state.carouselSlide;
    let values, labels, peakLabel;
    if (slide === 0) {
      values = m.series.map((x) => x.netRevenue);
      labels = m.series.map((x) => x.code);
      peakLabel = `Peak ${fmtCompact(Math.max(...values))}`;
    } else if (slide === 1) {
      values = m.series.map((x) => x.cumCash);
      labels = m.series.map((x) => x.code);
      peakLabel = `End ${fmtCompact(values[values.length - 1])}`;
    } else {
      values = m.series.map((x) => x.repeatShare);
      labels = m.series.map((x) => x.code);
      peakLabel = `Peak ${Math.max(...values).toFixed(0)}% Repeat`;
    }
    const W = 320, H = 148, pad = { top: 28, right: 16, bottom: 24, left: 16 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;
    const minV = Math.min(...values);
    const maxV = Math.max(...values);
    const lo = minV - Math.max(Math.abs(maxV - minV) * 0.14, 1);
    const hi = maxV + Math.max(Math.abs(maxV - minV) * 0.14, 1);
    const pts = values.map((v, i) => ({
      x: pad.left + (values.length === 1 ? pW / 2 : (i / (values.length - 1)) * pW),
      y: pad.top + pH - ((v - lo) / (hi - lo)) * pH,
      v, lbl: labels[i]
    }));
    let peakIdx = 0;
    values.forEach((v, i) => { if (v > values[peakIdx]) peakIdx = i; });
    const pk = pts[peakIdx];
    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Pro-forma trajectory wave">
        <path d="${smoothPath(pts)}" fill="none" stroke="#0c0a09" stroke-width="2" />
        <line x1="${pk.x}" y1="${pk.y}" x2="${pk.x}" y2="${H - pad.bottom}" stroke="#d6d3d1" stroke-dasharray="2,2" />
        <circle cx="${pk.x}" cy="${pk.y}" r="4.2" fill="#0c0a09" stroke="#ffffff" stroke-width="2" />
        <text x="${Math.min(W - 68, Math.max(68, pk.x))}" y="${Math.max(13, pk.y - 11)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0c0a09">${esc(peakLabel)}</text>
        <text x="${pts[0].x}" y="${H - 6}" text-anchor="start" font-size="10" fill="#777169">${esc(pts[0].lbl)}</text>
        ${peakIdx > 0 && peakIdx < pts.length - 1 ? `<text x="${pk.x}" y="${H - 6}" text-anchor="middle" font-size="10" font-weight="600" fill="#0c0a09">${esc(pk.lbl)}</text>` : ""}
        <text x="${pts[pts.length - 1].x}" y="${H - 6}" text-anchor="end" font-size="10" fill="#777169">${esc(pts[pts.length - 1].lbl)}</text>
      </svg>`;
  }

  function renderExecTrajectorySVG(m) {
    const series = m.series;
    const W = 420, H = 178, pad = { top: 34, right: 18, bottom: 26, left: 16 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;
    const maxV = Math.max(...series.map((d) => Math.max(d.netRevenue, d.cm1Total, d.paidSpend)), 100000) * 1.12;
    const stepX = pW / Math.max(1, series.length - 1);
    const toPt = (fn) => series.map((d, i) => ({
      x: pad.left + (series.length === 1 ? pW / 2 : i * stepX),
      y: pad.top + pH - (Math.max(0, fn(d)) / maxV) * pH
    }));
    const revPts = toPt((d) => d.netRevenue);
    const cm1Pts = toPt((d) => d.cm1Total);
    const spPts = toPt((d) => d.paidSpend);
    const pk = revPts[revPts.length - 1];
    const pillX = Math.max(54, Math.min(W - 54, pk.x - 16));
    let zones = "", xLabels = "";
    const zoneW = pW / series.length;
    series.forEach((d, i) => {
      const cx = revPts[i].x;
      const tip = `<strong>${d.label} (${d.units} orders)</strong><br/>Net Ex-GST Rev: ${fmtCompact(d.netRevenue)}<br/>CM1 Pre-CAC: ${fmtCompact(d.cm1Total)} (${d.cm1Pct.toFixed(1)}%)<br/>Mktg+CRM Spend: ${fmtCompact(d.paidSpend)}<br/>Operating EBITDA: ${fmtCompact(d.operatingProfit)}`;
      zones += `<rect class="svg-scrub-zone" x="${cx - zoneW / 2}" y="${pad.top}" width="${zoneW}" height="${pH}" fill="transparent" data-cx="${cx}" data-scrub-tip="${esc(tip)}" style="cursor:crosshair;" />`;
      if (series.length <= 6 || i % 2 === 0 || i === series.length - 1) {
        xLabels += `<text x="${cx}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#777169">${d.code}</text>`;
      }
    });
    return `
      <svg viewBox="0 0 ${W} ${H}" data-crosshair="true" role="img" aria-label="Revenue, CM1, and Spend Trajectory">
        <path d="${smoothPath(revPts)}" fill="none" stroke="#0c0a09" stroke-width="2" />
        <path d="${smoothPath(cm1Pts)}" fill="none" stroke="#16a34a" stroke-width="1.8" />
        <path d="${smoothPath(spPts)}" fill="none" stroke="#a8a29e" stroke-width="1.5" stroke-dasharray="4,3" />
        <line class="svg-crosshair" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + pH}" stroke="#0c0a09" stroke-width="1" stroke-dasharray="2,2" opacity="0" pointer-events="none" />
        <circle cx="${pk.x}" cy="${pk.y}" r="4" fill="#0c0a09" stroke="#ffffff" stroke-width="2" />
        <rect x="${pillX - 42}" y="${Math.max(4, pk.y - 26)}" width="84" height="19" rx="9.5" fill="#0c0a09" />
        <text x="${pillX}" y="${Math.max(17, pk.y - 13)}" text-anchor="middle" font-size="10" font-weight="500" fill="#ffffff">${series[series.length - 1].code} ${fmtCompact(series[series.length - 1].netRevenue)}</text>
        ${xLabels}${zones}
      </svg>`;
  }

  function renderHorizBarsSVG({ rows, labelW = 210, maxVal = null, fmt = (v) => v, heightPerRow = 32 }) {
    const W = 680, padR = 92, padT = 12, padB = 26;
    const H = padT + rows.length * heightPerRow + padB;
    const plotW = W - labelW - padR;
    const mVal = maxVal || Math.max(...rows.map((r) => r.val), 1) * 1.12;
    let body = "";
    for (let i = 0; i <= 4; i++) {
      const x = labelW + (plotW * i) / 4;
      body += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="#e7e5e4" stroke-width="1"/>`;
      body += `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#777169">${esc(fmt((mVal * i) / 4))}</text>`;
    }
    rows.forEach((r, i) => {
      const y = padT + i * heightPerRow + 5;
      const bh = heightPerRow - 10;
      const bw = Math.max(3, (r.val / mVal) * plotW);
      body += `<text x="${labelW - 10}" y="${y + bh / 2 + 4}" text-anchor="end" font-size="11.5" font-weight="500" fill="#0c0a09">${esc(r.label)}</text>`;
      body += `<rect data-tip="${esc(r.tip || `${r.label}: ${fmt(r.val)}`)}" x="${labelW}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${r.color || "#292524"}"/>`;
      body += `<text x="${labelW + bw + 8}" y="${y + bh / 2 + 4}" font-size="11" font-weight="600" fill="#0c0a09">${esc(fmt(r.val))}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img">${body}</svg>`;
  }

  function renderCompetitorMatrixSVG(filtered) {
    const W = 660, H = 290, pad = { top: 24, right: 24, bottom: 40, left: 58 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;
    const allMl = D.competitors.filter((c) => c.Sale_per_ml_INR != null);
    const sx = (v) => pad.left + (v / 14.8) * pW;
    const sy = (cnt) => pad.top + pH - ((cnt > 0 ? Math.log10(cnt + 1) : 0.3) / 5.1) * pH;
    let body = `<rect x="${pad.left}" y="${pad.top}" width="${pW}" height="${pH}" fill="#fafafa" stroke="#e7e5e4" rx="12" />`;
    [0, 3, 6, 9, 12, 14].forEach((xv) => {
      body += `<line x1="${sx(xv)}" y1="${pad.top}" x2="${sx(xv)}" y2="${pad.top + pH}" stroke="#e7e5e4" stroke-dasharray="3,3"/><text x="${sx(xv)}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="#777169">₹${xv}/ml</text>`;
    });
    [0, 1, 2, 3, 4, 5].forEach((yv) => {
      const y = pad.top + pH - (yv / 5.1) * pH;
      body += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#e7e5e4" stroke-dasharray="3,3"/><text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#777169">${yv === 0 ? "N/A" : `10^${yv}`}</text>`;
    });
    body += `<rect x="${sx(4.49)}" y="${pad.top}" width="${sx(5.99) - sx(4.49)}" height="${pH}" fill="#e6f6ef" opacity="0.85"/>`;
    body += `<line x1="${sx(6.0)}" y1="${pad.top}" x2="${sx(6.0)}" y2="${pad.top + pH}" stroke="#dc2626" stroke-dasharray="4,3" stroke-width="1.3"/>`;
    body += `<text x="${sx(6.18)}" y="${pad.top + 16}" text-anchor="start" font-size="10" font-weight="600" fill="#166534">Zone: ₹4.5–₹6.0/ml (SRC031)</text>`;
    allMl.forEach((c) => {
      const col = c.Format_Unit_Group.includes("Spray") ? (c.Brand === "Minimalist" ? "#1d4ed8" : "#166534") : (c.Is_Prestige_Outlier === "Yes" ? "#dc2626" : "#777169");
      const cx = sx(c.Sale_per_ml_INR), cy = sy(c.Reported_Count || 0);
      const dimmed = !filtered.some((f) => f.Record_ID === c.Record_ID);
      const tip = `<strong>${esc(c.Brand)} · ${esc(c.Product_SKU_Clean)}</strong><br/>Unit Rate: ₹${c.Sale_per_ml_INR}/ml | Sale: ${fmtINR(c.Sale_Price_INR)}<br/>Count: ${c.Reported_Count ?? "N/A"} | Rating: ${c.Avg_Star_Rating ?? "N/A"}`;
      body += `<circle cx="${cx}" cy="${cy}" r="${c.Format_Unit_Group.includes("Spray") ? 7 : 5.5}" fill="${col}" opacity="${dimmed ? 0.2 : 0.92}" stroke="#ffffff" stroke-width="1.5" data-tip="${esc(tip)}" />`;
      if (!dimmed && (c.Format_Unit_Group.includes("Spray") || c.Is_Prestige_Outlier === "Yes" || c.Record_ID === "COMP001")) {
        const yOff = c.Record_ID === "COMP001" ? -9 : (c.Record_ID === "COMP002" ? 12 : 4);
        body += `<text x="${cx + (cx > W - 155 ? -9 : 9)}" y="${cy + yOff}" text-anchor="${cx > W - 155 ? "end" : "start"}" font-size="10" font-weight="600" fill="#0c0a09">${esc(c.Record_ID)}: ${esc(c.Brand)}</text>`;
      }
    });
    return `<svg viewBox="0 0 ${W} ${H}">${body}</svg>`;
  }

  function renderWaterfallSVG(u) {
    const steps = [
      { lbl: "MRP", val: u.mrp, s: 0, e: u.mrp, c: "#777169" },
      { lbl: "10% Promo", val: -u.discVal, s: u.invoice, e: u.mrp, c: "#b45309" },
      { lbl: "18% GST", val: -u.gstVal, s: u.netRev, e: u.invoice, c: "#dc2626" },
      { lbl: "Net Ex-GST", val: u.netRev, s: 0, e: u.netRev, c: "#0c0a09" },
      { lbl: "COGS (Unv)", val: -u.cogs, s: u.netRev - u.cogs, e: u.netRev, c: "#dc2626" },
      { lbl: "3PL+RTO+PG", val: -(u.shipTotal + u.pgCod), s: u.cm1, e: u.netRev - u.cogs, c: "#b45309" },
      { lbl: "CM1 Pre-CAC", val: u.cm1, s: 0, e: u.cm1, c: "#16a34a" },
      { lbl: "Deliv CAC", val: -u.effCac, s: Math.min(u.cm2, u.cm1), e: Math.max(u.cm2, u.cm1), c: "#dc2626" },
      { lbl: "1st-Ord CM2", val: u.cm2, s: Math.min(0, u.cm2), e: Math.max(0, u.cm2), c: u.cm2 >= 0 ? "#16a34a" : "#dc2626" }
    ];
    const W = 760, H = 250, pad = { top: 28, right: 16, bottom: 34, left: 32 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;
    const minV = Math.min(0, u.cm2) - 25, maxV = u.mrp * 1.08;
    const toY = (v) => pad.top + pH - ((v - minV) / (maxV - minV)) * pH;
    const stepW = pW / steps.length, barW = Math.min(44, stepW * 0.58);
    let svg = `<line x1="${pad.left}" y1="${toY(0)}" x2="${W - pad.right}" y2="${toY(0)}" stroke="#a8a29e" />`;
    steps.forEach((st, i) => {
      const cx = pad.left + stepW * i + stepW / 2;
      const y1 = toY(st.e), y2 = toY(st.s);
      const tip = `<strong>${esc(st.lbl)}</strong><br/>Per Delivered Order: ${fmtINR(st.val, 2)}`;
      svg += `<rect x="${cx - barW / 2}" y="${y1}" width="${barW}" height="${Math.max(2, y2 - y1)}" rx="5" fill="${st.c}" data-tip="${esc(tip)}" />`;
      svg += `<text x="${cx}" y="${y1 - 6}" text-anchor="middle" font-size="10" font-weight="600" fill="#0c0a09">${fmtINR(st.val, 0)}</text>`;
      svg += `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="10" fill="#777169">${esc(st.lbl)}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}">${svg}</svg>`;
  }

  function renderCashflowSVG(series) {
    const W = 760, H = 250, pad = { top: 26, right: 24, bottom: 32, left: 86 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;
    const vals = series.map((d) => d.cumCash);
    const minV = Math.min(...vals, -100000) * 1.15;
    const maxV = Math.max(...vals, 100000) * 1.15;
    const toY = (v) => pad.top + pH - ((v - minV) / (maxV - minV)) * pH;
    const zeroY = toY(0), stepX = pW / series.length;
    const pts = series.map((d, i) => ({ x: pad.left + stepX * i + stepX / 2, y: toY(d.cumCash), ...d }));
    let nodes = "", labels = "", zones = "";
    pts.forEach((p, i) => {
      const tip = `<strong>${p.label}</strong><br/>Monthly EBITDA: ${fmtCompact(p.operatingProfit)}<br/>Cumul. Cashflow: ${fmtCompact(p.cumCash)}`;
      nodes += `<circle cx="${p.x}" cy="${p.y}" r="4.2" fill="${p.cumCash >= 0 ? "#16a34a" : "#dc2626"}" stroke="#ffffff" stroke-width="1.8" />`;
      labels += `<text x="${p.x}" y="${H - 10}" text-anchor="middle" font-size="10.5" fill="#777169">${p.code}</text>`;
      zones += `<rect class="svg-scrub-zone" x="${pad.left + stepX * i}" y="${pad.top}" width="${stepX}" height="${pH}" fill="transparent" data-cx="${p.x}" data-scrub-tip="${esc(tip)}" style="cursor:crosshair;" />`;
    });
    return `
      <svg viewBox="0 0 ${W} ${H}" data-crosshair="true">
        <line x1="${pad.left}" y1="${zeroY}" x2="${W - pad.right}" y2="${zeroY}" stroke="#0c0a09" stroke-dasharray="4,3" />
        <text x="${pad.left - 8}" y="${zeroY + 4}" text-anchor="end" font-size="10" font-weight="500" fill="#0c0a09">₹0 Break-Even</text>
        <path d="${smoothPath(pts)}" fill="none" stroke="#0c0a09" stroke-width="2.2" />
        <line class="svg-crosshair" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + pH}" stroke="#0c0a09" stroke-width="1" stroke-dasharray="2,2" opacity="0" pointer-events="none" />
        ${nodes}${labels}${zones}
      </svg>`;
  }

  function renderOrderMixSVG(series) {
    const W = 740, H = 230, pad = { top: 20, right: 18, bottom: 30, left: 48 };
    const pW = W - pad.left - pad.right, pH = H - pad.top - pad.bottom;
    const maxU = Math.max(...series.map((d) => d.units), 500) * 1.15;
    const stepX = pW / series.length, barW = Math.min(28, stepX * 0.56);
    let bars = "", labels = "";
    series.forEach((d, i) => {
      const cx = pad.left + stepX * i + stepX / 2;
      const newH = (d.newUnits / maxU) * pH, repH = (d.repeatUnits / maxU) * pH;
      const tip = `<strong>${d.label}</strong><br/>New Orders: ${fmtNum(d.newUnits)}<br/>Repeat Orders: ${fmtNum(d.repeatUnits)} (${d.repeatShare.toFixed(1)}%)`;
      bars += `<rect x="${cx - barW / 2}" y="${pad.top + pH - newH}" width="${barW}" height="${newH}" rx="3" fill="#292524" data-tip="${esc(tip)}" />`;
      bars += `<rect x="${cx - barW / 2}" y="${pad.top + pH - newH - repH - 1}" width="${barW}" height="${Math.max(0, repH)}" rx="3" fill="#a7e5d3" data-tip="${esc(tip)}" />`;
      labels += `<text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#777169">${d.code}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}">${bars}${labels}</svg>`;
  }

  // Google Trends Client-Side CSV Validator (VAL01-VAL07 Rules)
  function parseTrendsCsvText(text, filename) {
    const lines = text.replace(/\r/g, "").split("\n").filter((l) => l.trim().length > 0);
    let hdrIdx = 0;
    for (let i = 0; i < Math.min(8, lines.length); i++) {
      if (/^(keyword_id|keyword|Month|Week|Day|Region|Subregion),/i.test(lines[i].trim())) { hdrIdx = i; break; }
    }
    const splitCsv = (ln) => {
      const out = []; let cur = "", q = false;
      for (const ch of ln) {
        if (ch === '"') q = !q;
        else if (ch === "," && !q) { out.push(cur.trim()); cur = ""; }
        else cur += ch;
      }
      out.push(cur.trim());
      return out;
    };
    const hdr = splitCsv(lines[hdrIdx] || "");
    const hasCanonical = hdr.includes("keyword") && hdr.includes("date") && hdr.includes("interest_index");
    const raw = [];
    for (let r = hdrIdx + 1; r < lines.length; r++) {
      const vals = splitCsv(lines[r]);
      if (!vals.length) continue;
      if (hasCanonical) {
        const obj = {}; hdr.forEach((h, idx) => { obj[h] = vals[idx] ?? ""; }); raw.push(obj);
      } else {
        const pCol = hdr[0] || "", per = vals[0] || "";
        const isGeo = /^(Region|Subregion)$/i.test(pCol);
        for (let c = 1; c < hdr.length; c++) {
          const kwClean = hdr[c].replace(/:\s*\([^)]*\)\s*$/, "").trim();
          raw.push({
            keyword: kwClean, date: isGeo ? "ALL_PERIODS_5Y" : per, geography: isGeo ? per : "India",
            interest_index: vals[c] ?? "", category: "Beauty & Fitness", search_type: "Web Search",
            source_url: "https://trends.google.com/trends/", extraction_date: new Date().toISOString().slice(0, 10)
          });
        }
      }
    }
    const errors = [], warnings = [], verified = [], seen = new Map();
    const dateRe = /^(\d{4}-\d{2}(-\d{2})?|ALL_PERIODS_5Y)$/;
    raw.forEach((row, i) => {
      const st = String(row.data_state || "").toLowerCase(), idxStr = String(row.interest_index || "").trim();
      if (st === "unavailable" && (!idxStr || idxStr.toUpperCase() === "N/A")) return;
      const kw = String(row.keyword || "").trim().toLowerCase(), dt = String(row.date || "").trim();
      if (!dt || !dateRe.test(dt)) { errors.push(`Row ${i + 2} (${kw}): VAL01 invalid date '${dt}'`); return; }
      let geo = String(row.geography || "").trim().replace(/\s+/g, " ");
      if (!geo) { errors.push(`Row ${i + 2} (${kw}): VAL03 missing geography`); return; }
      if (/^(in|india|india \(all\))$/i.test(geo)) geo = "India";
      let numVal = null;
      if (idxStr === "<1") numVal = 0.5;
      else {
        numVal = Number(idxStr);
        if (!idxStr || Number.isNaN(numVal) || numVal < 0 || numVal > 100) {
          errors.push(`Row ${i + 2} (${kw}): VAL04 invalid index '${idxStr}'`);
          return;
        }
      }
      const key = `${kw}|${dt}|${geo}|${row.category || "Beauty & Fitness"}|${row.search_type || "Web Search"}`;
      if (seen.has(key)) { warnings.push(`Duplicate ignored (${kw} @ ${dt})`); return; }
      seen.set(key, numVal);
      verified.push({ keyword: kw, date: dt, geography: geo, interest_index: numVal, category: row.category || "Beauty & Fitness", search_type: row.search_type || "Web Search" });
    });
    return { rows: verified, errors, warnings, filename, state: verified.length > 0 ? "verified_imported" : "unavailable" };
  }

  function renderDiffBanner(m) {
    if (!state.diffMode) return "";
    const revD = m.totals.netRevenue - m.baseline.totals.netRevenue;
    const cm1D = m.totals.cm1Total - m.baseline.totals.cm1Total;
    const ebitD = m.totals.operatingProfit - m.baseline.totals.operatingProfit;
    return `
      <div class="diff-banner">
        <span><strong>Diff vs. Base Solo ₹549 Active:</strong> ${esc(state.scenario)} · ${esc(state.sku)} · ${state.cacMult.toFixed(2)}x CAC (M1–M${state.horizon})</span>
        <div class="diff-banner-metrics">
          <span>Net Ex-GST Rev: <strong class="${revD >= 0 ? "txt-pos" : "txt-neg"}">${revD >= 0 ? "+" : ""}${fmtCompact(revD)}</strong></span>
          <span>CM1 Pre-CAC: <strong class="${cm1D >= 0 ? "txt-pos" : "txt-neg"}">${cm1D >= 0 ? "+" : ""}${fmtCompact(cm1D)}</strong></span>
          <span>EBITDA: <strong class="${ebitD >= 0 ? "txt-pos" : "txt-neg"}">${ebitD >= 0 ? "+" : ""}${fmtCompact(ebitD)}</strong></span>
        </div>
      </div>`;
  }

  // ============================================================================
  // PAGE 1: EXECUTIVE OVERVIEW (6-CARD BENTO + FUTURE VALIDATION ROADMAP)
  // ============================================================================
  function renderExecTab(m) {
    const slideMeta = [
      { k: "Slide 1 of 3 · Top-Line Trajectory", title: `Net Ex-GST Revenue (M1–M${m.horizon})` },
      { k: "Slide 2 of 3 · Cash J-Curve", title: "Cumulative Operating EBITDA" },
      { k: "Slide 3 of 3 · Retention Mix", title: "Repeat Order Share (%)" }
    ][state.carouselSlide];

    const resPct = Number(((m.gov.resolvedCount / m.gov.totalCount) * 100).toFixed(1));
    const partPct = Number(((m.gov.partialCount / m.gov.totalCount) * 100).toFixed(1));
    const q = state.pnlSearch.trim().toLowerCase();
    const filteredRows = m.series.filter((r) => !q || r.label.toLowerCase().includes(q) || r.badge.toLowerCase().includes(q));
    const hybY1 = runBentoModel("Base", "Duo PRC003 ₹749", m.horizon, state.cacMult);
    const keyGates = (D.evidence_register || []).filter((e) => ["ISS04", "ISS01", "ISS03", "ISS06", "ISS07", "ISS09", "ISS10"].includes(e.Issue_ID));

    return `
      ${renderDiffBanner(m)}
      <div class="callout callout-warn">
        <strong>Hypothetical Concept &amp; Epistemic Disclosure:</strong> Conditional GO at <strong>₹549–₹599 + PRC003 ₹749 Duo</strong>, while category spray demand remains <strong>NOT VALIDATED</strong>. Primary survey (<code>0/500 gross</code>), buyer reviews (<code>0/100</code>), Trends (<code>0/12, HTTP 429</code>), and paid smoke test (<code>₹0 / ₹20,000</code>) are <strong>DEFERRED</strong> to the Future Validation Roadmap. Base Y1 Hybrid (70% ₹549 + 30% ₹749 Duo) achieves <code>₹132.52L</code> Net Ex-GST Rev &amp; <code>+₹5.35L</code> EBITDA.
      </div>

      <section class="bento-row-1">
        <!-- Card 1A: Dotted-Grid Signal Wave Carousel -->
        <article class="bento-card">
          <div class="card-head">
            <div class="card-title-wrap">
              <span class="card-icon-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 11c2.5 0 2.5-6 5-6s2.5 6 5 6 2-3 2-3"/></svg>
              </span>
              <span class="card-title">Pro-Forma Signal Curve</span>
            </div>
            <span class="card-meta">M1–M${m.horizon}</span>
          </div>
          <div class="wave-stage">${renderWaveCarouselSVG(m)}</div>
          <div class="carousel-foot">
            <div>
              <div class="carousel-caption">${slideMeta.k}</div>
              <div class="carousel-title">${slideMeta.title}</div>
              <div class="carousel-dots">
                ${[0, 1, 2].map((i) => `<button type="button" class="carousel-dash ${state.carouselSlide === i ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
              </div>
            </div>
            <div class="carousel-arrows">
              <button type="button" id="btn-wave-prev" class="circle-nav-btn" aria-label="Previous slide">&#8249;</button>
              <button type="button" id="btn-wave-next" class="circle-nav-btn primary" aria-label="Next slide">&#8250;</button>
            </div>
          </div>
        </article>

        <!-- Card 1B: Evidence Closure Readiness & 3 Nested Ring Sub-Cards -->
        <article class="bento-card">
          <div class="card-head">
            <div class="card-title-wrap">
              <span class="card-icon-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="3" width="11" height="10" rx="2"/><path d="M5.5 2v2.5M10.5 2v2.5M2.5 6.5h11"/></svg>
              </span>
              <span class="card-title">Phase 8 Evidence Closure</span>
            </div>
            <span class="card-meta">Closed ${m.gov.resolvedCount}/${m.gov.totalCount} (True Closure)</span>
          </div>

          <div class="milestone-bar-wrap">
            <div class="milestone-bar-meta">
              <span>Resolved (${m.gov.resolvedCount}) · Partial (${m.gov.partialCount}) · Open/Deferred (${m.gov.totalCount - m.gov.resolvedCount - m.gov.partialCount})</span>
              <strong class="tnum" style="color:var(--ink);">${resPct.toFixed(1)}%</strong>
            </div>
            <div class="segmented-track" role="progressbar" aria-valuenow="${Math.round(resPct)}" aria-valuemin="0" aria-valuemax="100">
              <div class="seg-done" style="width:${resPct}%;"></div>
              <div class="seg-proforma" style="width:${partPct}%;"></div>
              <div class="seg-deferred"></div>
            </div>
          </div>

          <div class="nested-sub-grid">
            <div class="nested-sub-card">
              ${renderRingSVG(Math.max(0, m.unit.cm1Pct), "#292524")}
              <div class="nested-sub-label">Unit CM1 Pre-CAC</div>
              <div class="nested-sub-val">${fmtINR(m.unit.cm1, 1)}</div>
            </div>
            <div class="nested-sub-card">
              ${renderRingSVG(resPct, "#16a34a")}
              <div class="nested-sub-label">True Closure</div>
              <div class="nested-sub-val">${m.gov.resolvedCount} / ${m.gov.totalCount} Issues</div>
            </div>
            <div class="nested-sub-card">
              <div class="nested-sub-label" style="margin-top:4px;">12M LTV : CAC</div>
              <div class="font-display tnum" style="font-size:36px; line-height:1; color:var(--ink);">${m.unit.ltvCac.toFixed(2)}x</div>
              <div class="nested-sub-val" style="color:var(--muted); font-weight:400;">3:1 Cap ${fmtINR(m.unit.maxCac3x, 0)}</div>
            </div>
          </div>
        </article>

        <!-- Card 1C: Headline Metric + Multi-Line Spline Trajectory -->
        <article class="bento-card">
          <div class="card-head">
            <div class="card-title-wrap">
              <span class="card-icon-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>
              </span>
              <span class="card-title">Revenue &amp; CM1 Trajectory</span>
            </div>
            <span class="soft-pill">${esc(m.skuKey)}</span>
          </div>
          <div class="headline-metric-row">
            <div>
              <span class="display-metric-lg">${fmtCompact(m.totals.netRevenue)}</span>
              <span class="display-metric-unit">net ex-GST</span>
            </div>
            <span class="card-meta ${m.totals.operatingProfit >= 0 ? "txt-pos" : "txt-neg"}">${fmtCompact(m.totals.operatingProfit)} EBITDA</span>
          </div>
          <div class="svg-wrap">${renderExecTrajectorySVG(m)}</div>
          <div class="inline-legend">
            <span><i class="legend-dot" style="background:#0c0a09;"></i>Net Revenue</span>
            <span><i class="legend-dot" style="background:#16a34a;"></i>CM1 Pre-CAC</span>
            <span><i class="legend-dot" style="background:#a8a29e;"></i>Mktg + CRM</span>
          </div>
        </article>
      </section>

      <section class="bento-row-2">
        <!-- Card 2A: Monthly Pro-Forma P&L Schedule -->
        <article class="bento-card">
          <div class="card-head">
            <div class="card-title-wrap">
              <span class="card-icon-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 4.5h10M3 8h10M3 11.5h6"/></svg>
              </span>
              <span class="card-title">Monthly Pro-Forma P&amp;L Schedule</span>
            </div>
            <div class="table-toolbar">
              <input type="search" id="pnl-search" class="pill-input" placeholder="Filter month or stage..." value="${esc(state.pnlSearch)}" />
              <button type="button" id="btn-export-pnl" class="pill-btn">Export CSV</button>
            </div>
          </div>
          <div class="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th class="num">Orders (Rep)</th>
                  <th class="num">Net Ex-GST Rev</th>
                  <th class="num">CM1 Pre-CAC</th>
                  <th class="num">EBITDA</th>
                  <th style="text-align:right;">Stage</th>
                </tr>
              </thead>
              <tbody>
                ${filteredRows.map((r) => {
                  const br = m.baseline.series[r.idx] || r;
                  const revD = r.netRevenue - br.netRevenue, ebD = r.operatingProfit - br.operatingProfit;
                  return `<tr>
                    <td>
                      <div class="row-primary-cell">
                        <span class="card-icon-circle" style="width:26px; height:26px; font-size:10.5px; font-weight:600;">${r.code}</span>
                        <div style="white-space:nowrap;">
                          <div class="row-title">${r.label}</div>
                          <div class="row-sub">Mktg ${fmtCompact(r.paidSpend)}</div>
                        </div>
                      </div>
                    </td>
                    <td class="num">${fmtNum(r.units)} <span style="color:var(--muted);">(${fmtNum(r.repeatUnits)})</span></td>
                    <td class="num"><strong style="color:var(--ink); font-weight:500;">${fmtCompact(r.netRevenue)}</strong>${state.diffMode ? `<span class="delta-inline ${revD >= 0 ? "txt-pos" : "txt-neg"}">${revD >= 0 ? "+" : ""}${fmtCompact(revD)}</span>` : ""}</td>
                    <td class="num">${fmtCompact(r.cm1Total)}</td>
                    <td class="num"><span class="${r.operatingProfit >= 0 ? "txt-pos" : "txt-neg"}" style="font-weight:500;">${fmtCompact(r.operatingProfit)}</span>${state.diffMode ? `<span class="delta-inline ${ebD >= 0 ? "txt-pos" : "txt-neg"}">${ebD >= 0 ? "+" : ""}${fmtCompact(ebD)}</span>` : ""}</td>
                    <td style="text-align:right;">${statusPillHtml(r.badge)}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <!-- Card 2B: Core Evidence Closure Gates -->
        <article class="bento-card">
          <div class="card-head">
            <div class="card-title-wrap">
              <span class="card-icon-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2.5 13 4.8v3.6c0 3-2.1 5.1-5 6.1-2.9-1-5-3.1-5-6.1V4.8L8 2.5z"/></svg>
              </span>
              <span class="card-title">Key Validation Gates</span>
            </div>
            <span class="card-meta">0 Templates Counted Closed</span>
          </div>
          <div class="gate-list">
            ${keyGates.map((g) => `
              <div class="gate-row">
                <div class="row-primary-cell" style="min-width:0;">
                  <span class="card-icon-circle" style="width:28px; height:28px; font-size:10px; font-weight:600;">${esc(g.Issue_ID)}</span>
                  <div style="min-width:0;">
                    <div class="row-title" style="font-size:12.8px;">${esc(String(g.Issue_Description).slice(0, 42))}${String(g.Issue_Description).length > 42 ? "…" : ""}</div>
                    <div class="row-sub" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(g.Verification_Status)}</div>
                  </div>
                </div>
                ${statusPillHtml(g.Current_Status)}
              </div>`).join("")}
          </div>
        </article>

        <!-- Card 2C: High-Contrast Dark Accent Anchor -->
        <article class="bento-card-dark">
          <div class="card-head">
            <span class="dark-pill">Unit Economics Anchor</span>
            <span class="card-meta" style="color:var(--on-dark-soft);">${esc(m.skuKey)}</span>
          </div>
          <div>
            <div class="dark-hero-stat">${fmtINR(m.unit.cm1, 1)}<span class="dark-hero-unit">CM1/ord</span></div>
            <div style="font-size:12.5px; color:var(--on-dark-soft); margin-top:4px;">1st-Order CM2 post Deliv CAC: <strong style="color:${m.unit.cm2 >= 0 ? "#a7e5d3" : "#fca5a5"};">${fmtINR(m.unit.cm2, 2)}</strong></div>
          </div>
          <div class="dark-meta-list">
            <div class="dark-meta-row"><span>Net Ex-GST (10% Promo / 18% GST)</span><strong>${fmtINR(m.unit.netRev, 2)}</strong></div>
            <div class="dark-meta-row"><span>Blended Delivered CAC (@90.69%)</span><strong>${fmtINR(m.unit.effCac, 2)}</strong></div>
            <div class="dark-meta-row"><span>Healthy 3:1 LTV:CAC Ceiling</span><strong>${fmtINR(m.unit.maxCac3x, 2)}</strong></div>
            <div class="dark-meta-row"><span>Base Hybrid 70/30 Y1 SOM</span><strong>₹1.33 Cr (+₹5.35L EBITDA)</strong></div>
            <div class="dark-meta-row"><span>₹99 Refundable Deposit</span><strong>Excluded from ROAS</strong></div>
          </div>
          <button type="button" id="btn-dark-cmd" class="white-pill-cta">Open Command Menu</button>
        </article>
      </section>

      <section class="bento-grid-3">
        ${(D.future_validation_roadmap || []).map((g, idx) => `
          <article class="bento-card">
            <div class="card-head">
              <span class="soft-pill">Future Validation Roadmap · ${idx + 1}</span>
              ${statusPillHtml(g.Budget)}
            </div>
            <div class="card-title">${esc(g.Gate)}</div>
            <p style="font-size:12.8px;">${esc(g.Scope)}</p>
            <div class="card-foot-note"><strong>Exit Gate:</strong> ${esc(g.Exit_Criteria)}</div>
          </article>`).join("")}
      </section>`;
  }

  // ============================================================================
  // PAGE 2: MARKET ANALYSIS & GOOGLE TRENDS (ZERO FABRICATED SEASONALITY)
  // ============================================================================
  function renderMarketTab() {
    const recAll = D.market_reconciliation || [];
    let recs = recAll.slice();
    if (state.marketScope === "Retained") recs = recs.filter((r) => String(r["Mandatory Classification"]).toLowerCase().includes("primary"));
    else if (state.marketScope === "Clinical") recs = recs.filter((r) => String(r.Record_ID).includes("MKT004") || String(r.Record_ID).includes("MKT005") || String(r.Record_ID).includes("MKT002"));
    else if (state.marketScope === "ExcludedPending") recs = recs.filter((r) => String(r["Mandatory Classification"]).toLowerCase().includes("exclude") || String(r["Mandatory Classification"]).toLowerCase().includes("pending"));

    const fxKeyMap = {
      FY26: { label: "RBI FY26 Avg (₹88.31/USD)", col: "FY26 INR Cr (₹88.3071)" },
      FY25: { label: "RBI FY25 Avg (₹84.58/USD)", col: "FY25 INR Cr (₹84.5756)" },
      WB88: { label: "Workbook (₹88.00/USD)", col: "Workbook INR (₹88)" }
    };
    const fxSel = fxKeyMap[state.fxBasis] || fxKeyMap.FY26;
    const gtImp = state.trendsImport;
    const isVerifiedTrends = gtImp.state === "verified_imported" && gtImp.rows.length > 0;
    const gtSummary = {};
    if (isVerifiedTrends) {
      gtImp.rows.forEach((r) => {
        if (!gtSummary[r.keyword]) gtSummary[r.keyword] = { count: 0, sum: 0, max: -1 };
        const g = gtSummary[r.keyword]; g.count++; g.sum += r.interest_index; g.max = Math.max(g.max, r.interest_index);
      });
    }

    return `
      <div class="callout callout-alert">
        <strong>Market Validation Ruling — NOT VALIDATED AT SPRAY LEVEL:</strong> Conflicting MarkNtel estimates (<code>MKT006 $1.17B</code> excluded; <code>SRC029 $0.74B @ 7.80%</code> vs <code>MKT008 $263M @ 16.50%</code> held <strong>Unresolved 2.61× Split</strong>) are never averaged. Zero synthetic seasonal search curves appear below.
      </div>

      <section class="bento-grid-2">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Reconciled Market Scale (${esc(fxSel.label)})</span>
            <div class="table-toolbar">
              <select id="mkt-scope" class="pill-select-inline">
                <option value="All" ${state.marketScope === "All" ? "selected" : ""}>All 9 Reconciled Rows</option>
                <option value="Retained" ${state.marketScope === "Retained" ? "selected" : ""}>Primary Retained Only</option>
                <option value="Clinical" ${state.marketScope === "Clinical" ? "selected" : ""}>Clinical &amp; Online Channel</option>
                <option value="ExcludedPending" ${state.marketScope === "ExcludedPending" ? "selected" : ""}>Excluded &amp; Pending</option>
              </select>
              <select id="mkt-fx" class="pill-select-inline">
                <option value="FY26" ${state.fxBasis === "FY26" ? "selected" : ""}>RBI FY26 (₹88.31)</option>
                <option value="FY25" ${state.fxBasis === "FY25" ? "selected" : ""}>RBI FY25 (₹84.58)</option>
                <option value="WB88" ${state.fxBasis === "WB88" ? "selected" : ""}>WB (₹88.00)</option>
              </select>
            </div>
          </div>
          <div class="svg-wrap">
            ${renderHorizBarsSVG({
              labelW: 195,
              rows: recs.map((r) => {
                const v = r[fxSel.col];
                const cls = String(r["Mandatory Classification"] || "");
                const col = cls.includes("Exclude") ? "#dc2626" : (cls.includes("Pending") ? "#b45309" : (cls.includes("Primary") ? "#166534" : "#292524"));
                return { label: r.Record_ID, val: v, color: col, tip: `<strong>${esc(r.Record_ID)}</strong><br/>₹${fmtNum(v, 1)} Cr (${esc(cls)})<br/>CAGR: ${r["Published CAGR"] != null ? fmtPct(r["Published CAGR"], 2) : "N/A"}` };
              }),
              fmt: (v) => `₹${fmtNum(v, 0)} Cr`
            })}
          </div>
          <div class="card-foot-note">Color key: Forest Green = Primary Retained (MKT007 + SRC029) | Dark = Contextual | Amber = Pending Verification (MKT008 PR) | Red = Excluded (MKT006/001).</div>
        </article>

        <article class="bento-card-dark">
          <div class="card-head"><span class="dark-pill">TAM / SAM / SOM Separation</span>${statusPillHtml("NOT VALIDATED")}</div>
          <div>
            <div class="dark-hero-stat">₹34.36<span class="dark-hero-unit">Cr Base Spray SAM</span></div>
            <p style="font-size:12.8px; color:var(--on-dark-soft); margin-top:8px; line-height:1.5;">Bottom-Up Spray-Only Funnel Ex-GST spans ₹4.81 Cr (Low) to ₹163.59 Cr (High), capped at IJDVL 2009 28.2% back acne incidence (n=309, zero double-counting).</p>
          </div>
          <div class="dark-meta-list">
            <div class="dark-meta-row"><span>TAM · Body Lotion &amp; Clinical Pool</span><strong>₹6,063 / ₹5,900 Cr</strong></div>
            <div class="dark-meta-row"><span>Top-Down Clinical All-Format Check</span><strong>₹29.5 – ₹185.9 Cr</strong></div>
            <div class="dark-meta-row"><span>Y1 Base Hybrid SOM (70/30)</span><strong>₹1.33 Cr (3.87% Base SAM)</strong></div>
            <div class="dark-meta-row"><span>MarkNtel Conflict ($0.74B vs $263M)</span><strong>2.61× Unresolved</strong></div>
          </div>
        </article>
      </section>

      <section class="bento-grid-2-eq">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Path C: Bottom-Up Spray SAM Funnel (No Double-Counting)</span>
            ${statusPillHtml("SCENARIO ONLY (NOT VALIDATED)")}
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>Funnel Parameter</th><th class="num">Low</th><th class="num">Base</th><th class="num">High</th><th>Basis Tag</th></tr></thead>
              <tbody>
                ${(D.sam_bottom_up || []).map((r) => {
                  const nm = String(r["Funnel Stage / Parameter"] || "");
                  const isPct = nm.includes("%") || nm.includes("Rate"), isM = nm.includes("Million");
                  const fmtV = (v) => v == null ? "N/A" : (isPct ? `${(Number(v) * 100).toFixed(1)}%` : (isM ? `${Number(v).toFixed(2)}M` : (nm.includes("INR Crore") ? `₹${Number(v).toFixed(2)} Cr` : (nm.includes("Frequency") ? `${Number(v).toFixed(2)}x` : (nm.includes("ASP") ? `₹${Number(v).toFixed(2)}` : fmtNum(v, 0))))));
                  return `<tr class="${nm.includes("Bottom-Up Spray-Specific SAM") ? "row-hilite" : ""}">
                    <td><strong>${esc(nm)}</strong></td><td class="num">${fmtV(r.Low)}</td><td class="num">${fmtV(r.Base)}</td><td class="num">${fmtV(r.High)}</td>
                    <td>${statusPillHtml(r["Evidence Classification"])}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">MarkNtel 2.61× Divergence &amp; MKT006 Exclusion</span>
            ${statusPillHtml(D.markntel_conflict ? D.markntel_conflict.status : "Awaiting External Confirmation")}
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>MarkNtel Record / Live URL Check</th><th class="num">Orig Value</th><th class="num">CAGR</th><th>Verdict</th></tr></thead>
              <tbody>
                <tr><td><strong>MKT006 (Workbook Claim)</strong><br><span class="row-sub">Cited SRC003 (Absent on live page)</span></td><td class="num">$1.17B (2025)</td><td class="num">3.87%</td><td>${statusPillHtml("Exclude due to incompatible definition")}</td></tr>
                <tr class="row-hilite"><td><strong>SRC029 / MKT007 (2027–2033 Page)</strong><br><span class="row-sub">HTTP 200 · Top-5 = 48% · Female 65%</span></td><td class="num">$0.74B (2026)</td><td class="num">7.80%</td><td>${statusPillHtml("Retain as primary market estimate")}</td></tr>
                <tr><td><strong>SRC030 / MKT008 (Jul 4, 2026 PR)</strong><br><span class="row-sub">HTTP 200 · Top-5 = 57% · Female 58%</span></td><td class="num">$263M (2025)</td><td class="num">16.50%</td><td>${statusPillHtml("Pending verification")}</td></tr>
              </tbody>
            </table>
          </div>
          <div class="card-foot-note">Both live HTTP 200 MarkNtel figures remain separated side-by-side without averaging (<code>2.61×</code> divergence requires formal vendor TOC reply).</div>
        </article>
      </section>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Google Trends 2-Group Verified Analysis (261 Weeks · India · Shared Anchor: Body acne)</span>
          ${statusPillHtml("Verified Imported (2 Groups)")}
        </div>
        <div class="callout callout-ok" style="margin-bottom:4px;">
          <strong>Empirical Trends Integrated (<code>2021-12-05</code> to <code>2026-11-29</code>):</strong> <code>Body acne</code> leads Group 1 (mean <code>61.98</code>, <code>+26.9%</code>) and <code>Salicylic acid body wash</code> grew <code>+58.0%</code> (<code>14.58</code> → <code>23.03</code>), while <code>Body acne spray</code> (<code>0.02</code>, <code>260/261</code> zero weeks) and <code>Body bumps</code> (<code>0.00</code>) show negligible standalone search demand. Scores are relative indices (<code>0–100</code>), not search volumes.
        </div>
        <div class="bento-grid-2-eq">
          ${(D.trends_2group || []).map((grp) => `
            <div class="table-scroll">
              <div style="font-size:12.5px; font-weight:600; color:var(--ink); margin-bottom:6px;">${esc(grp.group.replace(/_/g, " "))}</div>
              <table>
                <thead><tr><th>Keyword</th><th class="num">5Y Mean</th><th class="num">Peak (Date)</th><th class="num">2022–23</th><th class="num">2024–26</th><th class="num">Zero Wks</th></tr></thead>
                <tbody>
                  ${(grp.timeline_stats || []).map((s) => `<tr class="${s.keyword === "Body acne" ? "row-hilite" : ""}">
                    <td><strong>${esc(s.keyword)}</strong></td>
                    <td class="num">${Number(s.mean).toFixed(2)}</td>
                    <td class="num">${Number(s.max).toFixed(0)} <span class="row-sub">(${esc(s.peak_date || "")})</span></td>
                    <td class="num">${s.mean_2022_23 != null ? Number(s.mean_2022_23).toFixed(2) : "N/A"}</td>
                    <td class="num">${s.mean_2024_26 != null ? Number(s.mean_2024_26).toFixed(2) : "N/A"}</td>
                    <td class="num">${s.zero_weeks}/${s.weeks}</td>
                  </tr>`).join("")}
                </tbody>
              </table>
            </div>`).join("")}
        </div>
        <div class="table-scroll" style="margin-top:8px;">
          <table>
            <thead><tr><th>Group</th><th>Keyword</th><th class="num">Observed States/UTs</th><th class="num">Missing Regions</th><th>Top 3 Regions (Share %)</th></tr></thead>
            <tbody>
              ${(D.trends_2group || []).flatMap((grp) => (grp.geo_availability || []).map((g) => `<tr>
                <td>${esc(grp.group.split("_")[0])}</td>
                <td><strong>${esc(g.keyword)}</strong></td>
                <td class="num">${g.observed_regions} / ${g.total_regions}</td>
                <td class="num">${g.missing_regions}</td>
                <td>${g.top_3_regions && g.top_3_regions.length ? g.top_3_regions.map((t) => `${esc(t[0])} (${t[1]}%)`).join(" · ") : "<em>Below threshold (Missing)</em>"}</td>
              </tr>`)).join("")}
            </tbody>
          </table>
        </div>
        <div class="upload-box" style="margin-top:8px;">
          <div><strong>Optional Re-Import CSV:</strong> Upload updated <code>multiTimeline.csv</code> / <code>geoMap.csv</code> to run in-browser <code>VAL01–VAL05</code> checks.</div>
          <div class="table-toolbar">
            <input type="file" id="gt-csv-input" accept=".csv" style="font-size:12px;" />
            ${gtImp.filename ? `<button type="button" id="gt-csv-reset" class="pill-btn">Reset</button>` : ""}
          </div>
        </div>
      </article>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Consolidated Secondary Research Benchmarks (Euromonitor, 1Lattice, BEAUTY&amp;YOU, MarkNtel, EMR)</span>
          ${statusPillHtml("Separate Categories — Never Averaged")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Publisher / Source</th><th>Category Scope</th><th>Reference Year</th><th class="num">Reported Value</th><th>Qualification &amp; Caveat</th></tr></thead>
            <tbody>
              <tr><td><strong>1Lattice (Mar 2026)</strong></td><td>Total India BPC</td><td>FY25 → FY30</td><td class="num">USD 27B → 39B</td><td>Broad BPC (Online USD 6B → 13B); no standalone body-lotion split</td></tr>
              <tr><td><strong>BEAUTY&amp;YOU / 1Lattice (Jun 2023)</strong></td><td>Total India BPC</td><td>FY22</td><td class="num">USD 16.8B</td><td>Bath &amp; Shower 23%, Skincare 14% (USD 2.4B); survey n=450</td></tr>
              <tr><td><strong>Honasa / RedSeer Prospectus</strong></td><td>Bath &amp; Body Share</td><td>2022</td><td class="num">23% of BPC</td><td>Broad category share, not equivalent to body lotion</td></tr>
              <tr class="row-hilite"><td><strong>Euromonitor Passport</strong></td><td>India Body Care</td><td>2022 / 2024</td><td class="num">₹2,665 Cr / ₹3,645 Cr</td><td>INR 26,652.4M (2022, 10.1% 7Y CAGR); 2024 INR 36,453.8M (+18%) pending Passport table check</td></tr>
              <tr><td><strong>MarkNtel (Jul 2026 PR)</strong></td><td>India Body Lotion</td><td>2025 → 2032</td><td class="num">USD 263M → 710M</td><td>16.50% CAGR; basis undisclosed</td></tr>
              <tr class="row-hilite"><td><strong>MarkNtel (Nov 2026 CG19194)</strong></td><td>India Body Lotion</td><td>2026 → 2033</td><td class="num">USD 0.74B → 1.25B</td><td>7.80% CAGR; rounded public figure</td></tr>
              <tr class="row-hilite"><td><strong>EMR (May 2025 / Live)</strong></td><td>India Body Lotion</td><td>2024 / 2025 → 2035</td><td class="num">USD 636.9M / 686.6M</td><td>7.80% CAGR to USD 1,455.14M (2035); RSP/GST basis paywalled</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Section 15: TAM / SAM / SOM Scenario Model — Body Clarifying Leave-on Lotion (Hypothetical)</span>
          ${statusPillHtml("Scenario Model — Assumptions Labelled")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Scenario</th><th class="num">TAM Input (2026)</th><th class="num">TAM (INR Cr @ ₹85/USD)</th><th class="num" title="Planning assumption, not published segment share">Product-Relevant % (Assumed)</th><th class="num" title="Planning assumption, not verified channel split">Online % (Assumed)</th><th class="num">Annual SAM</th><th class="num" title="Illustrative 3-5 yr capture assumption">SOM % (Assumed)</th><th class="num">Annual SOM</th><th>Evidence Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Conservative</strong></td><td class="num">USD 284M (MarkNtel Jul 2026 PR)</td><td class="num">₹2,414 cr</td><td class="num">10%</td><td class="num">20%</td><td class="num">₹48.3 cr</td><td class="num">1%</td><td class="num">₹0.48 cr</td><td>Publisher Lower + Assumed Filters</td></tr>
              <tr class="row-hilite"><td><strong>Base Illustration</strong></td><td class="num" title="Selected planning anchor, NOT mathematical midpoint">USD 450M (Planning Anchor)</td><td class="num">₹3,825 cr</td><td class="num">15%</td><td class="num">25%</td><td class="num">₹143.4 cr</td><td class="num">2%</td><td class="num">₹2.87 cr</td><td>Planning Anchor (Not Publisher Estimate)</td></tr>
              <tr><td><strong>Upside</strong></td><td class="num">USD 740M (MarkNtel Nov 2026 CG19194)</td><td class="num">₹6,290 cr</td><td class="num">20%</td><td class="num">30%</td><td class="num">₹377.4 cr</td><td class="num">3%</td><td class="num">₹11.32 cr</td><td>Publisher Higher + Assumed Filters</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-foot">Formulas: TAM (INR Cr) = USD M × 85 / 10; SAM = TAM × Product-Relevant % × Online %; SOM = SAM × SOM %. Note: USD 450M is a planning anchor, not a mathematical midpoint or publisher estimate.</div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Research Validation &amp; Pending Evidence</span>
          ${statusPillHtml("Transparent Evidence Governance")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Workstream / Item</th><th>Evidence Summary</th><th>Status Label</th><th>Next Action</th></tr></thead>
            <tbody>
              <tr><td><strong>Google Trends (India, 2021–2026)</strong></td><td>2 batches, 9 unique keywords, 261 weekly &amp; 36 geo rows/batch</td><td><span class="pill">Verified</span></td><td>Retain as directional search-interest only</td></tr>
              <tr><td><strong>1Lattice &amp; BEAUTY&amp;YOU BPC</strong></td><td>Full PDFs reviewed (USD 27B FY25; USD 16.8B FY22)</td><td><span class="pill">Public Evidence Available</span></td><td>Broad BPC context only</td></tr>
              <tr><td><strong>MarkNtel Jul vs Nov 2026</strong></td><td>USD 284M vs USD 0.74B (2026); no public reconciliation</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Keep separate; Pending Validation</td></tr>
              <tr><td><strong>Euromonitor 2024 Body Care</strong></td><td>INR 36,453.8M (+18%) RSP excerpt; product mapping incomplete</td><td><span class="pill">Partially Verified</span></td><td>Pending Validation of Passport table</td></tr>
              <tr><td><strong>EMR Valuation Basis</strong></td><td>USD 636.94M (2024) / USD 686.62M (2025); RSP/GST undisclosed</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Pending Validation</td></tr>
              <tr><td><strong>TAM / SAM / SOM Filters</strong></td><td>USD 450M anchor, 10–20% relevance, 20–30% online, 1–3% SOM</td><td><span class="pill">Assumption</span></td><td>Validate filters in Gate 3</td></tr>
              <tr><td><strong>Primary Survey (n&ge;385) &amp; 100 Reviews</strong></td><td>Questionnaire, data dictionary &amp; frameworks ready</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
              <tr><td><strong>Paid Ad Test (₹499 / ₹549 / ₹749 Duo)</strong></td><td>₹20,000 planned budget; ₹0 actual spend</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Live 2026-12-05 Competitor Audit (COMP001–COMP011) — 100 ml 2% SA Spray vs Leave-on Lotion</span>
          ${statusPillHtml("Verified in Supplied Source")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Key Finding</th><th>Competitor(s)</th><th>Observed Live Data (2026-12-05)</th><th>Evidence Label</th></tr></thead>
            <tbody>
              <tr class="row-hilite"><td><strong>The Love Co Discloses 2% SA</strong></td><td>COMP009 (100 ml)</td><td>₹449 live (₹4.49/ml; MRP ₹599); 2% SA + Niacinamide/Cica/Zinc PCA; no full INCI</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Fixderma SA% Undisclosed &amp; Price Drop</strong></td><td>COMP007 (100 ml), COMP008 (50 ml)</td><td>₹468 (₹4.68/ml) &amp; ₹298 (₹5.96/ml); SA% omitted on PDP; shared 361 D2C reviews</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Derma Co Leave-on Lotion OOS</strong></td><td>COMP010 (250 ml)</td><td>1% SA Serum-Lotion (₹359, ₹1.44/ml) Sold Out on official D2C</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Internal Benchmarks Separated</strong></td><td>COMP001, COMP002, COMP003</td><td>COMP001: Combined 2% SA+LHA (rinse-off); COMP002: HOCl 0% SA (₹1.80/ml); COMP003: ₹1.49/g (excl. from ml)</td><td>Verified in supplied source</td></tr>
            </tbody>
          </table>
        </div>
      </article>`;
  }

  // ============================================================================
  // PAGE 3: COMPETITOR INTELLIGENCE (REAL 11 SKUS + PHASE 7 PDP CLAIMS + ASM006)
  // ============================================================================
  function renderCompetitorTab() {
    const cats = ["All", ...new Set(D.competitors.map((c) => c.Format_Unit_Group))];
    const q = state.compSearch.trim().toLowerCase();
    const filtered = D.competitors.filter((c) => {
      if (state.compCat !== "All" && c.Format_Unit_Group !== state.compCat) return false;
      if (!q) return true;
      return `${c.Brand} ${c.Product_SKU_Clean} ${c.Disclosed_Actives_Original} ${c.Format_Unit_Group}`.toLowerCase().includes(q);
    }).sort((a, b) => {
      const dir = state.compSortAsc ? 1 : -1;
      const col = state.compSortCol;
      const va = a[col], vb = b[col];
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      return typeof va === "number" ? (va - vb) * dir : String(va).localeCompare(String(vb)) * dir;
    });

    return `
      <section class="bento-grid-2">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Positioning Matrix (Sale ₹/ml vs. Log10 Review Proof)</span>
            <div class="table-toolbar">
              <select id="cmp-cat" class="pill-select-inline">${cats.map((v) => `<option value="${esc(v)}" ${state.compCat === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>
              ${statusPillHtml("Excludes 180g COMP003")}
            </div>
          </div>
          <div class="svg-wrap">${renderCompetitorMatrixSVG(filtered)}</div>
          <div class="card-foot-note">11 observations (10 unique SKUs). Fixes ASM006 ₹6.00/ml ceiling strictly as Cross-Format Body Lotion Proxy (<code>SRC031 Redseer Jan 8, 2026</code>), detached from <code>SRC001</code>.</div>
        </article>

        <article class="bento-card-dark">
          <div class="card-head"><span class="dark-pill">Phase 7 Competitive Whitespace</span>${statusPillHtml("7/11 HTTP 200")}</div>
          <div>
            <div class="dark-hero-stat">₹4.82<span class="dark-hero-unit">/ml SA spray vol-wt</span></div>
            <p style="font-size:12.8px; color:var(--on-dark-soft); margin-top:8px; line-height:1.5;">Only 2 leave-on SA body sprays exist (2,149 ratings) vs 151,483 rinse-off SA wash reviews (70.5× gap). COMP009 Myntra SA% remains strictly Not Disclosed.</p>
          </div>
          <div class="dark-meta-list">
            <div class="dark-meta-row"><span>Direct SA Peer #1 (COMP007)</span><strong>Fixderma 2% SA · ₹514 (4.4★ / 2,127)</strong></div>
            <div class="dark-meta-row"><span>Direct SA Peer #2 (COMP009)</span><strong>Love Co · ₹449 (4.1★ / 22 · SA% N/D)</strong></div>
            <div class="dark-meta-row"><span>Internal Minimalist Base (COMP001–003)</span><strong>9,843 Total Body Reviews</strong></div>
            <div class="dark-meta-row"><span>ASM006 ₹6.00/ml Attribution</span><strong>SRC031 Redseer Body Lotion</strong></div>
          </div>
        </article>
      </section>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Complete Competitor &amp; Verified PDP Claims / Directions Catalogue (${filtered.length} Shown)</span>
          <input type="search" id="comp-search" class="pill-input" placeholder="Search brand, ingredient, claim..." value="${esc(state.compSearch)}" />
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th class="sortable" data-sort="Record_ID">ID</th>
                <th class="sortable" data-sort="Brand">Brand &amp; SKU</th>
                <th>Format (Size)</th>
                <th class="num sortable" data-sort="Sale_Price_INR">MRP / Sale</th>
                <th class="num sortable" data-sort="Sale_per_ml_INR">Unit Rate</th>
                <th>SA% &amp; Verified PDP Claims / Directions (Phase 7)</th>
                <th class="num">Count / Rating</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((c) => {
                const mas = (D.competitor_master || []).find((m) => m.Record_ID === c.Record_ID) || {};
                return `<tr>
                  <td><strong>${esc(c.Record_ID)}</strong></td>
                  <td><div class="row-title">${esc(c.Brand)}</div><div class="row-sub">${esc(c.Product_SKU_Clean)}</div></td>
                  <td>${esc(c.Format_Unit_Group)} (${c.Pack_Size}${esc(c.Pack_Unit)})</td>
                  <td class="num">${fmtINR(c.MRP_INR)} / <strong>${fmtINR(c.Sale_Price_INR)}</strong></td>
                  <td class="num">${c.Sale_per_ml_INR != null ? `₹${c.Sale_per_ml_INR.toFixed(2)}/ml` : (c.Sale_per_g_INR != null ? `₹${c.Sale_per_g_INR.toFixed(2)}/g` : "N/A")}</td>
                  <td>
                    <div style="margin-bottom:4px;">${statusPillHtml(mas.Salicylic_Acid_Concentration || c.Disclosed_Actives_Original)}</div>
                    <div style="font-size:11.8px; color:var(--body-strong);"><strong>Claims:</strong> ${esc(mas.Product_Claims || "N/A")}</div>
                    <div style="font-size:11.2px; color:var(--muted);"><strong>Directions:</strong> ${esc(mas.Usage_Directions || "N/A")}</div>
                  </td>
                  <td class="num">${c.Reported_Count != null ? fmtNum(c.Reported_Count) : "N/A"}<br><span class="row-sub">${c.Avg_Star_Rating != null ? `${c.Avg_Star_Rating}★` : "Not Disclosed"}</span></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Section 15: TAM / SAM / SOM Scenario Model — Body Clarifying Leave-on Lotion (Hypothetical)</span>
          ${statusPillHtml("Scenario Model — Assumptions Labelled")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Scenario</th><th class="num">TAM Input (2026)</th><th class="num">TAM (INR Cr @ ₹85/USD)</th><th class="num" title="Planning assumption, not published segment share">Product-Relevant % (Assumed)</th><th class="num" title="Planning assumption, not verified channel split">Online % (Assumed)</th><th class="num">Annual SAM</th><th class="num" title="Illustrative 3-5 yr capture assumption">SOM % (Assumed)</th><th class="num">Annual SOM</th><th>Evidence Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Conservative</strong></td><td class="num">USD 284M (MarkNtel Jul 2026 PR)</td><td class="num">₹2,414 cr</td><td class="num">10%</td><td class="num">20%</td><td class="num">₹48.3 cr</td><td class="num">1%</td><td class="num">₹0.48 cr</td><td>Publisher Lower + Assumed Filters</td></tr>
              <tr class="row-hilite"><td><strong>Base Illustration</strong></td><td class="num" title="Selected planning anchor, NOT mathematical midpoint">USD 450M (Planning Anchor)</td><td class="num">₹3,825 cr</td><td class="num">15%</td><td class="num">25%</td><td class="num">₹143.4 cr</td><td class="num">2%</td><td class="num">₹2.87 cr</td><td>Planning Anchor (Not Publisher Estimate)</td></tr>
              <tr><td><strong>Upside</strong></td><td class="num">USD 740M (MarkNtel Nov 2026 CG19194)</td><td class="num">₹6,290 cr</td><td class="num">20%</td><td class="num">30%</td><td class="num">₹377.4 cr</td><td class="num">3%</td><td class="num">₹11.32 cr</td><td>Publisher Higher + Assumed Filters</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-foot">Formulas: TAM (INR Cr) = USD M × 85 / 10; SAM = TAM × Product-Relevant % × Online %; SOM = SAM × SOM %. Note: USD 450M is a planning anchor, not a mathematical midpoint or publisher estimate.</div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Research Validation &amp; Pending Evidence</span>
          ${statusPillHtml("Transparent Evidence Governance")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Workstream / Item</th><th>Evidence Summary</th><th>Status Label</th><th>Next Action</th></tr></thead>
            <tbody>
              <tr><td><strong>Google Trends (India, 2021–2026)</strong></td><td>2 batches, 9 unique keywords, 261 weekly &amp; 36 geo rows/batch</td><td><span class="pill">Verified</span></td><td>Retain as directional search-interest only</td></tr>
              <tr><td><strong>1Lattice &amp; BEAUTY&amp;YOU BPC</strong></td><td>Full PDFs reviewed (USD 27B FY25; USD 16.8B FY22)</td><td><span class="pill">Public Evidence Available</span></td><td>Broad BPC context only</td></tr>
              <tr><td><strong>MarkNtel Jul vs Nov 2026</strong></td><td>USD 284M vs USD 0.74B (2026); no public reconciliation</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Keep separate; Pending Validation</td></tr>
              <tr><td><strong>Euromonitor 2024 Body Care</strong></td><td>INR 36,453.8M (+18%) RSP excerpt; product mapping incomplete</td><td><span class="pill">Partially Verified</span></td><td>Pending Validation of Passport table</td></tr>
              <tr><td><strong>EMR Valuation Basis</strong></td><td>USD 636.94M (2024) / USD 686.62M (2025); RSP/GST undisclosed</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Pending Validation</td></tr>
              <tr><td><strong>TAM / SAM / SOM Filters</strong></td><td>USD 450M anchor, 10–20% relevance, 20–30% online, 1–3% SOM</td><td><span class="pill">Assumption</span></td><td>Validate filters in Gate 3</td></tr>
              <tr><td><strong>Primary Survey (n&ge;385) &amp; 100 Reviews</strong></td><td>Questionnaire, data dictionary &amp; frameworks ready</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
              <tr><td><strong>Paid Ad Test (₹499 / ₹549 / ₹749 Duo)</strong></td><td>₹20,000 planned budget; ₹0 actual spend</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Live 2026-12-05 Competitor Audit (COMP001–COMP011) — 100 ml 2% SA Spray vs Leave-on Lotion</span>
          ${statusPillHtml("Verified in Supplied Source")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Key Finding</th><th>Competitor(s)</th><th>Observed Live Data (2026-12-05)</th><th>Evidence Label</th></tr></thead>
            <tbody>
              <tr class="row-hilite"><td><strong>The Love Co Discloses 2% SA</strong></td><td>COMP009 (100 ml)</td><td>₹449 live (₹4.49/ml; MRP ₹599); 2% SA + Niacinamide/Cica/Zinc PCA; no full INCI</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Fixderma SA% Undisclosed &amp; Price Drop</strong></td><td>COMP007 (100 ml), COMP008 (50 ml)</td><td>₹468 (₹4.68/ml) &amp; ₹298 (₹5.96/ml); SA% omitted on PDP; shared 361 D2C reviews</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Derma Co Leave-on Lotion OOS</strong></td><td>COMP010 (250 ml)</td><td>1% SA Serum-Lotion (₹359, ₹1.44/ml) Sold Out on official D2C</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Internal Benchmarks Separated</strong></td><td>COMP001, COMP002, COMP003</td><td>COMP001: Combined 2% SA+LHA (rinse-off); COMP002: HOCl 0% SA (₹1.80/ml); COMP003: ₹1.49/g (excl. from ml)</td><td>Verified in supplied source</td></tr>
            </tbody>
          </table>
        </div>
      </article>`;
  }

  // ============================================================================
  // PAGE 4: CUSTOMER INSIGHTS (DEFERRED 0/500 & 0/100, HYPOTHESIS-BASED PERSONAS)
  // ============================================================================
  function renderCustomerTab(m) {
    return `
      <div class="callout callout-alert">
        <strong>Primary Customer Research DEFERRED (Zero Fabricated Rows):</strong> Field survey (<code>0 / 500 gross</code>, Cochran <code>n&gt;=385</code> valid target), verified buyer reviews (<code>0 / 100</code>), and <code>3</code> K-Means Persona slots (strictly labelled <strong><code>HYPOTHESIS-BASED</code></strong>) await Gate 3 of the Future Validation Roadmap. Missing schema fields <code>Occupation</code>, <code>Texture_Preference</code>, and <code>Purchase_Motivation</code> are resolved inside <code>Survey_Raw_Template.csv</code> (28 cols) and guarded in <code>Customer_Research_Analysis.ipynb</code>.
      </div>

      <section class="bento-grid-3">
        ${(D.personas_hypothesis || []).map((p, idx) => `
          <article class="bento-card">
            <div class="card-head">
              <span class="soft-pill">${esc(p.Persona_Slot || `Persona_${idx + 1}`)} (K=3 Slot)</span>
              ${statusPillHtml("HYPOTHESIS-BASED (DEFERRED)")}
            </div>
            <div class="card-title" style="font-size:15.5px;">Cluster ${idx} Hypothesis Framework</div>
            <p style="font-size:12.8px;">${esc(p.Hypothesis_Profile)}</p>
            <div class="card-foot-note">Status: ${esc(p.Status)} · BEN_S1–S6 secondary benchmarks strictly separated.</div>
          </article>`).join("")}
      </section>

      <section class="bento-grid-2-eq">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Secondary India Skincare Drivers (BEN_S1–S6)</span>
            ${statusPillHtml("Partial · Sample Caveats")}
          </div>
          <div class="svg-wrap">
            ${renderHorizBarsSVG({
              labelW: 205, maxVal: 108,
              rows: D.consumer_drivers.map((d) => ({
                label: d.Buying_or_Discovery_Driver,
                val: (d.Derm_Led_Survey_Pct != null ? d.Derm_Led_Survey_Pct : d.Hercules_Study_Pct) * 100,
                color: d.Driver_ID === "BEN_S6" ? "#dc2626" : (d.Driver_ID === "BEN_S4" ? "#b45309" : "#166534"),
                tip: `<strong>${esc(d.Buying_or_Discovery_Driver)}</strong><br/>Derm-Led (EVERQ): ${d.Derm_Led_Survey_Pct != null ? fmtPct(d.Derm_Led_Survey_Pct, 0) : "N/A"}<br/>Hercules Gen Z (n=100): ${d.Hercules_Study_Pct != null ? fmtPct(d.Hercules_Study_Pct, 0) : "N/A"}`
              })),
              fmt: (v) => `${v.toFixed(0)}%`
            })}
          </div>
          <div class="card-foot-note"><strong>Sample-Size Warning:</strong> Hercules (<code>SRC023</code>) skincare drivers originate from an <code>n=100 Gen Z early signal</code> (not representative of adult truncal acne); EVERQ (<code>SRC022</code>) raw <code>n = Not Disclosed</code>.</div>
        </article>

        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Unverified R&amp;D Hypotheses (HYP001–005) &amp; Cochran Power</span>
            ${statusPillHtml("Zero Observed Complaints")}
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>ID</th><th>Topic</th><th>Unverified R&amp;D Target</th><th>Validation Gate</th></tr></thead>
              <tbody>
                ${D.hypotheses.map((h) => `<tr>
                  <td><strong>${esc(h.Hypothesis_ID)}</strong></td><td>${esc(h.Topic)}</td>
                  <td>${esc(h.Hypothesis_or_Target_Statement)}</td><td>${esc(h.Validation_Method)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Statistical Power &amp; Cochran Margin-of-Error Scenarios (0 / 500 Deferred)</span>
          ${statusPillHtml("n >= 385 Required")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Survey Sample Scenario</th><th class="num">Valid Overall n</th><th class="num">Per-Cell n</th><th class="num">Overall 95% MoE</th><th class="num">Per-Cell MoE</th><th class="num">80% MDE</th><th>Statistical Ruling</th></tr></thead>
            <tbody>
              ${D.survey_power.map((sp) => `<tr>
                <td><strong>${esc(sp.Scenario)}</strong></td><td class="num">${sp.Valid_Overall_n}</td>
                <td class="num">${sp.Per_Cell_n ?? "N/A"}</td>
                <td class="num">${sp.Worst_Case_Overall_MoE_95CI != null ? `±${fmtPct(sp.Worst_Case_Overall_MoE_95CI)}` : "N/A"}</td>
                <td class="num">${sp.Worst_Case_Per_Cell_MoE_95CI != null ? `±${fmtPct(sp.Worst_Case_Per_Cell_MoE_95CI)}` : "N/A"}</td>
                <td class="num">${sp.Approx_80pct_Power_MDE_vs_Cell != null ? `${(sp.Approx_80pct_Power_MDE_vs_Cell * 100).toFixed(1)} pp` : "N/A"}</td>
                <td>${esc(sp.Statistical_Note)}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Section 15: TAM / SAM / SOM Scenario Model — Body Clarifying Leave-on Lotion (Hypothetical)</span>
          ${statusPillHtml("Scenario Model — Assumptions Labelled")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Scenario</th><th class="num">TAM Input (2026)</th><th class="num">TAM (INR Cr @ ₹85/USD)</th><th class="num" title="Planning assumption, not published segment share">Product-Relevant % (Assumed)</th><th class="num" title="Planning assumption, not verified channel split">Online % (Assumed)</th><th class="num">Annual SAM</th><th class="num" title="Illustrative 3-5 yr capture assumption">SOM % (Assumed)</th><th class="num">Annual SOM</th><th>Evidence Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Conservative</strong></td><td class="num">USD 284M (MarkNtel Jul 2026 PR)</td><td class="num">₹2,414 cr</td><td class="num">10%</td><td class="num">20%</td><td class="num">₹48.3 cr</td><td class="num">1%</td><td class="num">₹0.48 cr</td><td>Publisher Lower + Assumed Filters</td></tr>
              <tr class="row-hilite"><td><strong>Base Illustration</strong></td><td class="num" title="Selected planning anchor, NOT mathematical midpoint">USD 450M (Planning Anchor)</td><td class="num">₹3,825 cr</td><td class="num">15%</td><td class="num">25%</td><td class="num">₹143.4 cr</td><td class="num">2%</td><td class="num">₹2.87 cr</td><td>Planning Anchor (Not Publisher Estimate)</td></tr>
              <tr><td><strong>Upside</strong></td><td class="num">USD 740M (MarkNtel Nov 2026 CG19194)</td><td class="num">₹6,290 cr</td><td class="num">20%</td><td class="num">30%</td><td class="num">₹377.4 cr</td><td class="num">3%</td><td class="num">₹11.32 cr</td><td>Publisher Higher + Assumed Filters</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-foot">Formulas: TAM (INR Cr) = USD M × 85 / 10; SAM = TAM × Product-Relevant % × Online %; SOM = SAM × SOM %. Note: USD 450M is a planning anchor, not a mathematical midpoint or publisher estimate.</div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Research Validation &amp; Pending Evidence</span>
          ${statusPillHtml("Transparent Evidence Governance")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Workstream / Item</th><th>Evidence Summary</th><th>Status Label</th><th>Next Action</th></tr></thead>
            <tbody>
              <tr><td><strong>Google Trends (India, 2021–2026)</strong></td><td>2 batches, 9 unique keywords, 261 weekly &amp; 36 geo rows/batch</td><td><span class="pill">Verified</span></td><td>Retain as directional search-interest only</td></tr>
              <tr><td><strong>1Lattice &amp; BEAUTY&amp;YOU BPC</strong></td><td>Full PDFs reviewed (USD 27B FY25; USD 16.8B FY22)</td><td><span class="pill">Public Evidence Available</span></td><td>Broad BPC context only</td></tr>
              <tr><td><strong>MarkNtel Jul vs Nov 2026</strong></td><td>USD 284M vs USD 0.74B (2026); no public reconciliation</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Keep separate; Pending Validation</td></tr>
              <tr><td><strong>Euromonitor 2024 Body Care</strong></td><td>INR 36,453.8M (+18%) RSP excerpt; product mapping incomplete</td><td><span class="pill">Partially Verified</span></td><td>Pending Validation of Passport table</td></tr>
              <tr><td><strong>EMR Valuation Basis</strong></td><td>USD 636.94M (2024) / USD 686.62M (2025); RSP/GST undisclosed</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Pending Validation</td></tr>
              <tr><td><strong>TAM / SAM / SOM Filters</strong></td><td>USD 450M anchor, 10–20% relevance, 20–30% online, 1–3% SOM</td><td><span class="pill">Assumption</span></td><td>Validate filters in Gate 3</td></tr>
              <tr><td><strong>Primary Survey (n&ge;385) &amp; 100 Reviews</strong></td><td>Questionnaire, data dictionary &amp; frameworks ready</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
              <tr><td><strong>Paid Ad Test (₹499 / ₹549 / ₹749 Duo)</strong></td><td>₹20,000 planned budget; ₹0 actual spend</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Live 2026-12-05 Competitor Audit (COMP001–COMP011) — 100 ml 2% SA Spray vs Leave-on Lotion</span>
          ${statusPillHtml("Verified in Supplied Source")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Key Finding</th><th>Competitor(s)</th><th>Observed Live Data (2026-12-05)</th><th>Evidence Label</th></tr></thead>
            <tbody>
              <tr class="row-hilite"><td><strong>The Love Co Discloses 2% SA</strong></td><td>COMP009 (100 ml)</td><td>₹449 live (₹4.49/ml; MRP ₹599); 2% SA + Niacinamide/Cica/Zinc PCA; no full INCI</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Fixderma SA% Undisclosed &amp; Price Drop</strong></td><td>COMP007 (100 ml), COMP008 (50 ml)</td><td>₹468 (₹4.68/ml) &amp; ₹298 (₹5.96/ml); SA% omitted on PDP; shared 361 D2C reviews</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Derma Co Leave-on Lotion OOS</strong></td><td>COMP010 (250 ml)</td><td>1% SA Serum-Lotion (₹359, ₹1.44/ml) Sold Out on official D2C</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Internal Benchmarks Separated</strong></td><td>COMP001, COMP002, COMP003</td><td>COMP001: Combined 2% SA+LHA (rinse-off); COMP002: HOCl 0% SA (₹1.80/ml); COMP003: ₹1.49/g (excl. from ml)</td><td>Verified in supplied source</td></tr>
            </tbody>
          </table>
        </div>
      </article>`;
  }

  // ============================================================================
  // PAGE 5: PRICING INTELLIGENCE (4 INTERACTIVE TIERS + WATERFALL + 3-ARM FIX)
  // ============================================================================
  function renderPricingTab(m) {
    const tierKeys = ["Solo ₹499", "Solo ₹549", "Solo ₹599", "Duo PRC003 ₹749"];
    return `
      <section class="bento-grid-4">
        ${tierKeys.map((k) => {
          const u = calcUE(state.scenario, k, state.cacMult);
          const meta = SKU_META[k];
          const isSel = k === state.sku;
          const dark = meta.featured;
          return `
            <article class="${dark ? "bento-card-dark" : "bento-card"}" style="cursor:pointer; ${isSel && !dark ? "border-color:#0c0a09; box-shadow:0 0 0 1px #0c0a09;" : ""}" data-pick-sku="${esc(k)}">
              <div class="card-head">
                <span class="${dark ? "dark-pill" : "soft-pill"}">${isSel ? "Active Selection" : (dark ? "Recommended Anchor" : "Click to Select")}</span>
                <span class="card-meta" style="${dark ? "color:var(--on-dark-soft);" : ""}">${u.cm1Pct.toFixed(1)}% CM1</span>
              </div>
              <div>
                <div class="${dark ? "dark-hero-stat" : "display-metric-lg"}" style="font-size:36px;">₹${k.includes("Duo") ? 749 : meta.mrp}</div>
                <div style="font-size:12.5px; margin-top:4px; color:${dark ? "var(--on-dark-soft)" : "var(--muted)"};">${esc(k)}</div>
              </div>
              <div style="font-size:12px; display:flex; flex-direction:column; gap:5px; padding-top:10px; border-top:1px solid ${dark ? "rgba(255,255,255,0.12)" : "var(--hairline)"};">
                <div style="display:flex; justify-content:space-between;"><span>Net Ex-GST</span><strong class="tnum">${fmtINR(u.netRev, 2)}</strong></div>
                <div style="display:flex; justify-content:space-between;"><span>CM1 Pre-CAC</span><strong class="tnum">${fmtINR(u.cm1, 2)}</strong></div>
                <div style="display:flex; justify-content:space-between;"><span>1st-Ord CM2</span><strong class="tnum">${fmtINR(u.cm2, 2)}</strong></div>
                <div style="display:flex; justify-content:space-between;"><span>12M LTV:CAC</span><strong class="tnum">${u.ltvCac.toFixed(2)}x</strong></div>
              </div>
            </article>`;
        }).join("")}
      </section>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Ex-GST Unit Economics Waterfall (${esc(state.sku)} · ${esc(state.scenario)} @ ${state.cacMult.toFixed(2)}x CAC)</span>
          ${statusPillHtml("18% GST & ₹99 Escrow Strictly Excluded")}
        </div>
        <div class="svg-wrap">${renderWaterfallSVG(m.unit)}</div>
        <div class="card-foot-note">${esc(SKU_META[state.sku].desc)}</div>
      </article>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Corrected 3-Arm Smoke-Test Sensitivity (Restores Omitted Cell B ₹549)</span>
          ${statusPillHtml("Cell B Fixed · ₹0 Spent (Deferred)")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Unit Economics &amp; Smoke-Test Line Item</th><th class="num">Cell A (₹499)</th><th class="num">Cell B (₹549 FIXED)</th><th class="num">Solo ₹599</th><th class="num">Cell C (₹749 Duo)</th><th>Governance Interpretation</th></tr></thead>
            <tbody>
              ${(D.smoke_test_3arm || []).map((r) => {
                const nm = String(r["Unit Economics & Smoke-Test Line Item"] || "");
                const isPct = nm.includes("Rate (%)") || nm.includes("Margin (%"), isRatio = nm.includes("LTV:CAC Ratio"), isTxt = nm.includes("Role");
                const fmtC = (v) => v == null ? "N/A" : (isTxt ? esc(v) : (isPct ? fmtPct(v, 1) : (isRatio ? `${Number(v).toFixed(2)}x` : (nm.includes("Budget Split") ? fmtINR(v, 0) : fmtINR(v, 2)))));
                return `<tr class="${nm.includes("CM1 (Pre") || nm.includes("CM2") || nm.includes("LTV:CAC Ratio") ? "row-hilite" : ""}">
                  <td><strong>${esc(nm)}</strong></td><td class="num">${fmtC(r["Cell A (₹499)"])}</td>
                  <td class="num"><strong>${fmtC(r["Cell B (₹549 FIXED)"])}</strong></td><td class="num">${fmtC(r["Solo ₹599"])}</td>
                  <td class="num">${fmtC(r["Cell C (₹749 Duo)"])}</td><td>${esc(r["Governance & Financial Interpretation"])}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Section 15: TAM / SAM / SOM Scenario Model — Body Clarifying Leave-on Lotion (Hypothetical)</span>
          ${statusPillHtml("Scenario Model — Assumptions Labelled")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Scenario</th><th class="num">TAM Input (2026)</th><th class="num">TAM (INR Cr @ ₹85/USD)</th><th class="num" title="Planning assumption, not published segment share">Product-Relevant % (Assumed)</th><th class="num" title="Planning assumption, not verified channel split">Online % (Assumed)</th><th class="num">Annual SAM</th><th class="num" title="Illustrative 3-5 yr capture assumption">SOM % (Assumed)</th><th class="num">Annual SOM</th><th>Evidence Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Conservative</strong></td><td class="num">USD 284M (MarkNtel Jul 2026 PR)</td><td class="num">₹2,414 cr</td><td class="num">10%</td><td class="num">20%</td><td class="num">₹48.3 cr</td><td class="num">1%</td><td class="num">₹0.48 cr</td><td>Publisher Lower + Assumed Filters</td></tr>
              <tr class="row-hilite"><td><strong>Base Illustration</strong></td><td class="num" title="Selected planning anchor, NOT mathematical midpoint">USD 450M (Planning Anchor)</td><td class="num">₹3,825 cr</td><td class="num">15%</td><td class="num">25%</td><td class="num">₹143.4 cr</td><td class="num">2%</td><td class="num">₹2.87 cr</td><td>Planning Anchor (Not Publisher Estimate)</td></tr>
              <tr><td><strong>Upside</strong></td><td class="num">USD 740M (MarkNtel Nov 2026 CG19194)</td><td class="num">₹6,290 cr</td><td class="num">20%</td><td class="num">30%</td><td class="num">₹377.4 cr</td><td class="num">3%</td><td class="num">₹11.32 cr</td><td>Publisher Higher + Assumed Filters</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-foot">Formulas: TAM (INR Cr) = USD M × 85 / 10; SAM = TAM × Product-Relevant % × Online %; SOM = SAM × SOM %. Note: USD 450M is a planning anchor, not a mathematical midpoint or publisher estimate.</div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Research Validation &amp; Pending Evidence</span>
          ${statusPillHtml("Transparent Evidence Governance")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Workstream / Item</th><th>Evidence Summary</th><th>Status Label</th><th>Next Action</th></tr></thead>
            <tbody>
              <tr><td><strong>Google Trends (India, 2021–2026)</strong></td><td>2 batches, 9 unique keywords, 261 weekly &amp; 36 geo rows/batch</td><td><span class="pill">Verified</span></td><td>Retain as directional search-interest only</td></tr>
              <tr><td><strong>1Lattice &amp; BEAUTY&amp;YOU BPC</strong></td><td>Full PDFs reviewed (USD 27B FY25; USD 16.8B FY22)</td><td><span class="pill">Public Evidence Available</span></td><td>Broad BPC context only</td></tr>
              <tr><td><strong>MarkNtel Jul vs Nov 2026</strong></td><td>USD 284M vs USD 0.74B (2026); no public reconciliation</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Keep separate; Pending Validation</td></tr>
              <tr><td><strong>Euromonitor 2024 Body Care</strong></td><td>INR 36,453.8M (+18%) RSP excerpt; product mapping incomplete</td><td><span class="pill">Partially Verified</span></td><td>Pending Validation of Passport table</td></tr>
              <tr><td><strong>EMR Valuation Basis</strong></td><td>USD 636.94M (2024) / USD 686.62M (2025); RSP/GST undisclosed</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Pending Validation</td></tr>
              <tr><td><strong>TAM / SAM / SOM Filters</strong></td><td>USD 450M anchor, 10–20% relevance, 20–30% online, 1–3% SOM</td><td><span class="pill">Assumption</span></td><td>Validate filters in Gate 3</td></tr>
              <tr><td><strong>Primary Survey (n&ge;385) &amp; 100 Reviews</strong></td><td>Questionnaire, data dictionary &amp; frameworks ready</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
              <tr><td><strong>Paid Ad Test (₹499 / ₹549 / ₹749 Duo)</strong></td><td>₹20,000 planned budget; ₹0 actual spend</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Live 2026-12-05 Competitor Audit (COMP001–COMP011) — 100 ml 2% SA Spray vs Leave-on Lotion</span>
          ${statusPillHtml("Verified in Supplied Source")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Key Finding</th><th>Competitor(s)</th><th>Observed Live Data (2026-12-05)</th><th>Evidence Label</th></tr></thead>
            <tbody>
              <tr class="row-hilite"><td><strong>The Love Co Discloses 2% SA</strong></td><td>COMP009 (100 ml)</td><td>₹449 live (₹4.49/ml; MRP ₹599); 2% SA + Niacinamide/Cica/Zinc PCA; no full INCI</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Fixderma SA% Undisclosed &amp; Price Drop</strong></td><td>COMP007 (100 ml), COMP008 (50 ml)</td><td>₹468 (₹4.68/ml) &amp; ₹298 (₹5.96/ml); SA% omitted on PDP; shared 361 D2C reviews</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Derma Co Leave-on Lotion OOS</strong></td><td>COMP010 (250 ml)</td><td>1% SA Serum-Lotion (₹359, ₹1.44/ml) Sold Out on official D2C</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Internal Benchmarks Separated</strong></td><td>COMP001, COMP002, COMP003</td><td>COMP001: Combined 2% SA+LHA (rinse-off); COMP002: HOCl 0% SA (₹1.80/ml); COMP003: ₹1.49/g (excl. from ml)</td><td>Verified in supplied source</td></tr>
            </tbody>
          </table>
        </div>
      </article>`;
  }

  // ============================================================================
  // PAGE 6: FINANCIAL PERFORMANCE (CASH J-CURVE + SCENARIOS + BOM/3PL CARDS)
  // ============================================================================
  function renderFinancialTab(m) {
    return `
      ${renderDiffBanner(m)}
      <section class="bento-grid-2">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Cumulative Operating EBITDA / Cash Trajectory (${esc(state.sku)} · M1–M${m.horizon})</span>
            ${statusPillHtml(m.paybackMonth ? `Payback in ${m.paybackMonth}` : `Ending ${fmtCompact(m.endCash)}`)}
          </div>
          <div class="svg-wrap">${renderCashflowSVG(m.series)}</div>
        </article>

        <article class="bento-card-dark">
          <div class="card-head"><span class="dark-pill">Scenario Matrix Summary</span>${statusPillHtml("Unverified COGS ₹90")}</div>
          <div>
            <div class="dark-hero-stat">${fmtCompact(m.totals.netRevenue)}<span class="dark-hero-unit">Y1 net ex-GST</span></div>
            <p style="font-size:12.5px; color:var(--on-dark-soft); margin-top:6px;">Active Selection (${esc(state.scenario)} · ${esc(state.sku)} · ${state.cacMult.toFixed(2)}x CAC). Compare against full Excel Y1 summary matrix below.</p>
          </div>
          <div class="dark-meta-list">
            <div class="dark-meta-row"><span>Base Hybrid 70/30 (₹549 + ₹749 Duo)</span><strong>₹132.52L Rev | +₹5.35L EBITDA</strong></div>
            <div class="dark-meta-row"><span>Base Solo ₹599 (Ceiling)</span><strong>₹125.21L Rev | +₹3.66L EBITDA</strong></div>
            <div class="dark-meta-row"><span>Base Solo ₹549 (Minimum Floor)</span><strong>₹114.76L Rev | -₹6.65L EBITDA</strong></div>
            <div class="dark-meta-row"><span>Base Solo ₹499 (Reject Paid)</span><strong>₹104.31L Rev | -₹16.96L EBITDA</strong></div>
          </div>
        </article>
      </section>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Full 12-Month Excel Pro-Forma Summary &amp; Tornado Drivers</span>
          ${statusPillHtml("0 Excel Errors · Unverified Quotes")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Scenario Case</th><th class="num">Y1 Orders</th><th class="num">Y1 Net Ex-GST Rev</th><th class="num">GST Excl.</th><th class="num">Y1 CM1</th><th class="num">Mktg % Rev</th><th class="num">Fixed Opex</th><th class="num">Y1 EBITDA</th><th class="num">EBITDA %</th></tr></thead>
            <tbody>
              ${(D.y1_summary || []).map((r) => `<tr class="${String(r["Case Description"]).includes("Base Hybrid") || String(r["Case Description"]).includes("Base Solo ₹599") ? "row-hilite" : ""}">
                <td><strong>${esc(r["Case Description"])}</strong></td>
                <td class="num">${fmtNum(r["Y1 Total Orders"], 0)}</td><td class="num">${fmtINR(r["Y1 Net Ex-GST Revenue (₹)"])}</td>
                <td class="num">${fmtINR(r["Y1 GST Remitted (₹)"])}</td><td class="num">${fmtINR(r["Y1 CM1 Pre-CAC (₹)"])}</td>
                <td class="num">${fmtPct(r["Mktg % Rev"])}</td><td class="num">${fmtINR(r["Y1 Fixed Opex (₹)"])}</td>
                <td class="num" style="color:${r["Y1 Operating EBITDA (₹)"] >= 0 ? "var(--semantic-success)" : "var(--semantic-error)"}; font-weight:600;">${fmtINR(r["Y1 Operating EBITDA (₹)"])}</td>
                <td class="num">${fmtPct(r["EBITDA Margin %"])}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <section class="bento-grid-2-eq">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">BOM Quotation Sheet (Assumed ₹90 Landed COGS — 0/3 Quotes)</span>
            ${statusPillHtml("Awaiting Supplier Evidence")}
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>ID</th><th>Cost Component</th><th class="num">Target (₹)</th><th>Status</th></tr></thead>
              <tbody>
                ${(D.bom_sheet || []).filter((b) => ["BOM01", "BOM02", "BOM04", "BOM06", "BOM08", "BOM12", "BOM15", "TOTAL"].includes(b.Item_ID)).map((b) => `<tr class="${b.Item_ID === "TOTAL" ? "row-hilite" : ""}">
                  <td><strong>${esc(b.Item_ID)}</strong></td>
                  <td><div class="row-title">${esc(b["Cost Component"])}</div><div class="row-sub">${esc(b["Procurement & Technical Spec Note"])}</div></td>
                  <td class="num">${b.Item_ID === "BOM12" ? fmtNum(b["Unverified Scenario Target (₹)"], 0) : fmtINR(b["Unverified Scenario Target (₹)"], 2)}</td>
                  <td>${statusPillHtml(b["Validation Status"])}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">3PL Logistics &amp; Marketplace Rate Card (Unverified)</span>
            ${statusPillHtml("Awaiting 3PL Quotes")}
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>ID</th><th>Logistics Component</th><th class="num">Base Assump.</th><th>Status</th></tr></thead>
              <tbody>
                ${(D.tpl_sheet || []).map((l) => `<tr>
                  <td><strong>${esc(l.Cost_ID)}</strong></td>
                  <td><div class="row-title">${esc(l["Supply Chain / Channel Component"])}</div><div class="row-sub">${esc(l["Commercial & Financial Impact Note"])}</div></td>
                  <td class="num">${l["Phase 5 Base Assumption"] == null ? "N/A" : (["LOG06", "LOG07"].includes(l.Cost_ID) ? fmtPct(l["Phase 5 Base Assumption"], 1) : fmtINR(l["Phase 5 Base Assumption"], 2))}</td>
                  <td>${statusPillHtml(l["Verification Status"])}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </article>
      </section>`;
  }

  // ============================================================================
  // PAGE 7: MARKETING, 3-ARM SMOKE TEST, SEPARATED CRM & EVIDENCE CLOSURE
  // ============================================================================
  function renderMarketingTab(m) {
    const bp = D.budget_plans[state.budgetPlan], bpRows = bp.slice(0, 5), bpTot = bp[5];
    let chFiltered = D.channel_benchmarks.slice();
    if (state.channelFilter === "Cold") chFiltered = chFiltered.filter((c) => String(c["Cold_New_Acq?"]).startsWith("Yes"));
    else if (state.channelFilter === "Owned") chFiltered = chFiltered.filter((c) => String(c["Cold_New_Acq?"]).startsWith("No"));

    return `
      <section class="bento-grid-2">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Pro-Forma Paid New vs. Zero-CAC Repeat Order Trajectory</span>
            <span class="soft-pill">${fmtNum(m.totals.units)} Total Delivered Orders</span>
          </div>
          <div class="svg-wrap">${renderOrderMixSVG(m.series)}</div>
          <div class="inline-legend">
            <span><i class="legend-dot" style="background:#292524;"></i>New Customer Orders</span>
            <span><i class="legend-dot" style="background:#a7e5d3;"></i>Repeat Orders (9,843 Review Base Cross-Sell)</span>
          </div>
        </article>

        <article class="bento-card-dark">
          <div class="card-head"><span class="dark-pill">Deferred 3-Arm Smoke Test</span>${statusPillHtml("₹0 / ₹20,000 Spent")}</div>
          <div>
            <div class="dark-hero-stat">₹0<span class="dark-hero-unit">/ ₹20,000 live spend</span></div>
            <p style="font-size:12.5px; color:var(--on-dark-soft); margin-top:8px; line-height:1.5;">Cell B (₹549) has been RESTORED into the equal 3-arm protocol. Execution deferred to Future Validation Roadmap Gate 3; ₹99 escrow strictly excluded from ROAS.</p>
          </div>
          <div class="dark-meta-list">
            <div class="dark-meta-row"><span>Arm A (Solo ₹499 Test Split)</span><strong>₹6,666 (₹4k Search + ₹2.67k Meta)</strong></div>
            <div class="dark-meta-row"><span>Arm B (Solo ₹549 RESTORED)</span><strong>₹6,667 (Model Fixed: 1.36x LTV:CAC)</strong></div>
            <div class="dark-meta-row"><span>Arm C (PRC003 ₹749 Duo Hero)</span><strong>₹6,667 (2.39x LTV:CAC Cold Wedge)</strong></div>
          </div>
        </article>
      </section>

      <section class="bento-grid-2-eq">
        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">Channel Delivered CAC vs. Financial Caps</span>
            <select id="mkg-ch" class="pill-select-inline">
              <option value="All" ${state.channelFilter === "All" ? "selected" : ""}>All 5 Channels</option>
              <option value="Cold" ${state.channelFilter === "Cold" ? "selected" : ""}>Cold Only</option>
              <option value="Owned" ${state.channelFilter === "Owned" ? "selected" : ""}>Owned / CRM Only</option>
            </select>
          </div>
          <div class="svg-wrap">
            ${renderHorizBarsSVG({
              labelW: 195, maxVal: 780,
              rows: chFiltered.map((c) => ({
                label: c["Channel Name"], val: c["Avg / Eff Delivered CAC (₹)"],
                color: String(c["Cold_New_Acq?"]).startsWith("No") ? "#166534" : (c["Avg / Eff Delivered CAC (₹)"] > 624 ? "#dc2626" : "#292524"),
                tip: `<strong>${esc(c["Channel Name"])}</strong><br/>Top-Q: ${fmtINR(c["TopQ Delivered CAC (₹)"], 0)} | Med: ${fmtINR(c["Med Delivered CAC (₹)"], 0)}<br/>Avg/BMK002: ${fmtINR(c["Avg / Eff Delivered CAC (₹)"], 0)}`
              })),
              fmt: (v) => fmtINR(v, 0)
            })}
          </div>
          <div class="card-foot-note">Solo ₹549 3:1 cap = ₹118 (12M 1:1 = ₹354) vs Duo ₹749 12M 1:1 cap = ₹624. Only Owned SEO (₹94) &amp; CRM (₹132) clear Solo caps.</div>
        </article>

        <article class="bento-card">
          <div class="card-head">
            <span class="card-title">90-Day ₹10.0L Budget Scenario (${esc(state.budgetPlan.replace(/_/g, " "))})</span>
            <select id="mkg-plan" class="pill-select-inline">
              <option value="Plan_C_Recommended" ${state.budgetPlan === "Plan_C_Recommended" ? "selected" : ""}>Plan C: Duo Hero + CRM (Rec)</option>
              <option value="Plan_B_Balanced" ${state.budgetPlan === "Plan_B_Balanced" ? "selected" : ""}>Plan B: Balanced 70/30</option>
              <option value="Plan_A_ColdHeavy" ${state.budgetPlan === "Plan_A_ColdHeavy" ? "selected" : ""}>Plan A: Cold Stress</option>
            </select>
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>Channel</th><th class="num">Budget</th><th class="num">Share</th><th class="num">CAC</th><th class="num">Orders</th><th class="num">CM2</th><th class="num">ROAS</th></tr></thead>
              <tbody>
                ${bpRows.map((r) => `<tr>
                  <td><strong>${esc(r.Channel)}</strong></td><td class="num">${fmtINR(r["Allocated Budget (₹)"])}</td>
                  <td class="num">${fmtPct(r["Budget Share %"])}</td><td class="num">${fmtINR(r["Assumed Delivered CAC (₹)"], 0)}</td>
                  <td class="num">${fmtNum(r["Projected Orders"], 0)}</td>
                  <td class="num" style="color:${r["Post-Spend CM2 (₹)"] >= 0 ? "var(--semantic-success)" : "var(--semantic-error)"}">${fmtINR(r["Post-Spend CM2 (₹)"])}</td>
                  <td class="num">${Number(r["Channel ROAS (×)"]).toFixed(2)}x</td>
                </tr>`).join("")}
                <tr class="row-hilite">
                  <td><strong>${esc(bpTot.Channel)}</strong></td><td class="num">${fmtINR(bpTot["Allocated Budget (₹)"])}</td>
                  <td class="num">${fmtPct(bpTot["Budget Share %"])}</td><td class="num">${fmtINR(bpTot["Assumed Delivered CAC (₹)"], 1)}</td>
                  <td class="num">${fmtNum(bpTot["Projected Orders"], 0)}</td>
                  <td class="num" style="color:${bpTot["Post-Spend CM2 (₹)"] >= 0 ? "var(--semantic-success)" : "var(--semantic-error)"}">${fmtINR(bpTot["Post-Spend CM2 (₹)"])}</td>
                  <td class="num">${Number(bpTot["Channel ROAS (×)"]).toFixed(2)}x</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Separated Retention Channels (Email ESP vs. WhatsApp Business vs. SMS)</span>
          ${statusPillHtml("Schema Separated · Live Cohort Pending")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Retention Channel</th><th>Lifecycle Flow Scope</th><th>Benchmark KPIs</th><th>Unit Cost</th><th>Governance Status</th></tr></thead>
            <tbody>
              ${(D.retention_channels_separated || []).map((c) => `<tr>
                <td><strong>${esc(c.Channel)}</strong></td><td>${esc(c.Metric_Scope)}</td>
                <td>${esc(c.Benchmark_KPIs)}</td><td>${esc(c.Unit_Cost)}</td><td>${statusPillHtml(c.Governance_Status)}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <article class="bento-card">
        <div class="card-head">
          <span class="card-title">Master Phase 8 Evidence Closure Register (14 Atomic Issues · True Resolution 7.1% = 1/14)</span>
          ${statusPillHtml("0 Empty Templates Counted Closed")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>ID</th><th>Issue Description</th><th>Current Status</th><th>Workflow Stage</th><th>Priority</th><th>Verification &amp; Evidence Files</th></tr></thead>
            <tbody>
              ${(D.evidence_register || []).map((e) => `<tr class="${e.Current_Status === "Resolved" ? "row-hilite" : ""}">
                <td><strong>${esc(e.Issue_ID)}</strong></td><td>${esc(e.Issue_Description)}</td>
                <td>${statusPillHtml(e.Current_Status)}</td><td>${statusPillHtml(e.Workflow_Stage)}</td>
                <td>${esc(e.Priority)}</td>
                <td>${esc(e.Verification_Status)}<div class="row-sub">${esc(e.Evidence_File)}</div></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Section 15: TAM / SAM / SOM Scenario Model — Body Clarifying Leave-on Lotion (Hypothetical)</span>
          ${statusPillHtml("Scenario Model — Assumptions Labelled")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Scenario</th><th class="num">TAM Input (2026)</th><th class="num">TAM (INR Cr @ ₹85/USD)</th><th class="num" title="Planning assumption, not published segment share">Product-Relevant % (Assumed)</th><th class="num" title="Planning assumption, not verified channel split">Online % (Assumed)</th><th class="num">Annual SAM</th><th class="num" title="Illustrative 3-5 yr capture assumption">SOM % (Assumed)</th><th class="num">Annual SOM</th><th>Evidence Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Conservative</strong></td><td class="num">USD 284M (MarkNtel Jul 2026 PR)</td><td class="num">₹2,414 cr</td><td class="num">10%</td><td class="num">20%</td><td class="num">₹48.3 cr</td><td class="num">1%</td><td class="num">₹0.48 cr</td><td>Publisher Lower + Assumed Filters</td></tr>
              <tr class="row-hilite"><td><strong>Base Illustration</strong></td><td class="num" title="Selected planning anchor, NOT mathematical midpoint">USD 450M (Planning Anchor)</td><td class="num">₹3,825 cr</td><td class="num">15%</td><td class="num">25%</td><td class="num">₹143.4 cr</td><td class="num">2%</td><td class="num">₹2.87 cr</td><td>Planning Anchor (Not Publisher Estimate)</td></tr>
              <tr><td><strong>Upside</strong></td><td class="num">USD 740M (MarkNtel Nov 2026 CG19194)</td><td class="num">₹6,290 cr</td><td class="num">20%</td><td class="num">30%</td><td class="num">₹377.4 cr</td><td class="num">3%</td><td class="num">₹11.32 cr</td><td>Publisher Higher + Assumed Filters</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-foot">Formulas: TAM (INR Cr) = USD M × 85 / 10; SAM = TAM × Product-Relevant % × Online %; SOM = SAM × SOM %. Note: USD 450M is a planning anchor, not a mathematical midpoint or publisher estimate.</div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Research Validation &amp; Pending Evidence</span>
          ${statusPillHtml("Transparent Evidence Governance")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Workstream / Item</th><th>Evidence Summary</th><th>Status Label</th><th>Next Action</th></tr></thead>
            <tbody>
              <tr><td><strong>Google Trends (India, 2021–2026)</strong></td><td>2 batches, 9 unique keywords, 261 weekly &amp; 36 geo rows/batch</td><td><span class="pill">Verified</span></td><td>Retain as directional search-interest only</td></tr>
              <tr><td><strong>1Lattice &amp; BEAUTY&amp;YOU BPC</strong></td><td>Full PDFs reviewed (USD 27B FY25; USD 16.8B FY22)</td><td><span class="pill">Public Evidence Available</span></td><td>Broad BPC context only</td></tr>
              <tr><td><strong>MarkNtel Jul vs Nov 2026</strong></td><td>USD 284M vs USD 0.74B (2026); no public reconciliation</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Keep separate; Pending Validation</td></tr>
              <tr><td><strong>Euromonitor 2024 Body Care</strong></td><td>INR 36,453.8M (+18%) RSP excerpt; product mapping incomplete</td><td><span class="pill">Partially Verified</span></td><td>Pending Validation of Passport table</td></tr>
              <tr><td><strong>EMR Valuation Basis</strong></td><td>USD 636.94M (2024) / USD 686.62M (2025); RSP/GST undisclosed</td><td><span class="pill">Not Publicly Disclosed</span></td><td>Pending Validation</td></tr>
              <tr><td><strong>TAM / SAM / SOM Filters</strong></td><td>USD 450M anchor, 10–20% relevance, 20–30% online, 1–3% SOM</td><td><span class="pill">Assumption</span></td><td>Validate filters in Gate 3</td></tr>
              <tr><td><strong>Primary Survey (n&ge;385) &amp; 100 Reviews</strong></td><td>Questionnaire, data dictionary &amp; frameworks ready</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
              <tr><td><strong>Paid Ad Test (₹499 / ₹549 / ₹749 Duo)</strong></td><td>₹20,000 planned budget; ₹0 actual spend</td><td><span class="pill">Deferred</span></td><td>Execute after user approval</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card span-12">
        <div class="card-head">
          <span class="card-title">Live 2026-12-05 Competitor Audit (COMP001–COMP011) — 100 ml 2% SA Spray vs Leave-on Lotion</span>
          ${statusPillHtml("Verified in Supplied Source")}
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Key Finding</th><th>Competitor(s)</th><th>Observed Live Data (2026-12-05)</th><th>Evidence Label</th></tr></thead>
            <tbody>
              <tr class="row-hilite"><td><strong>The Love Co Discloses 2% SA</strong></td><td>COMP009 (100 ml)</td><td>₹449 live (₹4.49/ml; MRP ₹599); 2% SA + Niacinamide/Cica/Zinc PCA; no full INCI</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Fixderma SA% Undisclosed &amp; Price Drop</strong></td><td>COMP007 (100 ml), COMP008 (50 ml)</td><td>₹468 (₹4.68/ml) &amp; ₹298 (₹5.96/ml); SA% omitted on PDP; shared 361 D2C reviews</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Derma Co Leave-on Lotion OOS</strong></td><td>COMP010 (250 ml)</td><td>1% SA Serum-Lotion (₹359, ₹1.44/ml) Sold Out on official D2C</td><td>Verified in supplied source</td></tr>
              <tr><td><strong>Internal Benchmarks Separated</strong></td><td>COMP001, COMP002, COMP003</td><td>COMP001: Combined 2% SA+LHA (rinse-off); COMP002: HOCl 0% SA (₹1.80/ml); COMP003: ₹1.49/g (excl. from ml)</td><td>Verified in supplied source</td></tr>
            </tbody>
          </table>
        </div>
      </article>`;
  }

  // ============================================================================
  // RENDER & BINDINGS ENGINE
  // ============================================================================
  function syncControlsUI(m) {
    const horizonLabels = { 12: "12M Full Year", 6: "6M H1 Launch", 3: "3M Q1 Sprint" };
    document.getElementById("lbl-scenario").textContent = state.scenario;
    document.getElementById("lbl-sku").textContent = state.sku;
    document.getElementById("lbl-horizon").textContent = horizonLabels[state.horizon] || `${state.horizon}M`;

    document.querySelectorAll(".pill-option[data-dd]").forEach((opt) => {
      const dd = opt.getAttribute("data-dd"), val = opt.getAttribute("data-val");
      const sel = (dd === "scenario" && val === state.scenario) || (dd === "sku" && val === state.sku) || (dd === "horizon" && parseInt(val, 10) === state.horizon);
      opt.setAttribute("aria-selected", sel ? "true" : "false");
    });

    document.getElementById("cac-slider").value = state.cacMult.toFixed(2);
    document.getElementById("cac-pill-text").textContent = `CAC ${state.cacMult.toFixed(2)}x`;
    document.getElementById("cac-pop-val").textContent = `${state.cacMult.toFixed(2)}x (${fmtINR(m.unit.effCac, 0)})`;

    const diffPill = document.getElementById("btn-diff-pill");
    if (diffPill) {
      diffPill.classList.toggle("active-pill", state.diffMode);
      diffPill.setAttribute("aria-pressed", state.diffMode ? "true" : "false");
    }
    document.getElementById("hero-section-title").textContent = TAB_TITLES[state.activeTab] || "Decision Intelligence";
  }

  function renderHeroKPIs(m) {
    const container = document.getElementById("hero-kpis");
    if (!container) return;
    const revDiff = m.totals.netRevenue - m.baseline.totals.netRevenue;
    const revPill = state.diffMode ? `${revDiff >= 0 ? "+" : ""}${fmtCompact(revDiff)}` : `${m.blendedRoas.toFixed(2)}x ROAS`;
    container.innerHTML = `
      <div class="hero-kpi">
        <div class="hero-kpi-top">
          <span class="hero-kpi-num">${fmtCompact(m.totals.netRevenue)}</span>
          <span class="hero-kpi-pill ${state.diffMode ? (revDiff >= 0 ? "pos" : "neg") : ""}">${revPill}</span>
        </div>
        <span class="hero-kpi-label">Net Ex-GST Revenue (${esc(m.skuKey)})</span>
      </div>
      <div class="hero-kpi">
        <div class="hero-kpi-top">
          <span class="hero-kpi-num">${fmtCompact(m.totals.cm1Total)}</span>
          <span class="hero-kpi-pill ${m.totals.operatingProfit >= 0 ? "pos" : "neg"}">${fmtCompact(m.totals.operatingProfit)} EBITDA</span>
        </div>
        <span class="hero-kpi-label">CM1 Pre-CAC (${m.blendedCm1Pct.toFixed(1)}%)</span>
      </div>
      <div class="hero-kpi">
        <div class="hero-kpi-top">
          <span class="hero-kpi-num">${m.gov.resolvedCount}/${m.gov.totalCount}</span>
          <span class="hero-kpi-pill warn">${m.gov.closurePct.toFixed(1)}% Closed</span>
        </div>
        <span class="hero-kpi-label">Evidence Closure (${m.gov.partialCount} Partial · 3 Deferred)</span>
      </div>`;
  }

  function exportCSV(m) {
    const head = ["Month", "Stage", "Total_Orders", "New_Orders", "Repeat_Orders", "Net_Rev_exGST_INR", "CM1_PreCAC_INR", "Mktg_CRM_Spend_INR", "Operating_EBITDA_INR", "Cum_Cashflow_INR"];
    const rows = m.series.map((r) => [r.label, r.badge, r.units, r.newUnits, r.repeatUnits, r.netRevenue.toFixed(2), r.cm1Total.toFixed(2), r.paidSpend.toFixed(2), r.operatingProfit.toFixed(2), r.cumCash.toFixed(2)]);
    const blob = new Blob([[head.join(","), ...rows.map((r) => r.join(","))].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `Minimalist_Spray_${state.scenario}_${state.horizon}M_PnL.csv`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }

  function renderApp() {
    const root = document.getElementById("app-root");
    if (!root) return;
    try {
      const m = getActiveModel();
      syncControlsUI(m);
      renderHeroKPIs(m);
  function renderOpsTab(m) {
    return `
      <section class="grid cols-4">
        <article class="card"><div class="card-head"><span class="card-title">Landed BOM (Ex-GST)</span>${statusPillHtml("Assumption")}</div><div class="kpi-val">₹109.00</div><div class="kpi-sub">Base (Low ₹66 / High ₹172) vs ₹90 GTM</div></article>
        <article class="card"><div class="card-head"><span class="card-title">Testing Placeholder</span>${statusPillHtml("Quotation required")}</div><div class="kpi-val">₹2,50,000</div><div class="kpi-sub">₹25/unit @ 10k | ₹9.12/unit @ 27,407</div></article>
        <article class="card"><div class="card-head"><span class="card-title">Blended Logistics</span>${statusPillHtml("Verified")}</div><div class="kpi-val">₹104.87</div><div class="kpi-sub">Prepaid ₹84.88 | COD ₹141.17 | Stress ₹111.55</div></article>
        <article class="card"><div class="card-head"><span class="card-title">1st-Order CM2 (Base BOM)</span>${statusPillHtml("Scenario Model")}</div><div class="kpi-val">₹15.79 / ₹53.93</div><div class="kpi-sub">Solo ₹549 vs ₹599 | Duo ₹749: ₹158.81</div></article>
      </section>
      <section class="grid cols-12" style="margin-top:16px">
        <article class="card span-12">
          <div class="card-head"><span class="card-title">Stage-Gate 1 Format Decision (Unresolved)</span>${statusPillHtml("Pending validation")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Option</th><th>Format &amp; Packaging</th><th>Differentiation &amp; Cost</th><th>Technical Risks</th></tr></thead>
            <tbody>
              <tr class="row-hilite"><td><strong>Option A (GTM Baseline)</strong></td><td>100 ml 360° inverted leave-on spray</td><td>Solo back-acne self-application; 360° actuator ~₹24/unit (₹14–₹38)</td><td>SA recrystallisation, low-pH spring corrosion, transit leakage</td></tr>
              <tr><td><strong>Option B (Market Dossier)</strong></td><td>100 ml / 200 ml leave-on serum-lotion</td><td>Standard pump/flip-top (~₹4–₹9/unit); ≤₹90 BOM more achievable</td><td>Removes solo back-reach spray USP</td></tr>
            </tbody>
          </table></div>
        </article>
        <article class="card span-12">
          <div class="card-head"><span class="card-title">Shortlisted Indian CMOs (Capabilities Verified; Pricing Quotation Required)</span>${statusPillHtml("Partially verified")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Manufacturer</th><th>Location</th><th>Capabilities &amp; Turnkey</th><th>Certifications</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Bo International</strong></td><td>Gurugram &amp; Jhajjar, HR</td><td>2,500+ formulas; lotions, serums, sprays; Turnkey + R&amp;D</td><td>ISO 22716, GMP, FDA-compliant</td><td>Quotation required</td></tr>
              <tr><td><strong>HCP Wellness</strong></td><td>Ahmedabad, GJ</td><td>OEM/ODM skincare, body lotions, compatibility testing</td><td>ISO 22716:2007, ISO 9001:2015, WHO-GMP, USFDA</td><td>Quotation required</td></tr>
              <tr><td><strong>Black Pearl Cosmetic</strong></td><td>Panchkula / Baddi</td><td>1,000+ bases + custom SA &amp; Niacinamide serums; Turnkey</td><td>GMP &amp; ISO certified</td><td>Quotation required</td></tr>
              <tr><td><strong>Clarion Cosmetics</strong></td><td>Chennai, TN</td><td>Large-scale turnkey bath &amp; body, R&amp;D, filling &amp; kit packing</td><td>Enterprise FMCG/D2C compliance</td><td>Quotation required</td></tr>
            </tbody>
          </table></div>
        </article>
        <article class="card span-6">
          <div class="card-head"><span class="card-title">13-Component BOM (Ex-18% GST, ITC Creditable)</span>${statusPillHtml("Assumption")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Cost Bucket</th><th class="num">Low</th><th class="num">Base</th><th class="num">High</th></tr></thead>
            <tbody>
              <tr><td>Formulation (2% SA, Glycols, Solubilisers, Preservative, ₹0 Frag)</td><td class="num">₹20.00</td><td class="num">₹33.50</td><td class="num">₹53.00</td></tr>
              <tr><td>Packaging (Bottle, 360° Actuator ₹14–₹38, Overcap, BOPP, Carton)</td><td class="num">₹31.00</td><td class="num">₹51.50</td><td class="num">₹82.00</td></tr>
              <tr><td>Conversion (₹10–₹22), Wastage 3–5% (₹2–₹7), Inbound (₹3–₹8)</td><td class="num">₹15.00</td><td class="num">₹24.00</td><td class="num">₹37.00</td></tr>
              <tr class="row-hilite"><td><strong>Total Landed Cost / Saleable Unit (vs ₹90 GTM)</strong></td><td class="num"><strong>₹66.00</strong></td><td class="num"><strong>₹109.00</strong></td><td class="num"><strong>₹172.00</strong></td></tr>
            </tbody>
          </table></div>
        </article>
        <article class="card span-6">
          <div class="card-head"><span class="card-title">Packaging &amp; NABL Testing (₹2.50L Placeholder)</span>${statusPillHtml("Quotation required")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Supplier / Lab</th><th>Scope / Module</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Aptar Beauty India</strong></td><td>EuroMist 2-Way / APF+ 360° inverted system</td><td>Quotation &amp; sample required</td></tr>
              <tr><td><strong>Surat Converters</strong></td><td>Standard upright HDPE/PET bottles (₹3–₹9.50; non-360°)</td><td>Partially verified</td></tr>
              <tr><td><strong>Eurofins / Intertek / Sigma</strong></td><td>ICH Stability+HPLC, Compatibility, ISO 11930 PET, HRIPT, Heavy Metals</td><td>Quotation required (₹2.50L)</td></tr>
            </tbody>
          </table></div>
        </article>
        <article class="card span-6">
          <div class="card-head"><span class="card-title">Logistics &amp; COD/RTO Economics (0–500 g)</span>${statusPillHtml("Verified")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Scenario</th><th class="num">Net Retention</th><th class="num">Cost / Delivered Order</th></tr></thead>
            <tbody>
              <tr><td>Prepaid (2% RTO, 2% Return)</td><td class="num">96.0%</td><td class="num">₹84.88</td></tr>
              <tr class="row-hilite"><td>Blended GTM Base (43% COD, 17% RTO)</td><td class="num">90.7%</td><td class="num">₹104.87</td></tr>
              <tr><td>Stress Case (43% COD, 26% Shipway RTO)</td><td class="num">86.8%</td><td class="num">₹111.55</td></tr>
              <tr><td>COD Only (17% RTO, ₹36 COD Fee)</td><td class="num">81.0%</td><td class="num">₹141.17</td></tr>
            </tbody>
          </table></div>
          <div class="card-foot">Providers: Shiprocket (~₹24 fulfil), NimbusPost (₹19–₹25.50 floor), Delhivery One, Shipway, Pickrr (Shiprocket subsidiary).</div>
        </article>
        <article class="card span-6">
          <div class="card-head"><span class="card-title">Email ESP (USD) &amp; WhatsApp CRM (INR) — Separated</span>${statusPillHtml("Verified")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Channel</th><th>Providers &amp; Public Pricing</th><th class="num">Cost / Order</th></tr></thead>
            <tbody>
              <tr><td><strong>Email ESP (USD)</strong></td><td>Brevo ($0/$9/$18), Zoho ($0/$29 unlim), Klaviyo ($0/$20), Mailchimp ($43.91)</td><td class="num">₹1.10</td></tr>
              <tr><td><strong>WhatsApp CRM (INR)</strong></td><td>AiSensy (₹1.5k+), Interakt (₹3k/mo), WATI (₹2.2k+), Gupshup; Meta ₹0.8631 Mktg / ₹0.115 Util</td><td class="num">₹5.00</td></tr>
            </tbody>
          </table></div>
        </article>
        <article class="card span-12">
          <div class="card-head"><span class="card-title">Updated Unit Economics — Scenario Model (Not Actual Operating Results)</span>${statusPillHtml("Scenario Model")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Scenario (Ex-18% GST)</th><th class="num">Net Rev</th><th class="num">BOM + Test</th><th class="num">Logistics + CRM</th><th class="num">CM1 (₹ / %)</th><th class="num">CAC</th><th class="num">1st-Order CM2</th></tr></thead>
            <tbody>
              <tr><td>Solo ₹549 (Original ₹90 BOM)</td><td class="num">₹418.73</td><td class="num">₹90.00 + ₹0</td><td class="num">₹104.87 + ₹6.10</td><td class="num">₹217.76 (52.0%)</td><td class="num">₹157.97</td><td class="num">₹59.79</td></tr>
              <tr class="row-hilite"><td>Solo ₹549 (Updated ₹109 Base BOM)</td><td class="num">₹418.73</td><td class="num">₹109.00 + ₹25</td><td class="num">₹104.87 + ₹6.10</td><td class="num">₹173.76 (41.5%)</td><td class="num">₹157.97</td><td class="num">₹15.79</td></tr>
              <tr class="row-hilite"><td>Solo ₹599 (Updated ₹109 Base BOM)</td><td class="num">₹456.86</td><td class="num">₹109.00 + ₹25</td><td class="num">₹104.87 + ₹6.10</td><td class="num">₹211.90 (46.4%)</td><td class="num">₹157.97</td><td class="num">₹53.93</td></tr>
              <tr><td>PRC003 ₹749 Duo (Updated Base BOM)</td><td class="num">₹634.75</td><td class="num">₹174.00 + ₹25</td><td class="num">₹112.87 + ₹6.10</td><td class="num">₹316.78 (49.9%)</td><td class="num">₹157.97</td><td class="num">₹158.81</td></tr>
            </tbody>
          </table></div>
        </article>
      </section>`;
  }

  function renderEvidenceTab() {
    return `
      <section class="grid cols-5">
        <article class="card"><div class="card-head"><span class="card-title">Organisations Audited</span>${statusPillHtml("Confirmed")}</div><div class="kpi-val">5</div><div class="kpi-sub">AAA, Buzzlab, EVERQ/1Lattice, Hercules, Redseer</div></article>
        <article class="card"><div class="card-head"><span class="card-title">Exact Consumer n Disclosed</span>${statusPillHtml("Confirmed")}</div><div class="kpi-val">1</div><div class="kpi-sub">Hercules (7,783 total; Gen Z n=100)</div></article>
        <article class="card"><div class="card-head"><span class="card-title">No Consumer Survey</span>${statusPillHtml("Confirmed")}</div><div class="kpi-val">2</div><div class="kpi-sub">AAA Digital (ad telemetry), Buzzlab (tertiary)</div></article>
        <article class="card"><div class="card-head"><span class="card-title">Undisclosed Sample Size</span>${statusPillHtml("Not publicly disclosed")}</div><div class="kpi-val">2</div><div class="kpi-sub">EVERQ/1Lattice &amp; Redseer</div></article>
        <article class="card"><div class="card-head"><span class="card-title">Claims Audited</span>${statusPillHtml("Flag / Qualify")}</div><div class="kpi-val">10</div><div class="kpi-sub">CLM01–CLM10 citation &amp; denominator fixes</div></article>
      </section>
      <section class="grid cols-12" style="margin-top:16px">
        <article class="card span-12">
          <div class="card-head"><span class="card-title">Five-Organisation Methodology &amp; Sample-Size Comparison</span>${statusPillHtml("Forensic Audit")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Organisation</th><th>Research Type</th><th>Population Measured</th><th>Sample Size</th><th>Geography</th><th>Representativeness</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td><strong>AAA Digital</strong></td><td>Primary agency ad telemetry</td><td>D2C advertiser ad accounts (₹100+ Cr spend)</td><td>Not publicly disclosed (0 consumers)</td><td>India D2C</td><td>Not applicable (CPP, not CAC)</td><td>Partially confirmed</td></tr>
              <tr><td><strong>Buzzlab</strong></td><td>100% Tertiary commentary</td><td>Cites ClickPost / Growww Tech (200+ brands)</td><td>Not applicable (per-channel n undisclosed)</td><td>India D2C</td><td>Not reproducible (unread report)</td><td>Third-party reported</td></tr>
              <tr><td><strong>EVERQ / 1Lattice</strong></td><td>Brand-commissioned survey</td><td>Indian skincare/haircare consumers</td><td>Not publicly disclosed</td><td>India (Metro/Non-metro)</td><td>Unverifiable (58%/26% conditional)</td><td>Not publicly disclosed</td></tr>
              <tr class="row-hilite"><td><strong>Hercules</strong></td><td>Primary mobile survey + 1-on-1</td><td>SuperJ Aadhaar-KYC smartphone shoppers</td><td>7,783 total (Gen Z n=100; Pack n=265; Sun n=200)</td><td>India (Mumbai/Hyd/Del skew)</td><td>Early signal (Gen Z n=100); 100% reviews = qual</td><td>Confirmed</td></tr>
              <tr><td><strong>Redseer</strong></td><td>Platform GMV + Nykaa + IP</td><td>1,500+ QC BPC brands &amp; Nykaa shoppers</td><td>Not publicly disclosed (brand count != survey)</td><td>India (Non-metro &lt;4 Mn)</td><td>Directional macro/channel only</td><td>Partially confirmed</td></tr>
            </tbody>
          </table></div>
        </article>
        <article class="card span-12">
          <div class="card-head"><span class="card-title">GTM Claim Verification Register (CLM01–CLM10)</span>${statusPillHtml("Audit Complete")}</div>
          <div class="table-scroll"><table>
            <thead><tr><th>Claim ID</th><th>Organisation</th><th>Status</th><th>Required Correction &amp; Recommended GTM Wording</th></tr></thead>
            <tbody>
              <tr><td><strong>CLM01</strong></td><td>AAA Digital</td><td>Caution — Qualify</td><td>Label ₹450–₹1,080 as ad-platform CPP (not RTO-adjusted CAC); cite COD 35–45%, RTO 12–18%</td></tr>
              <tr class="row-hilite"><td><strong>CLM02</strong></td><td>Buzzlab</td><td>Flag — Revise</td><td>Re-attribute to Growww Tech State of Indian D2C 2026 (via ClickPost &amp; Buzzlab, 200+ brands, n undisclosed)</td></tr>
              <tr class="row-hilite"><td><strong>CLM03</strong></td><td>EVERQ / 1Lattice</td><td>Flag — Revise</td><td>Name Puresta's EVERQ (sponsor) &amp; 1Lattice (researcher); note sample size n undisclosed</td></tr>
              <tr class="row-hilite"><td><strong>CLM04</strong></td><td>EVERQ / 1Lattice</td><td>Flag — Revise</td><td>Qualify 58% non-metro vs 26% metro as conditional on respondents who did NOT consult a derm first</td></tr>
              <tr><td><strong>CLM05</strong></td><td>1Lattice (IBEF)</td><td>URL Fix</td><td>Replace broken IBEF healthcare URL with live Nov 25, 2026 IBEF 1Lattice news URL</td></tr>
              <tr><td><strong>CLM06</strong></td><td>Hercules</td><td>Caution — Qualify</td><td>Attach (n=100 Gen Z smartphone buyers, early signal) to 40%/8%/44%/36% skincare stats</td></tr>
              <tr class="row-hilite"><td><strong>CLM07</strong></td><td>Hercules</td><td>Flag — Revise</td><td>Rewrite "100% check reviews" as qualitative 1-on-1 interview finding (interviewee count undisclosed)</td></tr>
              <tr><td><strong>CLM08</strong></td><td>Redseer</td><td>Citation Fix</td><td>Cite Mar 4, 2026 article for CY25 ₹52K Cr Online BPC &amp; Jan 8, 2026 report for ₹1.5–₹6/ml masstige</td></tr>
              <tr><td><strong>CLM09</strong></td><td>Workbook Audit</td><td>Pending inspection</td><td>Inspect remaining claim in Secondary_Research_Verification.xlsx</td></tr>
              <tr><td><strong>CLM10</strong></td><td>Nykaa–Redseer</td><td>Caution — Qualify</td><td>Qualify ~55% non-metro prestige as Nykaa platform prestige sales (cities &lt;4 Mn)</td></tr>
            </tbody>
          </table></div>
        </article>
      </section>`;
  }

      const views = {
        exec: () => renderExecTab(m),
        market: () => renderMarketTab(),
        competitor: () => renderCompetitorTab(),
        customer: () => renderCustomerTab(m),
        pricing: () => renderPricingTab(m),
        financial: () => renderFinancialTab(m),
        marketing: () => renderMarketingTab(m),
        ops: () => renderOpsTab(m),
        evidence: () => renderEvidenceTab()
      };
      root.innerHTML = (views[state.activeTab] || views.exec)();
      bindChartEvents(root);

      const bindSel = (id, key) => {
        const el = root.querySelector(`#${id}`);
        if (el) el.addEventListener("change", (e) => { state[key] = e.target.value; renderApp(); });
      };
      bindSel("mkt-scope", "marketScope");
      bindSel("mkt-fx", "fxBasis");
      bindSel("cmp-cat", "compCat");
      bindSel("mkg-plan", "budgetPlan");
      bindSel("mkg-ch", "channelFilter");

      const prevBtn = root.querySelector("#btn-wave-prev"), nextBtn = root.querySelector("#btn-wave-next");
      if (prevBtn) prevBtn.addEventListener("click", () => { state.carouselSlide = (state.carouselSlide + 2) % 3; renderApp(); });
      if (nextBtn) nextBtn.addEventListener("click", () => { state.carouselSlide = (state.carouselSlide + 1) % 3; renderApp(); });
      root.querySelectorAll("[data-slide]").forEach((b) => b.addEventListener("click", () => { state.carouselSlide = parseInt(b.getAttribute("data-slide"), 10); renderApp(); }));

      const pnlSearch = root.querySelector("#pnl-search");
      if (pnlSearch) pnlSearch.addEventListener("input", (e) => {
        state.pnlSearch = e.target.value; const pos = e.target.selectionStart; renderApp();
        const nx = document.getElementById("pnl-search"); if (nx) { nx.focus(); nx.setSelectionRange(pos, pos); }
      });
      const expBtn = root.querySelector("#btn-export-pnl"); if (expBtn) expBtn.addEventListener("click", () => exportCSV(m));
      const darkCmd = root.querySelector("#btn-dark-cmd"); if (darkCmd) darkCmd.addEventListener("click", openCmdMenu);

      const compSearch = root.querySelector("#comp-search");
      if (compSearch) compSearch.addEventListener("input", (e) => {
        state.compSearch = e.target.value; const pos = e.target.selectionStart; renderApp();
        const nx = document.getElementById("comp-search"); if (nx) { nx.focus(); nx.setSelectionRange(pos, pos); }
      });
      root.querySelectorAll("th[data-sort]").forEach((th) => th.addEventListener("click", () => {
        const col = th.getAttribute("data-sort");
        if (state.compSortCol === col) state.compSortAsc = !state.compSortAsc;
        else { state.compSortCol = col; state.compSortAsc = col === "Brand"; }
        renderApp();
      }));
      root.querySelectorAll("[data-pick-sku]").forEach((card) => card.addEventListener("click", () => {
        state.sku = card.getAttribute("data-pick-sku"); renderApp();
      }));

      const gtUp = root.querySelector("#gt-csv-input");
      if (gtUp) gtUp.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        const reader = new FileReader();
        reader.onload = () => { state.trendsImport = parseTrendsCsvText(String(reader.result || ""), f.name); renderApp(); };
        reader.readAsText(f, "utf-8");
      });
      const gtReset = root.querySelector("#gt-csv-reset");
      if (gtReset) gtReset.addEventListener("click", () => { state.trendsImport = { rows: [], errors: [], warnings: [], state: "unavailable", filename: null }; renderApp(); });
    } catch (err) {
      root.innerHTML = `<div class="bento-card"><strong>Render Error Boundary:</strong> ${esc(err && err.message ? err.message : err)}</div>`;
    }
  }

  // Horizontal Folder Tab Auto-Scroll & Switching
  const navWrap = document.getElementById("folder-nav-wrap");
  function updateNavMasks() {
    if (!navWrap) return;
    const maxS = navWrap.scrollWidth - navWrap.clientWidth;
    navWrap.setAttribute("data-scroll-left", maxS > 2 && navWrap.scrollLeft > 4 ? "true" : "false");
    navWrap.setAttribute("data-scroll-right", maxS > 2 && navWrap.scrollLeft < maxS - 4 ? "true" : "false");
  }
  function autoCenterTab(instant = false) {
    const btn = document.querySelector(".folder-tab[aria-selected='true']");
    if (!navWrap || !btn) return;
    const maxS = navWrap.scrollWidth - navWrap.clientWidth;
    if (maxS <= 0) { updateNavMasks(); return; }
    const nRect = navWrap.getBoundingClientRect(), bRect = btn.getBoundingClientRect();
    navWrap.scrollTo({ left: Math.max(0, Math.min(maxS, (bRect.left - nRect.left) + navWrap.scrollLeft + bRect.width / 2 - navWrap.clientWidth / 2)), behavior: instant ? "auto" : "smooth" });
  }
  function switchTab(tabKey) {
    const btn = document.querySelector(`.folder-tab[data-tab="${tabKey}"]`);
    if (!btn) return;
    document.querySelectorAll(".folder-tab").forEach((b) => b.setAttribute("aria-selected", "false"));
    btn.setAttribute("aria-selected", "true");
    state.activeTab = tabKey;
    try { window.history.replaceState(null, "", `?tab=${tabKey}`); } catch (_) {}
    renderApp();
    autoCenterTab(false);
  }

  // Documentation Modal & Command Palette
  const DOCS = {
    readme: { title: "Project README & Governance Index", body: "<p><strong>Minimalist Body Clarifying Spray (100 ml · 2% Salicylic Acid)</strong> — Hypothetical D2C GTM Capstone (Phases 1–10).</p><p>Enforces strict immutability on <code>Cleaned_GTM_Dataset.xlsx</code> (SHA: 49c869b1), excludes 18% GST &amp; ₹99 deposits from Revenue, and tracks 14 atomic issues.</p><p><a href='../Final_Project_Readme.md'>Open Full Final_Project_Readme.md</a></p>" },
    closure: { title: "Evidence Closure Report (1 / 14 = 7.1%)", body: "<p><strong>True Closure:</strong> <code>1 / 14 (7.1%)</code> Resolved Closed (<code>ISS04</code> live URL/MKT006 reconciliation). Zero empty templates counted closed.</p><p><strong>Breakdown:</strong> 5 Partially Resolved (SAM+IJDVL, ASM006/Hercules, Cell B ₹549 fix, ESP schema, 7/11 PDPs), 1 Awaiting Primary (Trends 429), 3 Awaiting Supplier (BOM/Lab/3PL), 1 Awaiting External (MarkNtel 2.61×), 3 Approved Deferred (Survey 0/500, Reviews 0/100, K=3 Hypothesis Personas).</p><p><a href='../Evidence_Closure_Report.md'>Open Full Evidence_Closure_Report.md</a></p>" },
    datamodel: { title: "Data Model Specification (SHA: 49c869b1)", body: "<p>Documents 46 live JSON blocks exported directly from Excel COM-recalculated Phase 1–10 workbooks (0 formula errors, 0 synthetic observations).</p><p><a href='../Dashboard_Data_Model.md'>Open Full Dashboard_Data_Model.md</a></p>" },
    report: { title: "Final GTM Strategy Report (MD + 5p PDF)", body: "<p><strong>Conditional GO:</strong> Solo ₹549–₹599 + PRC003 ₹749 Duo after Future Validation Roadmap Gates 1–3 clear. Rejects standalone ₹499 cold paid acquisition.</p><p><a href='../GTM_Strategy_Report.md'>Open GTM_Strategy_Report.md</a> · <a href='../GTM_Strategy_Report.pdf'>Open GTM_Strategy_Report.pdf</a></p>" }
  };
  const docModal = document.getElementById("doc-modal");
  function openDoc(key) {
    const d = DOCS[key]; if (!d) return;
    document.getElementById("doc-modal-title").textContent = d.title;
    document.getElementById("doc-modal-body").innerHTML = d.body;
    docModal.classList.add("open");
  }

  const cmdModal = document.getElementById("cmd-modal"), cmdInput = document.getElementById("cmd-input"), cmdList = document.getElementById("cmd-list");
  let cmdItems = [], cmdIdx = 0;
  function getCommands() {
    return [
      { label: "Executive Overview", cat: "Tab 1", run: () => switchTab("exec") },
      { label: "Market Analysis & Google Trends", cat: "Tab 2", run: () => switchTab("market") },
      { label: "Competitor Intelligence (COMP001–011)", cat: "Tab 3", run: () => switchTab("competitor") },
      { label: "Customer Insights (Deferred / Hypothesis Personas)", cat: "Tab 4", run: () => switchTab("customer") },
      { label: "Pricing Intelligence & 3-Arm Cell B Fix", cat: "Tab 5", run: () => switchTab("pricing") },
      { label: "Financial Performance, BOM & 3PL", cat: "Tab 6", run: () => switchTab("financial") },
      { label: "Marketing, Separated ESP & Closure Register", cat: "Tab 7", run: () => switchTab("marketing") },
      { label: "Scenario: Base", cat: "Scenario", run: () => { state.scenario = "Base"; renderApp(); } },
      { label: "Scenario: Conservative", cat: "Scenario", run: () => { state.scenario = "Conservative"; renderApp(); } },
      { label: "Scenario: Optimistic", cat: "Scenario", run: () => { state.scenario = "Optimistic"; renderApp(); } },
      { label: "SKU: Solo ₹549 (Recommended Floor)", cat: "SKU", run: () => { state.sku = "Solo ₹549"; renderApp(); } },
      { label: "SKU: Solo ₹499", cat: "SKU", run: () => { state.sku = "Solo ₹499"; renderApp(); } },
      { label: "SKU: Solo ₹599", cat: "SKU", run: () => { state.sku = "Solo ₹599"; renderApp(); } },
      { label: "SKU: Duo PRC003 ₹749", cat: "SKU", run: () => { state.sku = "Duo PRC003 ₹749"; renderApp(); } },
      { label: "Toggle Diff vs. Base", cat: "Action", run: () => { state.diffMode = !state.diffMode; renderApp(); } },
      { label: "Export Monthly P&L CSV", cat: "Action", run: () => exportCSV(getActiveModel()) }
    ];
  }
  function renderCmdList() {
    const q = (cmdInput.value || "").trim().toLowerCase();
    cmdItems = getCommands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q));
    cmdIdx = Math.min(cmdIdx, Math.max(0, cmdItems.length - 1));
    cmdList.innerHTML = cmdItems.length
      ? cmdItems.map((c, i) => `<div class="cmd-item ${i === cmdIdx ? "active" : ""}" data-ci="${i}"><span>${esc(c.label)}</span><span class="cmd-cat">${esc(c.cat)}</span></div>`).join("")
      : `<div class="cmd-item" style="color:var(--muted);">No matching commands.</div>`;
    cmdList.querySelectorAll("[data-ci]").forEach((el) => el.addEventListener("click", () => {
      const it = cmdItems[parseInt(el.getAttribute("data-ci"), 10)];
      if (it) { cmdModal.classList.remove("open"); it.run(); }
    }));
  }
  function openCmdMenu() {
    cmdInput.value = ""; cmdIdx = 0; cmdModal.classList.add("open"); renderCmdList();
    setTimeout(() => cmdInput.focus(), 10);
  }

  // Global Event Wiring
  document.querySelectorAll(".folder-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.getAttribute("data-tab"))));
  if (validTabs.includes(state.activeTab)) {
    document.querySelectorAll(".folder-tab").forEach((b) => b.setAttribute("aria-selected", b.getAttribute("data-tab") === state.activeTab ? "true" : "false"));
  }

  const cacBtn = document.getElementById("btn-cac-pill"), cacPop = document.getElementById("cac-popover");
  function closeAllPillDropdowns(exceptWrap = null) {
    document.querySelectorAll(".pill-select-wrap").forEach((wrap) => {
      if (wrap !== exceptWrap) {
        wrap.classList.remove("open");
        const trig = wrap.querySelector(".pill-select-trigger"); if (trig) trig.setAttribute("aria-expanded", "false");
      }
    });
  }
  document.querySelectorAll(".pill-select-wrap").forEach((wrap) => {
    const trig = wrap.querySelector(".pill-select-trigger"); if (!trig) return;
    trig.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains("open");
      closeAllPillDropdowns(wrap);
      cacPop.classList.remove("open"); cacBtn.setAttribute("aria-expanded", "false");
      wrap.classList.toggle("open", willOpen); trig.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });
  document.querySelectorAll(".pill-option[data-dd]").forEach((opt) => opt.addEventListener("click", (e) => {
    e.stopPropagation();
    const dd = opt.getAttribute("data-dd"), val = opt.getAttribute("data-val");
    if (dd === "scenario") state.scenario = val;
    else if (dd === "sku") state.sku = val;
    else if (dd === "horizon") state.horizon = parseInt(val, 10);
    closeAllPillDropdowns(); renderApp();
  }));
  cacBtn.addEventListener("click", (e) => {
    e.stopPropagation(); closeAllPillDropdowns();
    const open = cacPop.classList.toggle("open"); cacBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.getElementById("cac-slider").addEventListener("input", (e) => { state.cacMult = parseFloat(e.target.value); renderApp(); });
  document.getElementById("btn-cac-reset").addEventListener("click", () => { state.cacMult = 1.00; renderApp(); });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".pill-select-wrap")) closeAllPillDropdowns();
    if (!cacPop.contains(e.target) && e.target !== cacBtn) { cacPop.classList.remove("open"); cacBtn.setAttribute("aria-expanded", "false"); }
  });

  document.getElementById("btn-diff-pill").addEventListener("click", () => { state.diffMode = !state.diffMode; renderApp(); });
  document.getElementById("btn-csv-icon").addEventListener("click", () => exportCSV(getActiveModel()));
  const cmdIcon = document.getElementById("btn-cmd-icon"); if (cmdIcon) cmdIcon.addEventListener("click", openCmdMenu);
  document.getElementById("doc-modal-close").addEventListener("click", () => docModal.classList.remove("open"));
  docModal.addEventListener("click", (e) => { if (e.target === docModal) docModal.classList.remove("open"); });
  cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) cmdModal.classList.remove("open"); });
  document.querySelectorAll(".footer-links a[data-doc]").forEach((a) => a.addEventListener("click", () => openDoc(a.getAttribute("data-doc"))));

  cmdInput.addEventListener("input", () => { cmdIdx = 0; renderCmdList(); });
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); cmdIdx = Math.min(cmdItems.length - 1, cmdIdx + 1); renderCmdList(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); cmdIdx = Math.max(0, cmdIdx - 1); renderCmdList(); }
    else if (e.key === "Enter" && cmdItems[cmdIdx]) { e.preventDefault(); const it = cmdItems[cmdIdx]; cmdModal.classList.remove("open"); it.run(); }
    else if (e.key === "Escape") { e.preventDefault(); cmdModal.classList.remove("open"); }
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { cmdModal.classList.remove("open"); docModal.classList.remove("open"); cacPop.classList.remove("open"); closeAllPillDropdowns(); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmdMenu(); return; }
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "/") { e.preventDefault(); openCmdMenu(); return; }
    if (e.key.toLowerCase() === "d") { e.preventDefault(); state.diffMode = !state.diffMode; renderApp(); return; }
    const idx = parseInt(e.key, 10) - 1;
    if (idx >= 0 && idx < validTabs.length) switchTab(validTabs[idx]);
  });
  window.addEventListener("resize", () => { updateNavMasks(); autoCenterTab(true); });

  function boot() {
    try { renderApp(); updateNavMasks(); autoCenterTab(true); }
    catch (err) { const r = document.getElementById("app-root"); if (r) r.innerHTML = `<div class="bento-card"><strong>Boot Error:</strong> ${esc(err && err.message ? err.message : err)}</div>`; }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

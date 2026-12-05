(() => {
  const D = window.GTM_DATA;

  const urlTab = new URLSearchParams(window.location.search).get("tab");
  const validTabs = ["exec", "market", "competitor", "customer", "pricing", "financial", "marketing"];
  const state = {
    tab: validTabs.includes(urlTab) ? urlTab : "exec",
    scenario: "Base",
    sku: "Solo ₹549",
    horizon: 12,
    marketScope: "All",
    fxBasis: "FY26", // "FY26" (88.3071), "FY25" (84.5756), "WB88" (88.0)
    compCat: "All",
    compBrand: "All",
    budgetPlan: "Plan_C_Recommended",
    channelFilter: "All",
    pnlMode: "Scenario", // "Scenario" or "Hybrid_70_30"
    sandbox: { cogs: 90, cac: 261.27, fail: 9.31, orders12m: 1.85 },
    trendsImport: { rows: [], errors: [], warnings: [], state: "unavailable", filename: null }
  };

  // Scenario Parameter Dictionary mirroring Assumptions_&_Inputs cleanly
  const SC_PARAMS = {
    Conservative: { disc: 0.15, gst: 0.18, mfg: 65, pkg: 48, washExtra: 75, fwd: 75, rev: 55, cod: 0.50, rto: 0.22, ret: 0.03, dmg: 0.20, pg: 0.022, codFee: 25, cacPre: 367.70, crmRep: 120, ord12m: 1.35, fixedMo: 85000, m1Setup: 120000 },
    Base:         { disc: 0.10, gst: 0.18, mfg: 52, pkg: 38, washExtra: 65, fwd: 65, rev: 45, cod: 0.43, rto: 0.17, ret: 0.02, dmg: 0.15, pg: 0.020, codFee: 20, cacPre: 236.95, crmRep: 95,  ord12m: 1.85, fixedMo: 100000, m1Setup: 150000 },
    Optimistic:   { disc: 0.05, gst: 0.18, mfg: 42, pkg: 30, washExtra: 55, fwd: 55, rev: 40, cod: 0.35, rto: 0.12, ret: 0.01, dmg: 0.10, pg: 0.020, codFee: 15, cacPre: 180.45, crmRep: 55,  ord12m: 2.50, fixedMo: 120000, m1Setup: 180000 }
  };

  function calcUE(scenarioName, skuLabel) {
    const p = SC_PARAMS[scenarioName];
    const isDuo = skuLabel.includes("Duo");
    const mrp = isDuo ? 898 : Number(skuLabel.replace(/[^0-9]/g, ""));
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
    const cm1 = gp - fwdAlloc - rtoLoss - pgCod;
    const effCac = p.cacPre / delivRate;
    const coldCac = 640 / delivRate;
    const cm2 = cm1 - effCac;
    const cm2Cold = cm1 - coldCac;
    const repOrd = p.ord12m - 1;
    const ltvRev = p.ord12m * netRev;
    const ltvCm = cm1 + repOrd * (cm1 - p.crmRep);
    const cohortProfit = ltvCm - effCac;
    const ltvCac = ltvCm / effCac;
    const bepPre = cm1 > 0 ? Math.ceil(p.fixedMo / cm1) : null;
    const bepPost1 = cm2 > 0 ? Math.ceil(p.fixedMo / cm2) : null;
    const bepCust = cohortProfit > 0 ? Math.ceil(p.fixedMo / cohortProfit) : null;
    const bepOrdCoh = bepCust ? Math.ceil(bepCust * p.ord12m) : null;
    const coldOrdersPayback = (cm1 - p.crmRep) > 0 ? 1 + Math.max(0, (coldCac - cm1) / (cm1 - p.crmRep)) : null;
    return {
      mrp, discVal, invoice, gstVal, netRev, cogs, gp, gmPct: gp / netRev,
      delivRate, fwdAlloc, rtoLoss, pgCod, cm1, cm1Pct: cm1 / netRev,
      effCac, coldCac, cm2, cm2Cold, ltvRev, ltvCm, cohortProfit, ltvCac,
      maxCac1st: cm1, maxCac1x: ltvCm, maxCac3x: ltvCm / 3,
      bepPre, bepPost1, bepCust, bepOrdCoh, coldOrdersPayback, fixedMo: p.fixedMo, crmRep: p.crmRep, ord12m: p.ord12m
    };
  }

  // Helpers
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fINR = (v, d = 0) => (v == null || Number.isNaN(v)) ? "N/A" : `${v < 0 ? "-" : ""}₹${Math.abs(v).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d })}`;
  const fLakhs = (v) => (v == null || Number.isNaN(v)) ? "N/A" : `${v < 0 ? "-" : ""}₹${(Math.abs(v) / 1e5).toFixed(2)}L`;
  const fCr = (v) => (v == null || Number.isNaN(v)) ? "N/A" : `₹${Number(v).toLocaleString("en-IN")} Cr`;
  const fPct = (v, d = 1) => (v == null || Number.isNaN(v)) ? "N/A" : `${(v * 100).toFixed(d)}%`;
  const fNum = (v, d = 0) => (v == null || Number.isNaN(v)) ? "N/A" : Number(v).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

  function badgeHtml(status) {
    const s = String(status || "").toLowerCase();
    if (s.includes("pending") || s.includes("missing") || s.includes("404") || s.includes("429") || s.includes("unavailable") || s.includes("exclude") || s.includes("unachievable") || s.includes("fail") || s.includes("not validated")) return `<span class="badge badge-pen">${esc(status)}</span>`;
    if (s.includes("pro-forma") || s.includes("assumption") || s.includes("partial") || s.includes("hypothesis") || s.includes("check") || s.includes("unverified") || s.includes("illustrative") || s.includes("contextual") || s.includes("scenario")) return `<span class="badge badge-pro">${esc(status)}</span>`;
    return `<span class="badge badge-obs">${esc(status)}</span>`;
  }

  function parseTrendsCsvText(text, filename) {
    const lines = text.replace(/\r/g, "").split("\n").filter((l) => l.trim().length > 0);
    let hdrIdx = 0;
    for (let i = 0; i < Math.min(8, lines.length); i++) {
      if (/^(keyword_id|keyword|Month|Week|Day|Region|Subregion),/i.test(lines[i].trim())) { hdrIdx = i; break; }
    }
    const splitCsv = (ln) => {
      const out = []; let cur = "", q = false;
      for (let ch of ln) {
        if (ch === '"') q = !q;
        else if (ch === "," && !q) { out.push(cur.trim()); cur = ""; }
        else cur += ch;
      }
      out.push(cur.trim());
      return out;
    };
    const hdr = splitCsv(lines[hdrIdx]);
    const hasCanonical = hdr.includes("keyword") && hdr.includes("date") && hdr.includes("interest_index");
    const raw = [];
    for (let r = hdrIdx + 1; r < lines.length; r++) {
      const vals = splitCsv(lines[r]);
      if (!vals.length) continue;
      if (hasCanonical) {
        const obj = {};
        hdr.forEach((h, idx) => { obj[h] = vals[idx] ?? ""; });
        raw.push(obj);
      } else {
        const pCol = hdr[0];
        const per = vals[0] || "";
        const isGeo = /^(Region|Subregion)$/i.test(pCol);
        for (let c = 1; c < hdr.length; c++) {
          const kwClean = hdr[c].replace(/:\s*\([^)]*\)\s*$/, "").trim();
          raw.push({
            keyword: kwClean,
            date: isGeo ? "ALL_PERIODS_5Y" : per,
            geography: isGeo ? per : "India",
            interest_index: vals[c] ?? "",
            category: "All categories",
            search_type: "Web Search",
            source_url: "https://trends.google.com/trends/",
            extraction_date: new Date().toISOString().slice(0, 10)
          });
        }
      }
    }
    const errors = [], warnings = [], verified = [];
    const seen = new Map();
    const dateRe = /^(\d{4}-\d{2}(-\d{2})?|ALL_PERIODS_5Y)$/;
    raw.forEach((row, i) => {
      const st = String(row.data_state || "").toLowerCase();
      const idxStr = String(row.interest_index || "").trim();
      if (st === "unavailable" && (!idxStr || idxStr.toUpperCase() === "N/A")) return;
      const kw = String(row.keyword || "").trim().toLowerCase();
      const dt = String(row.date || "").trim();
      if (!dt || !dateRe.test(dt)) { errors.push(`Row ${i + 2} (${kw}): VAL01 invalid/missing date '${dt}'`); return; }
      let geo = String(row.geography || "").trim().replace(/\s+/g, " ");
      if (!geo) { errors.push(`Row ${i + 2} (${kw}): VAL03 missing geography`); return; }
      if (/^(in|india|india \(all\))$/i.test(geo)) geo = "India";
      let numVal = null, isLt1 = false;
      if (idxStr === "<1") { numVal = 0.5; isLt1 = true; }
      else {
        numVal = Number(idxStr);
        if (!idxStr || Number.isNaN(numVal) || numVal < 0 || numVal > 100) {
          errors.push(`Row ${i + 2} (${kw}): VAL04 invalid index '${idxStr}'`);
          return;
        }
      }
      const key = `${kw}|${dt}|${geo}|${row.category || "All categories"}|${row.search_type || "Web Search"}`;
      if (seen.has(key)) { warnings.push(`Duplicate key ignored (${kw} @ ${dt})`); return; }
      seen.set(key, numVal);
      verified.push({ keyword: kw, date: dt, geography: geo, interest_index: numVal, is_less_than_one: isLt1, category: row.category || "All categories", search_type: row.search_type || "Web Search", data_state: "verified_imported" });
    });
    return {
      rows: verified, errors, warnings, filename,
      state: verified.length > 0 ? "verified_imported" : "unavailable"
    };
  }

  function sliceMonthlyPnl(key, monthsCount) {
    const block = D.pnl_monthly[key];
    const mKeys = Array.from({ length: monthsCount }, (_, i) => `M${i + 1}`);
    const rowByName = (match) => block.find((r) => String(r["P&L Line Item (INR unless noted)"]).includes(match));
    const newRow = rowByName("New Delivered Orders");
    const repRow = rowByName("Repeat Delivered Orders");
    const totRow = rowByName("Total Delivered Orders");
    const revRow = rowByName("Net Operating Revenue (Ex-GST)");
    const gstRow = rowByName("GST Remitted");
    const cm1Row = rowByName("Contribution Margin 1");
    const mktRow = rowByName("Total Marketing & Retention Spend");
    const cm2Row = rowByName("Contribution Margin 2");
    const opxRow = rowByName("Fixed Monthly Overhead");
    const ebRow  = rowByName("Monthly Operating Profit / EBITDA");
    const cumRow = rowByName("Cumulative Operating Cash / EBITDA");
    const series = mKeys.map((mk) => ({
      m: mk,
      newOrd: Number(newRow[mk] || 0),
      repOrd: Number(repRow[mk] || 0),
      totOrd: Number(totRow[mk] || 0),
      netRev: Number(revRow[mk] || 0),
      gst:    Number(gstRow[mk] || 0),
      cm1:    Number(cm1Row[mk] || 0),
      mktg:   Number(mktRow[mk] || 0),
      cm2:    Number(cm2Row[mk] || 0),
      opex:   Number(opxRow[mk] || 0),
      ebitda: Number(ebRow[mk] || 0),
      cum:    Number(cumRow[mk] || 0)
    }));
    const sum = (k) => series.reduce((a, b) => a + b[k], 0);
    return {
      series,
      totals: {
        newOrd: sum("newOrd"), repOrd: sum("repOrd"), totOrd: sum("totOrd"),
        netRev: sum("netRev"), gst: sum("gst"), cm1: sum("cm1"),
        mktg: sum("mktg"), cm2: sum("cm2"), opex: sum("opex"),
        ebitda: sum("ebitda"), endingCum: series[series.length - 1].cum
      }
    };
  }

  // Pure SVG Horizontal Bar Chart Builder
  function svgHorizBars({ rows, labelW = 210, maxVal = null, fmt = (v) => v, unitLabel = "", heightPerRow = 34 }) {
    const W = 680, padR = 85, padT = 16, padB = 34;
    const H = padT + rows.length * heightPerRow + padB;
    const plotW = W - labelW - padR;
    const mVal = maxVal || Math.max(...rows.map((r) => r.val), 1) * 1.12;
    let body = "";
    // Gridlines (4 ticks)
    for (let i = 0; i <= 4; i++) {
      const x = labelW + (plotW * i) / 4;
      const tickV = (mVal * i) / 4;
      body += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="#e2e8f0" stroke-width="1"/>`;
      body += `<text x="${x}" y="${H - 14}" text-anchor="middle" font-size="11" fill="#64748b">${esc(fmt(tickV))}</text>`;
    }
    if (unitLabel) {
      body += `<text x="${labelW + plotW / 2}" y="${H - 2}" text-anchor="middle" font-size="10.5" fill="#475569" font-weight="600">${esc(unitLabel)}</text>`;
    }
    rows.forEach((r, i) => {
      const y = padT + i * heightPerRow + 6;
      const bh = heightPerRow - 12;
      const bw = Math.max(2, (r.val / mVal) * plotW);
      body += `<text x="${labelW - 8}" y="${y + bh / 2 + 4}" text-anchor="end" font-size="11.5" font-weight="600" fill="#0f172a">${esc(r.label)}</text>`;
      body += `<rect class="tip-el" data-tip="${esc(r.tip || `${r.label}: ${fmt(r.val)}`)}" x="${labelW}" y="${y}" width="${bw}" height="${bh}" rx="2" fill="${r.color || "#0f766e"}"/>`;
      body += `<text x="${labelW + bw + 6}" y="${y + bh / 2 + 4}" font-size="11" font-weight="700" font-family="Consolas, monospace" fill="#0f172a">${esc(fmt(r.val))}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Horizontal bar chart">${body}</svg>`;
  }

  // Dual Series Line Chart SVG Builder
  function svgLineChart({ series, lines, xKey = "m", yFmt = fLakhs, yUnit = "", zeroLine = false }) {
    const W = 680, H = 260, padL = 72, padR = 24, padT = 20, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const allVals = lines.flatMap((l) => series.map((s) => Number(s[l.key] || 0)));
    let minV = Math.min(...allVals, zeroLine ? 0 : Infinity);
    let maxV = Math.max(...allVals, zeroLine ? 0 : -Infinity);
    if (minV === maxV) { minV -= 10; maxV += 10; }
    const padSpan = (maxV - minV) * 0.1;
    minV = zeroLine && minV >= 0 ? 0 : minV - padSpan * 0.3;
    maxV = maxV + padSpan;
    const xPos = (i) => padL + (series.length === 1 ? plotW / 2 : (i / (series.length - 1)) * plotW);
    const yPos = (v) => padT + ((maxV - v) / (maxV - minV)) * plotH;

    let body = "";
    for (let t = 0; t <= 4; t++) {
      const v = minV + ((maxV - minV) * t) / 4;
      const y = yPos(v);
      body += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
      body += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${esc(yFmt(v))}</text>`;
    }
    if (zeroLine && minV < 0 && maxV > 0) {
      const y0 = yPos(0);
      body += `<line x1="${padL}" y1="${y0}" x2="${W - padR}" y2="${y0}" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    }
    series.forEach((s, i) => {
      const x = xPos(i);
      body += `<text x="${x}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#475569">${esc(s[xKey])}</text>`;
    });
    if (yUnit) body += `<text x="14" y="${padT + plotH / 2}" transform="rotate(-90 14 ${padT + plotH / 2})" text-anchor="middle" font-size="10.5" fill="#475569" font-weight="600">${esc(yUnit)}</text>`;

    lines.forEach((l) => {
      const pts = series.map((s, i) => `${xPos(i)},${yPos(Number(s[l.key] || 0))}`).join(" ");
      body += `<polyline fill="none" stroke="${l.color}" stroke-width="2.4" ${l.dash ? `stroke-dasharray="${l.dash}"` : ""} points="${pts}"/>`;
      series.forEach((s, i) => {
        const val = Number(s[l.key] || 0);
        body += `<circle class="tip-el" data-tip="${esc(`${l.label} (${s[xKey]}): ${yFmt(val)}`)}" cx="${xPos(i)}" cy="${yPos(val)}" r="4.2" fill="${l.color}" stroke="#ffffff" stroke-width="1.2"/>`;
      });
    });
    // Inline top legend
    let lx = padL;
    lines.forEach((l) => {
      body += `<rect x="${lx}" y="4" width="12" height="3" fill="${l.color}"/><text x="${lx + 16}" y="9" font-size="10.5" font-weight="600" fill="#0f172a">${esc(l.label)}</text>`;
      lx += 16 + l.label.length * 6.5 + 16;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend line chart">${body}</svg>`;
  }

  // Page 1: Executive Overview
  function renderExec() {
    const ue = calcUE(state.scenario, state.sku);
    const pnlKey = state.scenario === "Base" ? "Base_Solo_549" : (state.scenario === "Conservative" ? "Conservative_Solo_549" : "Optimistic_Solo_549");
    const pnl = sliceMonthlyPnl(pnlKey, state.horizon);
    const pnlHyb = sliceMonthlyPnl("Base_Hybrid_70_30", state.horizon);
    const m5 = D.market_pools.find((r) => r.Record_ID === "MKT005");

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">1. Executive Overview — Launch Decision Summary</h1>
          <p class="page-subtitle">Synthesizing Phases 1–6 across Market Ceiling, Competitive Whitespace, Consumer Drivers, Pricing &amp; Pro-Forma Economics.</p>
        </div>
        <div>${badgeHtml("Conditional GO Pending Fieldwork")}</div>
      </div>

      <div class="callout callout-warn">
        <strong>Critical Evidence Gate (Market NOT Validated):</strong> Primary survey (<code>0/420</code>), buyer reviews (<code>0/100</code>), Google Trends (<code>0/12</code>, HTTP 429), and smoke test (<code>₹0 / ₹20,000</code>) remain <strong>Pending Primary Data</strong>. Reconciled MKT007 Body Lotion (<code>₹5,807–₹6,063 Cr</code>) &amp; Clinical MKT005 (<code>₹5,900 Cr</code>, <code>SRC002</code> HTTP 200 restored) frame an <strong>unvalidated</strong> scenario SAM, while Y1 Base Hybrid SOM hits <code>₹1.33 Cr</code> (<code>₹132.52L</code>) Ex-GST.
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Reconciled Category TAM / Clinical</span>${badgeHtml("Retain Primary / Context")}</div>
          <div class="kpi-val">₹6,063 / ₹5,900 Cr</div>
          <div class="kpi-foot">MKT007 EMR CY25 @ RBI ₹88.31 &amp; MKT005 Derma (SRC002 HTTP 200). MKT006 ₹10,296 Cr excluded.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Recommended Viable Price</span>${badgeHtml("Conditional Anchor")}</div>
          <div class="kpi-val" style="color:var(--accent)">₹549–₹599 MRP</div>
          <div class="kpi-foot">+ PRC003 ₹749 Duo for paid ads. Solo ₹549 @ 10% promo = ₹494 (vs Fixderma ₹514 sale).</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">${esc(state.scenario)} CM1 (${esc(state.sku)})</span>${badgeHtml("Pro-Forma")}</div>
          <div class="kpi-val ${ue.cm1 > 0 ? "pos" : "neg"}">${fINR(ue.cm1, 2)} <span style="font-size:14px;color:var(--ink-muted)">(${fPct(ue.cm1Pct)})</span></div>
          <div class="kpi-foot">Net Ex-GST Rev ${fINR(ue.netRev, 0)} | 1st-Ord CM2: ${fINR(ue.cm2, 1)} | LTV:CAC ${ue.ltvCac.toFixed(2)}×</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">M1–M${state.horizon} Pro-Forma Net Rev (@ ₹549)</span>${badgeHtml("Pro-Forma")}</div>
          <div class="kpi-val">${fLakhs(pnl.totals.netRev)}</div>
          <div class="kpi-foot">Solo EBITDA: ${fLakhs(pnl.totals.ebitda)} | Base Hybrid 70/30: ${fLakhs(pnlHyb.totals.netRev)} (${fLakhs(pnlHyb.totals.ebitda)} EBITDA)</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Pricing Viability Comparison (${esc(state.scenario)} Scenario)</h3>
            ${badgeHtml("Scenario Model")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Offer Tier</th><th class="num">Invoice</th><th class="num">Net Ex-GST</th><th class="num">CM1 (₹)</th><th class="num">1st-Ord CM2</th><th class="num">12M LTV:CAC</th><th class="num">3:1 Max CAC</th></tr></thead>
              <tbody>
                ${["Solo ₹499", "Solo ₹549", "Solo ₹599", "Duo PRC003 ₹749"].map((s) => {
                  const u = calcUE(state.scenario, s);
                  return `<tr class="${s === state.sku ? "row-hilite" : ""}">
                    <td><strong>${esc(s)}</strong></td>
                    <td class="num">${fINR(u.invoice, 0)}</td>
                    <td class="num">${fINR(u.netRev, 0)}</td>
                    <td class="num">${fINR(u.cm1, 1)}</td>
                    <td class="num" style="color:${u.cm2 >= 0 ? "var(--accent)" : "var(--alert)"}">${fINR(u.cm2, 1)}</td>
                    <td class="num">${u.ltvCac.toFixed(2)}×</td>
                    <td class="num">${fINR(u.maxCac3x, 0)}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
          <p class="card-note">Note: All standalone SKUs yield negative Day-1 CM2 at BMK002 pure Cold Meta CAC (${fINR(ue.coldCac, 0)}); PRC003 Duo is mandatory for cold ad prospecting.</p>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Cross-Phase Evidence &amp; Competitive Snapshot</h3>
            ${badgeHtml("Observed Facts")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Dimension</th><th>Verified Observation</th><th>Status / Action</th></tr></thead>
              <tbody>
                <tr><td><strong>Clinical Demand Signal</strong></td><td><strong>88.7%</strong> of Indian derms cite daily exfoliation for acne-prone skin; <strong>63.2%</strong> micro-dosed SA (CosmoDerma n=106)</td><td>${badgeHtml("Verified SRC020")}</td></tr>
                <tr><td><strong>Competitor Whitespace</strong></td><td>Only <strong>2</strong> SA body sprays (Fixderma ₹514, Love Co ₹449, vol-wt ₹4.82/ml) vs <strong>151,483</strong> Wash reviews (70.5× gap)</td><td>${badgeHtml("Live Observed")}</td></tr>
                <tr><td><strong>Minimalist Owned Asset</strong></td><td><strong>9,843</strong> existing body-care reviews (Wash 3,363 + Lotion 4,004 + HOCl Spray 2,476)</td><td>${badgeHtml("Verified COMP001-003")}</td></tr>
                <tr><td><strong>Primary Consumer &amp; Ad Data</strong></td><td>Survey <code>0/420</code> · Reviews <code>0/100</code> · Trends <code>0/12</code> · Smoke Test <code>₹0/₹20k</code></td><td>${badgeHtml("Pending Primary Data")}</td></tr>
              </tbody>
            </table>
          </div>
          <p class="card-note">Minimalist entity benchmark (FIN001-004, FY26): Operating Rev ₹690.2 Cr, Ad Spend 34.0%, Reported EBITDA 5.8%.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row">
          <h3 class="card-title">Pro-Forma Revenue &amp; Cash EBITDA Trajectory (M1–M${state.horizon}: Base Solo ₹549 vs. Base Hybrid 70/30)</h3>
          ${badgeHtml("Pro-Forma Scenario")}
        </div>
        <div class="chart-box">
          ${svgLineChart({
            series: pnl.series.map((r, i) => ({ m: r.m, baseCum: r.cum, hybCum: pnlHyb.series[i].cum, baseRev: r.netRev })),
            lines: [
              { key: "baseRev", label: "Base ₹549 Net Ex-GST Rev", color: "#0284c7" },
              { key: "baseCum", label: "Base Solo Cumul. EBITDA", color: "#b45309", dash: "4 3" },
              { key: "hybCum", label: "Base Hybrid 70/30 Cumul. EBITDA", color: "#0f766e" }
            ],
            yFmt: fLakhs, yUnit: "INR Lakhs (Ex-GST)", zeroLine: true
          })}
        </div>
      </div>
    `;
  }

  // Page 2: Market Analysis (Reconciled MKT006-008, TAM/SAM/SOM & 12-Term Google Trends CSV Workflow)
  function renderMarket() {
    const recAll = D.market_reconciliation || [];
    let recs = recAll.slice();
    if (state.marketScope === "Retained") recs = recs.filter((r) => String(r["Mandatory Classification"]).toLowerCase().includes("primary"));
    else if (state.marketScope === "Clinical") recs = recs.filter((r) => String(r["Record_ID"]).includes("MKT004") || String(r["Record_ID"]).includes("MKT005") || String(r["Record_ID"]).includes("MKT002"));
    else if (state.marketScope === "ExcludedPending") recs = recs.filter((r) => String(r["Mandatory Classification"]).toLowerCase().includes("exclude") || String(r["Mandatory Classification"]).toLowerCase().includes("pending"));

    const fxKeyMap = {
      FY26: { label: "RBI/FBIL FY26 Avg (₹88.31/USD)", col: "FY26 INR Cr (₹88.3071)" },
      FY25: { label: "RBI/FBIL FY25 Avg (₹84.58/USD)", col: "FY25 INR Cr (₹84.5756)" },
      WB88: { label: "Workbook Assumed (₹88.00/USD)", col: "Workbook INR (₹88)" }
    };
    const fxSel = fxKeyMap[state.fxBasis] || fxKeyMap.FY26;

    const samScKey = state.scenario === "Conservative" ? "Conservative" : (state.scenario === "Optimistic" ? "Optimistic" : "Base Scenario");
    const samRows = D.tam_sam_som ? D.tam_sam_som.sam : [];
    const pathARes = samRows.find((r) => String(r["SAM Component / Assumption Parameter"]).includes("Path A Result"));
    const pathBRes = samRows.find((r) => String(r["SAM Component / Assumption Parameter"]).includes("Path B Result"));
    const somRows = D.tam_sam_som ? D.tam_sam_som.som : [];
    const somRec = somRows.find((r) => String(r["Achievable SOM Scenario"]).includes("Base Hybrid")) || somRows[3];

    const gtImp = state.trendsImport;
    const isVerifiedTrends = gtImp.state === "verified_imported" && gtImp.rows.length > 0;
    const gtSummaryByKw = {};
    if (isVerifiedTrends) {
      gtImp.rows.forEach((r) => {
        if (!gtSummaryByKw[r.keyword]) gtSummaryByKw[r.keyword] = { count: 0, sum: 0, max: -1, latestDt: "", latestVal: null };
        const g = gtSummaryByKw[r.keyword];
        g.count++; g.sum += r.interest_index; g.max = Math.max(g.max, r.interest_index);
        if (r.date >= g.latestDt) { g.latestDt = r.date; g.latestVal = r.interest_index; }
      });
    }

    // Build Trends SVG only if genuine imported CSV timeseries rows exist
    let trendsChartHtml = `
      <div class="empty-state" style="margin-bottom:14px">
        <h4>Google Trends Data Unavailable — Retained as N/A (HTTP 429 API Block Re-Verified 2026-12-05)</h4>
        <p><strong>No CSV supplied:</strong> All <code>12</code> keywords (<code>GTR001–GTR012</code>: 9 newly required + 3 legacy preserved) retain <code>N/A</code>. Zero synthetic seasonal curves or fabricated search volumes are plotted. Upload exported <code>multiTimeline.csv</code> / <code>geoMap.csv</code> below to unlock verified relative 0–100 charts.</p>
      </div>
    `;
    if (isVerifiedTrends) {
      const tsRows = gtImp.rows.filter((r) => r.date !== "ALL_PERIODS_5Y");
      const dates = [...new Set(tsRows.map((r) => r.date))].sort();
      const kws = [...new Set(tsRows.map((r) => r.keyword))].slice(0, 5);
      const pal = ["#0f766e", "#0284c7", "#b45309", "#b91c1c", "#475569"];
      if (dates.length > 1 && kws.length > 0) {
        const series = dates.map((d) => {
          const obj = { d };
          kws.forEach((k) => {
            const m = tsRows.find((x) => x.date === d && x.keyword === k);
            obj[k] = m ? m.interest_index : 0;
          });
          return obj;
        });
        trendsChartHtml = `
          <div class="callout callout-ok"><strong>Verified Imported Trends Data (${esc(gtImp.filename)}):</strong> Validated <code>${gtImp.rows.length}</code> rows across <code>${kws.length}</code> keywords (strictly relative 0–100 indices — NEVER search volumes). Warnings: <code>${gtImp.warnings.length}</code>.</div>
          <div class="chart-box">${svgLineChart({ xKey: "d", series, lines: kws.map((k, idx) => ({ key: k, label: k, color: pal[idx % pal.length] })), yFmt: (v) => v.toFixed(0), yUnit: "Relative Index (0–100)", height: 225 })}</div>
        `;
      }
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">2. Market Reconciliation, TAM / SAM / SOM &amp; Google Trends</h1>
          <p class="page-subtitle">Resolves MKT006–MKT008 4.45× variance without averaging, restores SRC002/MKT002 URLs, separates TAM/SAM/SOM &amp; enforces 3-state Trends governance.</p>
        </div>
        <div class="inline-filters">
          <label class="filter-label" for="mkt-scope">Reconciliation Scope:</label>
          <select id="mkt-scope" class="ctrl-select">
            <option value="All" ${state.marketScope === "All" ? "selected" : ""}>All 9 Reconciled Rows</option>
            <option value="Retained" ${state.marketScope === "Retained" ? "selected" : ""}>Primary Retained Only (MKT007 + SRC029)</option>
            <option value="Clinical" ${state.marketScope === "Clinical" ? "selected" : ""}>Clinical &amp; Online Channel (MKT002/004/005)</option>
            <option value="ExcludedPending" ${state.marketScope === "ExcludedPending" ? "selected" : ""}>Excluded &amp; Pending (MKT001/006/008)</option>
          </select>
          <label class="filter-label" for="mkt-fx">FX Rate:</label>
          <select id="mkt-fx" class="ctrl-select">
            <option value="FY26" ${state.fxBasis === "FY26" ? "selected" : ""}>RBI/FBIL FY26 Avg (₹88.31)</option>
            <option value="FY25" ${state.fxBasis === "FY25" ? "selected" : ""}>RBI/FBIL FY25 Avg (₹84.58)</option>
            <option value="WB88" ${state.fxBasis === "WB88" ? "selected" : ""}>Workbook Assumed (₹88.00)</option>
          </select>
        </div>
      </div>

      <div class="callout callout-alert">
        <strong>Market Validation Ruling — NOT VALIDATED AT SPRAY LEVEL:</strong> MKT006 (<code>$1.17B / 3.87%</code>) is <strong>excluded</strong> after live <code>SRC003</code> inspection showed <code>$0.74B (2026) @ 7.80%</code> matching EMR MKT007 (<code>$686.62M 2025</code>) within <code>&lt;0.1%</code>. Conflicting estimates (incl. MKT008 <code>$263M / 16.5%</code>) are <strong>never averaged</strong>; SAM remains scenario-dependent pending primary fieldwork.
      </div>

      <div class="grid-3">
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">TAM · Body Lotion &amp; Clinical</span>${badgeHtml("Retain Primary Estimate")}</div>
          <div class="kpi-val">${fCr(6063)} / ${fCr(5900)}</div>
          <div class="kpi-foot"><strong>[SOURCED]</strong> EMR MKT007 CY25 (₹5,807–₹6,063 Cr @ RBI FX, 7.80%) + MarkNtel Live $0.74B CY26 + 1Lattice MKT005 (HTTP 200).</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">SAM (${esc(state.scenario)}) · Active Body-Acne</span>${badgeHtml("NOT VALIDATED")}</div>
          <div class="kpi-val" style="color:var(--warn)">${pathARes ? `₹${fNum(pathARes[samScKey], 1)} Cr` : "N/A"} <span style="font-size:13px;color:var(--ink-muted)">(${pathBRes ? `Lotion Chk ₹${fNum(pathBRes[samScKey], 1)} Cr` : ""})</span></div>
          <div class="kpi-foot"><strong>[SCENARIO ASSUMPTION]</strong> Uses sourced 20%–35% online share (SRC002) × unverified body% &amp; concern% splits.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">SOM · Y1 Base Hybrid (70/30)</span>${badgeHtml("Operational Model")}</div>
          <div class="kpi-val pos">₹1.33 Cr <span style="font-size:13px;color:var(--ink-muted)">(₹132.52L)</span></div>
          <div class="kpi-foot"><strong>27,407</strong> net orders (<strong>30,221</strong> gross cap @ 90.69%), ₹57.6L mktg, +₹5.35L EBITDA (<strong>1.56%</strong> of Base Clinical SAM).</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Reconciled Market Scale Comparison (${esc(fxSel.label)})</h3>
            ${badgeHtml("Do Not Average Conflicting Estimates")}
          </div>
          <div class="chart-box">
            ${svgHorizBars({
              labelW: 230,
              rows: recs.map((r) => {
                const v = r[fxSel.col];
                const cls = String(r["Mandatory Classification"] || "");
                const col = cls.includes("Exclude") ? "#b91c1c" : (cls.includes("Pending") ? "#b45309" : (cls.includes("Primary") ? "#0f766e" : "#0284c7"));
                return {
                  label: `${r.Record_ID}`,
                  val: v,
                  color: col,
                  tip: `${r.Record_ID}: ₹${fNum(v, 1)} Cr | ${cls} | CAGR: ${r["Published CAGR"] != null ? fPct(r["Published CAGR"], 2) : "N/A"}`
                };
              }),
              fmt: (v) => `₹${fNum(v, 0)} Cr`, unitLabel: `Converted Market Size (INR Crore · ${fxSel.label})`
            })}
          </div>
          <p class="card-note">Color key: Teal = Retained Primary | Blue = Contextual | Amber = Pending Verification (MKT008 PR) | Red = Excluded (MKT006 Mismatch / MKT001 Macro).</p>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">SAM Parametric Scenario Model &amp; SOM Operational Plan</h3>
            ${badgeHtml("Scenario Only — NOT Validated")}
          </div>
          <div class="table-wrap" style="margin-bottom:12px">
            <table>
              <thead><tr><th>SAM Funnel Layer (${esc(state.scenario)})</th><th class="num">Cons</th><th class="num">Base</th><th class="num">Opt</th><th>Source Basis</th></tr></thead>
              <tbody>
                ${samRows.map((r) => {
                  const nm = r["SAM Component / Assumption Parameter"];
                  const isPct = String(nm).includes("(%)");
                  const isTot = String(nm).includes("Result");
                  const fmt = (val) => isPct ? `${(Number(val) * 100).toFixed(1)}%` : `₹${fNum(val, 1)} Cr`;
                  return `<tr class="${isTot ? "row-hilite" : ""}">
                    <td><strong>${esc(nm)}</strong></td>
                    <td class="num">${fmt(r["Conservative"])}</td>
                    <td class="num">${fmt(r["Base Scenario"])}</td>
                    <td class="num">${fmt(r["Optimistic"])}</td>
                    <td>${badgeHtml(r["Sourced vs. Assumption Tag"])}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>SOM Horizon Plan</th><th class="num">Net Ord</th><th class="num">Gross Cap</th><th class="num">Net Rev (Ex-GST)</th><th>Mktg &amp; Economic Gate</th></tr></thead>
              <tbody>
                ${somRows.map((s) => `<tr class="${String(s["Achievable SOM Scenario"]).includes("[REC]") ? "row-hilite" : ""}">
                  <td><strong>${esc(s["Achievable SOM Scenario"])}</strong></td>
                  <td class="num">${fNum(s["Delivered Orders"])}</td>
                  <td class="num">${fNum(s["Gross Shipped Cap (@90.69%)"])}</td>
                  <td class="num"><strong>₹${Number(s["SOM (₹ Crore)"]).toFixed(2)} Cr</strong> (₹${Number(s["Net Ex-GST Rev (₹L)"]).toFixed(1)}L)</td>
                  <td>${esc(s["Operational Economics & Capacity Gate"])}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div class="card-title-row">
          <h3 class="card-title">MKT006–MKT008 &amp; Clinical Source Reconciliation Ledger (Zero Averaging)</h3>
          ${badgeHtml("Part B Audited 2026-12-05")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Record ID</th><th>Publisher &amp; Verification Status</th><th>Base / Yr</th><th class="num">Orig Value</th><th class="num">CAGR</th><th class="num">INR Cr (${esc(state.fxBasis)})</th><th>Mandatory Classification</th><th>Discrepancy Root Cause</th></tr></thead>
            <tbody>
              ${recs.map((r) => `<tr>
                <td><strong>${esc(r.Record_ID)}</strong></td>
                <td>${esc(r["Publisher & Report Title"])}<br><small style="color:var(--ink-subtle)">${esc(r["Exact URL & HTTP Status"])}</small></td>
                <td>${esc(r["Base / Forecast Yr"])}</td>
                <td class="num">${esc(r["Orig Curr"])} ${fNum(r["Base Value ($M / Cr)"], r["Orig Curr"] === "USD" ? 2 : 0)}${r["Orig Curr"] === "USD" ? "M" : " Cr"}</td>
                <td class="num">${r["Published CAGR"] != null ? fPct(r["Published CAGR"], 2) : "N/A"}</td>
                <td class="num"><strong>₹${fNum(r[fxSel.col], 1)} Cr</strong></td>
                <td>${badgeHtml(r["Mandatory Classification"])}</td>
                <td>${esc(r["Audit Reconciliation Rationale"])}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div class="card-title-row">
          <h3 class="card-title">Google Trends Manual CSV Workflow &amp; 3-State Epistemic Monitor (12 Supported Terms)</h3>
          ${isVerifiedTrends ? badgeHtml("Verified Imported Trends Data") : badgeHtml("Unavailable Data (HTTP 429 — 0 CSV Rows)")}
        </div>

        <div class="grid-3" style="margin-bottom:14px">
          ${(D.trends_spec ? D.trends_spec.states : []).map((st) => `
            <div class="callout ${st.id === "verified_imported" ? (isVerifiedTrends ? "callout-ok" : "") : (st.id === "unavailable" ? "callout-alert" : "callout-warn")}" style="margin-bottom:0">
              <div style="margin-bottom:4px">${badgeHtml(st.label)}</div>
              <div style="font-size:12px">${esc(st.desc)}</div>
            </div>
          `).join("")}
        </div>

        ${trendsChartHtml}

        <div class="upload-box">
          <div>
            <strong>Import &amp; Validate Official Google Trends CSV (Live In-Browser Check):</strong> Accepts <code>Google_Trends_CSV_Import_Template.csv</code> or native <code>multiTimeline.csv</code> / <code>geoMap.csv</code>. Automatically runs checks <code>VAL01–VAL05</code> (missing dates, duplicates, geography, 0–100 bounds, relative-index lock).
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <input type="file" id="gt-csv-input" accept=".csv" style="font-size:12px"/>
            ${gtImp.filename ? `<button id="gt-csv-reset" class="btn-cli btn-cli-outline" type="button">Reset to N/A</button>` : ""}
          </div>
        </div>
        ${gtImp.errors.length > 0 ? `<div class="callout callout-alert"><strong>Validation Rejected ${gtImp.errors.length} Corrupt Row(s):</strong><br>${gtImp.errors.slice(0, 6).map(esc).join("<br>")}</div>` : ""}

        <div class="grid-2" style="margin-bottom:0">
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Supported Keyword</th><th>Origin &amp; Batch (Anchor: GTR003)</th><th>State</th><th class="num">Relative Index (0–100)</th></tr></thead>
              <tbody>
                ${(D.google_trends_12 || []).map((g) => {
                  const imp = gtSummaryByKw[String(g.keyword).toLowerCase()];
                  return `<tr class="${g.Keyword_ID === "GTR003" ? "row-hilite" : ""}">
                    <td><strong>${esc(g.Keyword_ID)}</strong></td>
                    <td><code>${esc(g.keyword)}</code></td>
                    <td>${esc(g.Prompt_Origin)} · ${esc(g.Anchor_Batch)}</td>
                    <td>${imp ? badgeHtml("Verified Imported") : badgeHtml("Unavailable")}</td>
                    <td class="num">${imp ? `${(imp.sum / imp.count).toFixed(1)} avg (Peak ${imp.max})` : "<strong>N/A</strong>"}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="callout" style="margin-bottom:0;background:var(--surface-alt)">
              <strong>3-Batch Manual Export Instructions (When No CSV Is Supplied):</strong>
              <ol style="margin:6px 0 0 18px;padding:0;font-size:12px;line-height:1.45">
                <li>Open <code>trends.google.com/trends/explore?geo=IN&amp;date=today%205-y</code> (India, Past 5 years, All categories, Web Search).</li>
                <li>Keep <strong><code>salicylic acid body wash</code></strong> first as the shared scaling anchor across 3 comparisons (<code>Batch 1</code>: body acne, back acne, body acne spray, back acne spray; <code>Batch 2</code>: salicylic acid body lotion, strawberry legs, body exfoliation, keratosis pilaris; <code>Batch 3</code>: body bumps, ingrown hair, bacne treatment India).</li>
                <li>Export <code>multiTimeline.csv</code> &amp; <code>geoMap.csv</code>, preserve <code>source_url</code> &amp; <code>extraction_date</code>, and validate via <code>validate_and_import_trends.py</code> or the uploader above. <strong>Never convert 0–100 index into search volume.</strong></li>
              </ol>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Data Dictionary Field</th><th>Mandatory Constraint &amp; Type Rule</th></tr></thead>
                <tbody>
                  ${(D.trends_spec ? D.trends_spec.dictionary_fields : []).map((f) => `<tr>
                    <td><code>${esc(f.field)}</code></td>
                    <td>${esc(f.rule)}</td>
                  </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row">
          <h3 class="card-title">Updated Authoritative Source Register (SRC001–SRC030)</h3>
          ${badgeHtml("SRC002 & MKT002 Restored HTTP 200")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Source Title &amp; Publisher</th><th>Pub Date</th><th>HTTP Check</th><th>Verification</th><th>Resolution Action &amp; URL</th></tr></thead>
            <tbody>
              ${(D.sources || []).map((s) => `<tr>
                <td><strong>${esc(s.Source_ID)}</strong></td>
                <td>${esc(s.Source_Title)} <small style="color:var(--ink-subtle)">(${esc(s.Publisher)})</small></td>
                <td>${esc(s.Pub_Date_ISO || "Undated")}</td>
                <td>${badgeHtml(s.HTTP_Status)}</td>
                <td>${badgeHtml(s.Verification_Status)}</td>
                <td>${esc(s.Gap_Resolution_Action)}${s.URL && String(s.URL).startsWith("http") ? `<br><a href="${esc(s.URL)}" target="_blank" rel="noopener">${esc(s.URL)}</a>` : ""}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Page 3: Competitor Intelligence
  function renderCompetitor() {
    const cats = ["All", ...new Set(D.competitors.map((c) => c.Format_Unit_Group))];
    const brands = ["All", ...new Set(D.competitors.map((c) => c.Brand))];
    let filtered = D.competitors.slice();
    if (state.compCat !== "All") filtered = filtered.filter((c) => c.Format_Unit_Group === state.compCat);
    if (state.compBrand !== "All") filtered = filtered.filter((c) => c.Brand === state.compBrand);

    const mlItems = filtered.filter((c) => c.Sale_per_ml_INR != null);
    // Positioning Scatter Plot SVG
    const W = 680, H = 290, padL = 64, padR = 24, padT = 22, padB = 38;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const allMl = D.competitors.filter((c) => c.Sale_per_ml_INR != null);
    const xMax = 14.8, yMax = 5.1; // log10(reviews+1) up to ~4.85
    const sx = (v) => padL + (v / xMax) * plotW;
    const sy = (cnt) => padT + plotH - ((cnt > 0 ? Math.log10(cnt + 1) : 0.3) / yMax) * plotH;
    let scatBody = "";
    [0, 3, 6, 9, 12, 14].forEach((xv) => {
      scatBody += `<line x1="${sx(xv)}" y1="${padT}" x2="${sx(xv)}" y2="${H - padB}" stroke="#e2e8f0"/><text x="${sx(xv)}" y="${H - 14}" text-anchor="middle" font-size="10.5" fill="#64748b">₹${xv}/ml</text>`;
    });
    [0, 1, 2, 3, 4, 5].forEach((yv) => {
      const y = padT + plotH - (yv / yMax) * plotH;
      const lbl = yv === 0 ? "N/A" : `10^${yv}`;
      scatBody += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0"/><text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${lbl}</text>`;
    });
    // Proposed Zone Box ₹4.49 - ₹5.99/ml
    scatBody += `<rect x="${sx(4.49)}" y="${padT}" width="${sx(5.99) - sx(4.49)}" height="${plotH}" fill="#ecfdf5" opacity="0.85"/><line x1="${sx(6.0)}" y1="${padT}" x2="${sx(6.0)}" y2="${H - padB}" stroke="#b91c1c" stroke-dasharray="4 3" stroke-width="1.4"/>`;
    scatBody += `<text x="${sx(5.92)}" y="${padT + 14}" text-anchor="end" font-size="10" font-weight="700" fill="#0f766e">Target ₹4.5–₹6.0/ml</text>`;
    allMl.forEach((c) => {
      const col = c.Format_Unit_Group.includes("Spray") ? (c.Brand === "Minimalist" ? "#0284c7" : "#0f766e") : (c.Is_Prestige_Outlier === "Yes" ? "#b91c1c" : "#64748b");
      const cx = sx(c.Sale_per_ml_INR), cy = sy(c.Reported_Count || 0);
      const dimmed = !filtered.some((f) => f.Record_ID === c.Record_ID);
      scatBody += `<circle class="tip-el" data-tip="${esc(`${c.Brand} ${c.Product_SKU_Clean}: ₹${c.Sale_per_ml_INR}/ml | Count: ${c.Reported_Count ?? "N/A"} | Rating: ${c.Avg_Star_Rating ?? "N/A"}`)}" cx="${cx}" cy="${cy}" r="${c.Format_Unit_Group.includes("Spray") ? 7 : 5.5}" fill="${col}" opacity="${dimmed ? 0.2 : 0.9}" stroke="#ffffff" stroke-width="1.3"/>`;
      if (!dimmed && (c.Format_Unit_Group.includes("Spray") || c.Is_Prestige_Outlier === "Yes" || c.Record_ID === "COMP001")) {
        const yOff = c.Record_ID === "COMP001" ? -8 : (c.Record_ID === "COMP002" ? 11 : 3);
        scatBody += `<text x="${cx + (cx > W - 150 ? -9 : 9)}" y="${cy + yOff}" text-anchor="${cx > W - 150 ? "end" : "start"}" font-size="10" font-weight="600" fill="#0f172a">${esc(c.Record_ID)}: ${esc(c.Brand)}</text>`;
      }
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">3. Competitor Intelligence — 11 Observations (10 Unique SKUs)</h1>
          <p class="page-subtitle">Strictly separates rinse-off Washes, Leave-On Sprays (ml), and weight-based Lotions (g).</p>
        </div>
        <div class="inline-filters">
          <label class="filter-label" for="cmp-cat">Format:</label>
          <select id="cmp-cat" class="ctrl-select">${cats.map((v) => `<option value="${esc(v)}" ${state.compCat === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>
          <label class="filter-label" for="cmp-brand">Brand:</label>
          <select id="cmp-brand" class="ctrl-select">${brands.map((v) => `<option value="${esc(v)}" ${state.compBrand === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Unit Price Comparison (₹/ml — Excludes 180 g Lotion)</h3>
            ${badgeHtml("Comparable ml Only")}
          </div>
          <div class="chart-box">
            ${mlItems.length ? svgHorizBars({
              labelW: 215,
              rows: mlItems.map((c) => ({
                label: `${c.Record_ID} ${c.Brand.slice(0, 12)} (${c.Pack_Size}ml)`,
                val: c.Sale_per_ml_INR,
                color: c.Format_Unit_Group.includes("Spray") ? (c.Brand === "Minimalist" ? "#0284c7" : "#0f766e") : (c.Is_Prestige_Outlier === "Yes" ? "#b91c1c" : "#94a3b8"),
                tip: `${c.Brand} ${c.Product_SKU_Clean}: Sale ₹${c.Sale_Price_INR} (₹${c.Sale_per_ml_INR}/ml) | Actives: ${c.Disclosed_Actives_Original}`
              })),
              fmt: (v) => `₹${Number(v).toFixed(2)}`, unitLabel: "Sale Price per ml (INR/ml)"
            }) : `<div class="empty-state"><h4>Weight-Based SKU Selected (180 g)</h4><p>COMP003 is sold by grams (₹1.49/g) and is never combined into ml charts.</p></div>`}
          </div>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Positioning Matrix (Sale ₹/ml vs. Log10 Social Proof)</h3>
            ${badgeHtml("ASM006 Ceiling ₹6/ml")}
          </div>
          <div class="chart-box"><svg viewBox="0 0 ${W} ${H}" role="img">${scatBody}</svg></div>
          <p class="card-note">Gaps: Only 1 disclosed 2% SA spray (Fixderma COMP007, 4.4★, 2,127 ratings); The Love Co hides SA%. Internal risk: Minimalist HOCl Spray sells at ₹1.80/ml (200 ml).</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="card-title-row">
          <h3 class="card-title">Category Pricing Benchmarks (Min / Median / Mean / Vol-Weighted ₹/ml)</h3>
          ${badgeHtml("Deduplicated")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Comparable Format Group</th><th class="num">SKUs (Uniq)</th><th class="num">Sale Min–Max</th><th class="num">Sale Mean / Med</th><th class="num">Mean Disc</th><th class="num">Mean ₹/ml</th><th class="num">Vol-Wt ₹/ml</th><th class="num">Reviews/Ratings</th></tr></thead>
            <tbody>
              ${D.competitor_stats.map((s) => `<tr class="${String(s.Comparable_Category).includes("SA-Only Dedup") ? "row-hilite" : ""}">
                <td><strong>${esc(s.Comparable_Category)}</strong></td>
                <td class="num">${s.SKU_Rows} (${s.Unique_Parent_SKUs})</td>
                <td class="num">${fINR(s.Min_Sale_INR)}–${fINR(s.Max_Sale_INR)}</td>
                <td class="num">${fINR(s.Mean_Sale_INR, 1)} / ${fINR(s.Median_Sale_INR, 1)}</td>
                <td class="num">${fPct(s.Mean_Discount_Pct)}</td>
                <td class="num">${s.Simple_Mean_Sale_per_ml != null ? fINR(s.Simple_Mean_Sale_per_ml, 2) : (s.Sale_per_g_INR != null ? `₹${s.Sale_per_g_INR}/g` : "N/A")}</td>
                <td class="num">${s.Vol_Weighted_Sale_per_ml != null ? fINR(s.Vol_Weighted_Sale_per_ml, 2) : "N/A"}</td>
                <td class="num">${(s.Reported_Review_or_Rating_Sum != null && s.Reported_Review_or_Rating_Sum > 0) ? fNum(s.Reported_Review_or_Rating_Sum) : "N/A"}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row">
          <h3 class="card-title">Complete Competitor &amp; Ingredient Table (${filtered.length} Shown)</h3>
          ${badgeHtml("Missing Values = N/A")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Brand &amp; Product</th><th>Format</th><th class="num">Pack</th><th class="num">MRP / Sale</th><th class="num">Unit Rate</th><th>Disclosed Actives</th><th class="num">Count / Rating</th><th>Source</th></tr></thead>
            <tbody>
              ${filtered.map((c) => `<tr>
                <td><strong>${esc(c.Record_ID)}</strong></td>
                <td>${esc(c.Brand)} · ${esc(c.Product_SKU_Clean)}</td>
                <td>${esc(c.Format_Unit_Group)}</td>
                <td class="num">${c.Pack_Size} ${esc(c.Pack_Unit)}</td>
                <td class="num">${fINR(c.MRP_INR)} / <strong>${fINR(c.Sale_Price_INR)}</strong></td>
                <td class="num">${c.Sale_per_ml_INR != null ? `₹${c.Sale_per_ml_INR.toFixed(2)}/ml` : (c.Sale_per_g_INR != null ? `₹${c.Sale_per_g_INR.toFixed(2)}/g` : "N/A")}</td>
                <td>${esc(c.Disclosed_Actives_Original)}</td>
                <td class="num">${c.Reported_Count != null ? fNum(c.Reported_Count) : "N/A"} · ${c.Avg_Star_Rating != null ? `${c.Avg_Star_Rating}★` : "N/A"}</td>
                <td>${esc(c.Platform)} (${esc(c.Source_ID)})</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Page 4: Customer Insights
  function renderCustomer() {
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">4. Customer Insights — Sentiment, Pain Points, Segmentation &amp; Personas</h1>
          <p class="page-subtitle">Strictly separates empty primary fieldwork (0/100 reviews, 0/420 survey) from unverified R&amp;D hypotheses &amp; secondary drivers.</p>
        </div>
        <div>${badgeHtml("Primary Fieldwork Pending")}</div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Review Sentiment (REV001–100)</span>${badgeHtml("Pending")}</div>
          <div class="kpi-val">0 / 100</div>
          <div class="kpi-foot">Retail sites blocked scraping; VADER + TF-IDF + 8-topic NLP pipeline ready. Zero synthetic text.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Primary Survey (SUR001–420)</span>${badgeHtml("Pending")}</div>
          <div class="kpi-val">0 / 420</div>
          <div class="kpi-foot">Missing schema cols: Occupation, Texture_Preference, Purchase_Motivation (add before launch).</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Cochran / Per-Cell Precision</span>${badgeHtml("Statistical Audit")}</div>
          <div class="kpi-val">±8.3 pp</div>
          <div class="kpi-foot">At n=140/cell (80% power MDE = 16.7 pp). Over-recruit ~500 gross for 15% attention attrition.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Empirical Personas (K-Means K=3)</span>${badgeHtml("Pending")}</div>
          <div class="kpi-val">3 Slots Ready</div>
          <div class="kpi-foot">Clusters held strictly Pending until valid respondents &gt;= Cochran n=385 target.</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Secondary India Skincare Purchase &amp; Discovery Drivers</h3>
            ${badgeHtml("Partially Verified SRC022/023")}
          </div>
          <div class="chart-box">
            ${svgHorizBars({
              labelW: 215, maxVal: 108,
              rows: D.consumer_drivers.map((d) => ({
                label: d.Buying_or_Discovery_Driver,
                val: ((d.Derm_Led_Survey_Pct != null ? d.Derm_Led_Survey_Pct : d.Hercules_Study_Pct) * 100),
                color: d.Driver_ID === "BEN_S6" ? "#b91c1c" : (d.Driver_ID === "BEN_S4" ? "#b45309" : "#0f766e"),
                tip: `${d.Buying_or_Discovery_Driver} | Derm-Led: ${d.Derm_Led_Survey_Pct != null ? fPct(d.Derm_Led_Survey_Pct, 0) : "N/A"} | Hercules: ${d.Hercules_Study_Pct != null ? fPct(d.Hercules_Study_Pct, 0) : "N/A"}`
              })),
              fmt: (v) => `${v.toFixed(0)}%`, unitLabel: "Reported Share (%) — Sample n Undisclosed in Secondary Records"
            })}
          </div>
          <p class="card-note">Note: Derm-Led Survey (SRC022) &amp; Hercules Shopper Study (SRC023) plotted; 40–54% social discovery yields only 2–8% direct influencer purchase attribution vs 36–56% Derm Advice &amp; 100% review checking.</p>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Customer Pain Points vs. Unverified Product Hypotheses (HYP001–005)</h3>
            ${badgeHtml("Zero Observed Complaints Yet")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Topic</th><th>Unverified Hypothesis Statement</th><th>Validation Required</th></tr></thead>
              <tbody>
                ${D.hypotheses.map((h) => `<tr>
                  <td><strong>${esc(h.Hypothesis_ID)}</strong></td>
                  <td>${esc(h.Topic)}</td>
                  <td>${esc(h.Hypothesis_or_Target_Statement)}</td>
                  <td>${esc(h.Validation_Method)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <p class="card-note">Guardrail: HYP001–005 reflect R&amp;D targets and hypotheses—they are NOT verified customer complaints from reviews.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row">
          <h3 class="card-title">Three Customer Personas &amp; Statistical Power Readiness Matrix</h3>
          ${badgeHtml("No Fabricated Personas")}
        </div>
        <div class="grid-3" style="margin-bottom:14px">
          ${[1, 2, 3].map((k) => `<div class="empty-state">
            <h4>Persona ${k} (K-Means Cluster ${k - 1}) — Pending Data</h4>
            <p>Will profile modal <code>Age_Band</code>, <code>City_Tier</code>, <code>Primary_Concern</code>, <code>Current_Routine</code>, median <code>Purchase_Freq_Days</code>, <code>Q10–Q12</code> &amp; price choice share once Survey_Raw &gt;= 385 valid completes.</p>
          </div>`).join("")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Survey Sample Scenario</th><th class="num">Valid Overall n</th><th class="num">Per-Cell n</th><th class="num">Overall 95% MoE</th><th class="num">Per-Cell 95% MoE</th><th class="num">80% Power MDE</th><th>Statistical Note</th></tr></thead>
            <tbody>
              ${D.survey_power.map((sp) => `<tr>
                <td><strong>${esc(sp.Scenario)}</strong></td>
                <td class="num">${sp.Valid_Overall_n}</td>
                <td class="num">${sp.Per_Cell_n ?? "N/A"}</td>
                <td class="num">${sp.Worst_Case_Overall_MoE_95CI != null ? `±${fPct(sp.Worst_Case_Overall_MoE_95CI)}` : "N/A"}</td>
                <td class="num">${sp.Worst_Case_Per_Cell_MoE_95CI != null ? `±${fPct(sp.Worst_Case_Per_Cell_MoE_95CI)}` : "N/A"}</td>
                <td class="num">${sp.Approx_80pct_Power_MDE_vs_Cell != null ? `${(sp.Approx_80pct_Power_MDE_vs_Cell * 100).toFixed(1)} pp` : "N/A"}</td>
                <td>${esc(sp.Statistical_Note)}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Page 5: Pricing Intelligence
  function renderPricing() {
    const sb = state.sandbox;
    // Live Sandbox calculation on selected SKU MRP
    const isDuo = state.sku.includes("Duo");
    const mrp = isDuo ? 898 : Number(state.sku.replace(/[^0-9]/g, ""));
    const inv = isDuo ? 749 : mrp * (1 - SC_PARAMS[state.scenario].disc);
    const netRev = inv / 1.18;
    const delivRate = 1 - sb.fail / 100;
    const p = SC_PARAMS[state.scenario];
    const rtoRatio = 0.785; // Base proportion of non-retained that is COD RTO
    const rtoSh = (sb.fail / 100) * rtoRatio;
    const retSh = (sb.fail / 100) * (1 - rtoRatio);
    const fwdAlloc = p.fwd / delivRate;
    const rtoLoss = ((sb.fail / 100) * p.rev + (rtoSh * p.dmg + retSh) * sb.cogs) / delivRate;
    const pgCod = (1 - p.cod) * inv * p.pg + p.cod * p.codFee;
    const sbCM1 = netRev - sb.cogs - fwdAlloc - rtoLoss - pgCod;
    const sbCM2 = sbCM1 - sb.cac;
    const sbLtvCm = sbCM1 + (sb.orders12m - 1) * (sbCM1 - p.crmRep);
    const sbLtvCac = sbLtvCm / sb.cac;
    const sbMaxCpc2 = (sbCM1 * delivRate) * 0.02;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">5. Pricing Intelligence — ₹499 vs. ₹549 vs. ₹599 &amp; Sensitivity Sandbox</h1>
          <p class="page-subtitle">Monadic WTP choice shares remain Pending (0/420); interactive sandbox stress-tests unit viability across cost &amp; CAC assumptions.</p>
        </div>
        <div>${badgeHtml("₹549–₹599 Viable Range")}</div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div class="card-title-row">
          <h3 class="card-title">Interactive Price Sensitivity Sandbox (${esc(state.sku)} · ${esc(state.scenario)} Promo/Tax)</h3>
          ${badgeHtml("Live Sliders")}
        </div>
        <div class="slider-grid">
          <div class="slider-box">
            <label><span>Landed COGS</span><strong id="lbl-cogs">₹${sb.cogs}</strong></label>
            <input id="sl-cogs" type="range" min="60" max="140" step="2" value="${sb.cogs}" />
          </div>
          <div class="slider-box">
            <label><span>Delivered CAC</span><strong id="lbl-cac">₹${sb.cac}</strong></label>
            <input id="sl-cac" type="range" min="100" max="750" step="5" value="${sb.cac}" />
          </div>
          <div class="slider-box">
            <label><span>RTO + Return Fail %</span><strong id="lbl-fail">${sb.fail.toFixed(1)}%</strong></label>
            <input id="sl-fail" type="range" min="4" max="20" step="0.5" value="${sb.fail}" />
          </div>
          <div class="slider-box">
            <label><span>12M Orders / Buyer</span><strong id="lbl-ord">${sb.orders12m.toFixed(2)}×</strong></label>
            <input id="sl-ord" type="range" min="1.0" max="3.0" step="0.05" value="${sb.orders12m}" />
          </div>
        </div>
        <div class="kpi-grid" style="margin-bottom:0">
          <div class="kpi-card"><div class="kpi-name">Sandbox CM1 (Pre-CAC)</div><div id="sb-cm1" class="kpi-val ${sbCM1 > 0 ? "pos" : "neg"}">${fINR(sbCM1, 1)}</div><div class="kpi-foot">${fPct(sbCM1 / netRev)} of Net Ex-GST Rev</div></div>
          <div class="kpi-card"><div class="kpi-name">Sandbox 1st-Order CM2</div><div id="sb-cm2" class="kpi-val ${sbCM2 >= 0 ? "pos" : "neg"}">${fINR(sbCM2, 1)}</div><div class="kpi-foot">After ₹${sb.cac} Delivered CAC</div></div>
          <div class="kpi-card"><div class="kpi-name">Sandbox 12M LTV : CAC</div><div id="sb-ltv" class="kpi-val ${sbLtvCac >= 1.5 ? "pos" : (sbLtvCac < 1 ? "neg" : "")}">${sbLtvCac.toFixed(2)}×</div><div class="kpi-foot">12M LTV CM = ${fINR(sbLtvCm, 1)}</div></div>
          <div class="kpi-card"><div class="kpi-name">Max Allowable CPC @ 2% CVR</div><div id="sb-cpc" class="kpi-val">${fINR(sbMaxCpc2, 2)}</div><div class="kpi-foot">1st-Order Break-Even CPC</div></div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Monadic WTP Tracker &amp; Pre-Registered Rules</h3>
            ${badgeHtml("0 / 420 Pending")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Cell ID</th><th>Monadic Cell</th><th class="num">MRP</th><th class="num">Target n</th><th class="num">Valid n</th><th>Share</th><th>Decision Rule</th></tr></thead>
              <tbody>
                ${D.wtp_tracker.map((w) => `<tr>
                  <td><strong>${esc(w.Price_Cell_ID)}</strong></td>
                  <td>${esc(w.Monadic_Price_Cell)}</td>
                  <td class="num">${w.Tested_Price_INR ? fINR(w.Tested_Price_INR) : "All"}</td>
                  <td class="num">${w.Target_Cell_n}</td>
                  <td class="num">${w.Valid_Exposed_n}</td>
                  <td>${badgeHtml("Pending")}</td>
                  <td>${esc(w["Explicit_Decision_Rule_&_Design_Note"])}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <p class="card-note">Note: Stated survey WTP measures hypothetical preference, NOT real checkout behavior; Cell B (₹549) is absent from the ₹20k paid smoke test.</p>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">One-Way Tornado Sensitivity (±20% Swing @ Base ₹549)</h3>
            ${badgeHtml("Base Profit ₹93/Buyer")}
          </div>
          <div class="chart-box">
            ${svgHorizBars({
              labelW: 215,
              rows: [...D.sens_tornado].sort((a, b) => b["Abs Swing Range (₹)"] - a["Abs Swing Range (₹)"]).map((t) => ({
                label: t["Sensitivity Driver (±20%)"],
                val: t["Abs Swing Range (₹)"],
                color: t["Abs Swing Range (₹)"] > 200 ? "#0f766e" : (t["Abs Swing Range (₹)"] > 90 ? "#0284c7" : "#64748b"),
                tip: `${t["Sensitivity Driver (±20%)"]}: Low ${fINR(t["-20% Cohort Profit (₹)"], 1)} to High ${fINR(t["+20% Cohort Profit (₹)"], 1)}`
              })),
              fmt: (v) => `₹${fNum(v, 0)}`, unitLabel: "Total Absolute Swing in 12M Net Cohort Profit per Customer (₹)"
            })}
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row"><h3 class="card-title">CM1 (₹) Matrix: Selling MRP × Landed COGS (Base)</h3>${badgeHtml("Formula Matrix")}</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>MRP \\ COGS</th><th class="num">₹60</th><th class="num">₹75</th><th class="num">₹90 (Base)</th><th class="num">₹110</th><th class="num">₹130</th></tr></thead>
              <tbody>
                ${D.sens_mrp_cogs.map((r) => `<tr class="${r["MRP \\ Landed COGS (₹)"] === 549 ? "row-hilite" : ""}">
                  <td><strong>${fINR(r["MRP \\ Landed COGS (₹)"])}</strong></td>
                  <td class="num">${fINR(r["60"], 1)}</td><td class="num">${fINR(r["75"], 1)}</td>
                  <td class="num"><strong>${fINR(r["90"], 1)}</strong></td><td class="num">${fINR(r["110"], 1)}</td><td class="num">${fINR(r["130"], 1)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-title-row"><h3 class="card-title">12M LTV:CAC Matrix: Delivered CAC × Total Fail Rate (@ ₹549 Base)</h3>${badgeHtml("BMK002 Stress")}</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>CAC \\ Fail %</th><th class="num">4.0%</th><th class="num">7.0%</th><th class="num">9.31% (Base)</th><th class="num">14.0%</th><th class="num">18.0%</th></tr></thead>
              <tbody>
                ${D.sens_cac_fail.map((r) => `<tr class="${Math.abs(r["Delivered CAC \\ Fail Rate %"] - 261.27) < 1 ? "row-hilite" : ""}">
                  <td><strong>${fINR(r["Delivered CAC \\ Fail Rate %"], 0)}</strong></td>
                  <td class="num">${Number(r["0.04"]).toFixed(2)}×</td><td class="num">${Number(r["0.07"]).toFixed(2)}×</td>
                  <td class="num"><strong>${Number(r["0.0931"]).toFixed(2)}×</strong></td><td class="num">${Number(r["0.14"]).toFixed(2)}×</td><td class="num">${Number(r["0.18"]).toFixed(2)}×</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // Page 6: Financial Performance
  function renderFinancial() {
    const ue = calcUE(state.scenario, state.sku);
    let pnlKey = state.scenario === "Base" ? (state.pnlMode === "Hybrid" ? "Base_Hybrid_70_30" : "Base_Solo_549") : (state.scenario === "Conservative" ? "Conservative_Solo_549" : "Optimistic_Solo_549");
    const pnl = sliceMonthlyPnl(pnlKey, state.horizon);

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">6. Financial Performance — Unit Margin, Cash J-Curve &amp; Break-Even</h1>
          <p class="page-subtitle">Strictly excludes 18% GST and ₹99 refundable escrow from Net Revenue. Unverified COGS/volumes flagged as Scenario Assumptions.</p>
        </div>
        <div class="inline-filters">
          <label class="filter-label" for="fin-mode">P&amp;L Track:</label>
          <select id="fin-mode" class="ctrl-select">
            <option value="Scenario" ${state.pnlMode === "Scenario" ? "selected" : ""}>${esc(state.scenario)} Solo ₹549</option>
            <option value="Hybrid" ${state.pnlMode === "Hybrid" ? "selected" : ""}>Base Hybrid (70% ₹549 + 30% ₹749 Duo)</option>
          </select>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">M1–M${state.horizon} Net Ex-GST Rev</span>${badgeHtml("Pro-Forma")}</div>
          <div class="kpi-val">${fLakhs(pnl.totals.netRev)}</div>
          <div class="kpi-foot">${fNum(pnl.totals.totOrd, 0)} Orders | GST Excluded: ${fLakhs(pnl.totals.gst)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">M1–M${state.horizon} CM1 Pre-CAC</span>${badgeHtml("Pro-Forma")}</div>
          <div class="kpi-val pos">${fLakhs(pnl.totals.cm1)}</div>
          <div class="kpi-foot">${fPct(pnl.totals.cm1 / pnl.totals.netRev)} of Net Revenue (Gross Profit &gt; CM1 &gt; CM2)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">M1–M${state.horizon} Operating EBITDA</span>${badgeHtml("Pro-Forma")}</div>
          <div class="kpi-val ${pnl.totals.ebitda >= 0 ? "pos" : "neg"}">${fLakhs(pnl.totals.ebitda)}</div>
          <div class="kpi-foot">${fPct(pnl.totals.ebitda / pnl.totals.netRev)} Margin | Mktg Spend: ${fLakhs(pnl.totals.mktg)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Steady-State Cohort BEP (${esc(state.sku)})</span>${badgeHtml("Monthly Opex " + fINR(ue.fixedMo))}</div>
          <div class="kpi-val">${ue.bepOrdCoh ? `${fNum(ue.bepOrdCoh)} Ord/Mo` : "Unachievable"}</div>
          <div class="kpi-foot">Pre-CAC BEP: ${ue.bepPre} units/mo | 1st-Ord Post-CAC: ${ue.bepPost1 ?? "N/A (CM2<=0)"}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Monthly Net Ex-GST Revenue vs. Marketing Spend &amp; EBITDA (M1–M${state.horizon})</h3>
            ${badgeHtml("Pro-Forma P&L")}
          </div>
          <div class="chart-box">
            ${svgLineChart({
              series: pnl.series,
              lines: [
                { key: "netRev", label: "Net Revenue (Ex-GST)", color: "#0284c7" },
                { key: "cm1", label: "CM1 (Pre-Marketing)", color: "#0f766e" },
                { key: "mktg", label: "Mktg & CRM Spend", color: "#b45309", dash: "4 3" },
                { key: "ebitda", label: "Monthly EBITDA", color: "#0f172a" }
              ],
              yFmt: fLakhs, yUnit: "INR Lakhs per Month", zeroLine: true
            })}
          </div>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Break-Even &amp; Max Affordable CAC Matrix (${esc(state.scenario)})</h3>
            ${badgeHtml("All Live Equations")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>SKU Tier</th><th class="num">CM1</th><th class="num">BEP Pre-CAC</th><th class="num">BEP 1st-Ord</th><th class="num">BEP Cohort Ord/Mo</th><th class="num">Cold Payback Ord</th><th class="num">Max 3:1 CAC</th></tr></thead>
              <tbody>
                ${["Solo ₹499", "Solo ₹549", "Solo ₹599", "Duo PRC003 ₹749"].map((s) => {
                  const u = calcUE(state.scenario, s);
                  return `<tr class="${s === state.sku ? "row-hilite" : ""}">
                    <td><strong>${esc(s)}</strong></td>
                    <td class="num">${fINR(u.cm1, 1)}</td>
                    <td class="num">${fNum(u.bepPre)}</td>
                    <td class="num">${u.bepPost1 ? fNum(u.bepPost1) : "N/A"}</td>
                    <td class="num">${u.bepOrdCoh ? fNum(u.bepOrdCoh) : "Unachiev."}</td>
                    <td class="num">${u.coldOrdersPayback ? u.coldOrdersPayback.toFixed(2) : "N/A"}</td>
                    <td class="num">${fINR(u.maxCac3x, 0)}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
          <p class="card-note">Cold Payback Orders = total orders per buyer needed to pay back BMK002 ₹640/Deliv% pure Cold Meta CAC after repeat CRM costs.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row"><h3 class="card-title">Full 12-Month Pro-Forma Comparison Matrix (M1–M12 Summaries)</h3>${badgeHtml("Scenario Table")}</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Scenario Case</th><th class="num">Y1 Orders</th><th class="num">Y1 Net Rev (₹)</th><th class="num">GST Excl. (₹)</th><th class="num">Y1 CM1 (₹)</th><th class="num">Mktg % Rev</th><th class="num">Y1 Fixed Opex</th><th class="num">Y1 EBITDA (₹)</th><th class="num">EBITDA %</th></tr></thead>
            <tbody>
              ${D.y1_summary.map((r) => `<tr class="${String(r["Case Description"]).includes("Base Hybrid") || String(r["Case Description"]).includes("Base Solo ₹599") ? "row-hilite" : ""}">
                <td><strong>${esc(r["Case Description"])}</strong></td>
                <td class="num">${fNum(r["Y1 Total Orders"], 0)}</td>
                <td class="num">${fINR(r["Y1 Net Ex-GST Revenue (₹)"])}</td>
                <td class="num">${fINR(r["Y1 GST Remitted (₹)"])}</td>
                <td class="num">${fINR(r["Y1 CM1 Pre-CAC (₹)"])}</td>
                <td class="num">${fPct(r["Mktg % Rev"])}</td>
                <td class="num">${fINR(r["Y1 Fixed Opex (₹)"])}</td>
                <td class="num" style="color:${r["Y1 Operating EBITDA (₹)"] >= 0 ? "var(--accent)" : "var(--alert)"}">${fINR(r["Y1 Operating EBITDA (₹)"])}</td>
                <td class="num">${fPct(r["EBITDA Margin %"])}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Page 7: Marketing Performance
  function renderMarketing() {
    const bp = D.budget_plans[state.budgetPlan];
    const bpRows = bp.slice(0, 5);
    const bpTot = bp[5];
    let chFiltered = D.channel_benchmarks.slice();
    if (state.channelFilter === "Cold") chFiltered = chFiltered.filter((c) => String(c["Cold_New_Acq?"]).startsWith("Yes"));
    else if (state.channelFilter === "Owned") chFiltered = chFiltered.filter((c) => String(c["Cold_New_Acq?"]).startsWith("No"));

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">7. Marketing Performance — Funnel, Channel Efficiency, Budgets &amp; CRM</h1>
          <p class="page-subtitle">Actual smoke-test spend is ₹0 / ₹25,000. Evaluates channel benchmarks vs Financial Max CAC and ₹10.0L budget allocations.</p>
        </div>
        <div class="inline-filters">
          <label class="filter-label" for="mkg-plan">90D Plan:</label>
          <select id="mkg-plan" class="ctrl-select">
            <option value="Plan_C_Recommended" ${state.budgetPlan === "Plan_C_Recommended" ? "selected" : ""}>Plan C: Duo Hero + CRM (Recommended)</option>
            <option value="Plan_B_Balanced" ${state.budgetPlan === "Plan_B_Balanced" ? "selected" : ""}>Plan B: Balanced Cross-Sell (70/30)</option>
            <option value="Plan_A_ColdHeavy" ${state.budgetPlan === "Plan_A_ColdHeavy" ? "selected" : ""}>Plan A: Cold-Heavy Risk Case</option>
          </select>
          <label class="filter-label" for="mkg-ch">Channels:</label>
          <select id="mkg-ch" class="ctrl-select">
            <option value="All" ${state.channelFilter === "All" ? "selected" : ""}>All 5 Channels</option>
            <option value="Cold" ${state.channelFilter === "Cold" ? "selected" : ""}>Cold Acquisition Only</option>
            <option value="Owned" ${state.channelFilter === "Owned" ? "selected" : ""}>Owned / Retention Only</option>
          </select>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Actual Paid Smoke Test</span>${badgeHtml("Pending Primary Data")}</div>
          <div class="kpi-val">₹0 / ₹20,000</div>
          <div class="kpi-foot">+ ₹5,000 Setup = ₹25k plan. Cell B (₹549) omitted; ₹99 escrow excluded from ROAS.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Most Efficient Owned Channel</span>${badgeHtml("Owned / Earned")}</div>
          <div class="kpi-val pos">SEO ₹94 · CRM ₹132</div>
          <div class="kpi-foot">Only channels meeting Solo ₹549 3:1 cap (₹118); harvests 9,843 review base.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Selected 90D Plan Blended CAC</span>${badgeHtml("₹10.0L Scenario")}</div>
          <div class="kpi-val">${fINR(bpTot["Assumed Delivered CAC (₹)"], 1)}</div>
          <div class="kpi-foot">${fNum(bpTot["Projected Orders"], 0)} Orders | Net Ex-GST Rev ${fLakhs(bpTot["Projected Net Rev (₹)"])}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-name">Selected 90D ROAS &amp; CM2</span>${badgeHtml("₹10.0L Scenario")}</div>
          <div class="kpi-val ${bpTot["Post-Spend CM2 (₹)"] >= 0 ? "pos" : "neg"}">${Number(bpTot["Channel ROAS (×)"]).toFixed(2)}× · ${fLakhs(bpTot["Post-Spend CM2 (₹)"])}</div>
          <div class="kpi-foot">Post-media contribution (${bpTot["Post-Spend CM2 (₹)"] >= 0 ? "Cash Positive" : "Cash Burn"})</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Channel Delivered CAC vs. Financial Max CAC (@ 90.69% Delivery)</h3>
            ${badgeHtml("CHN001-005 & BMK002")}
          </div>
          <div class="chart-box">
            ${svgHorizBars({
              labelW: 195, maxVal: 780,
              rows: chFiltered.map((c) => ({
                label: c["Channel Name"],
                val: c["Avg / Eff Delivered CAC (₹)"],
                color: String(c["Cold_New_Acq?"]).startsWith("No") ? "#0f766e" : (c["Avg / Eff Delivered CAC (₹)"] > 624 ? "#b91c1c" : "#0284c7"),
                tip: `${c["Channel Name"]} | Top-Q: ${fINR(c["TopQ Delivered CAC (₹)"], 0)} | Med: ${fINR(c["Med Delivered CAC (₹)"], 0)} | Avg/BMK: ${fINR(c["Avg / Eff Delivered CAC (₹)"], 0)}`
              })),
              fmt: (v) => fINR(v, 0), unitLabel: "Avg / BMK002 Delivered CAC (INR) — Solo ₹549 12M Cap = ₹354 | Duo ₹749 Cap = ₹624"
            })}
          </div>
          <p class="card-note">Attribution caveat: Meta uses 7d-click/1d-view (inflating views), CRM/Brand Google use last-click (returning buyers). Enforce is_new_customer &amp; 10% holdouts.</p>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">90-Day Budget Allocation Breakdown (${esc(state.budgetPlan.replace(/_/g, " "))})</h3>
            ${badgeHtml("₹10.0L Budget")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Channel</th><th class="num">Budget</th><th class="num">Share</th><th class="num">CAC</th><th class="num">Orders</th><th class="num">CM2 Post-Spend</th><th class="num">ROAS</th></tr></thead>
              <tbody>
                ${bpRows.map((r) => `<tr>
                  <td><strong>${esc(r.Channel)}</strong></td>
                  <td class="num">${fINR(r["Allocated Budget (₹)"])}</td>
                  <td class="num">${fPct(r["Budget Share %"])}</td>
                  <td class="num">${fINR(r["Assumed Delivered CAC (₹)"], 0)}</td>
                  <td class="num">${fNum(r["Projected Orders"], 0)}</td>
                  <td class="num" style="color:${r["Post-Spend CM2 (₹)"] >= 0 ? "var(--accent)" : "var(--alert)"}">${fINR(r["Post-Spend CM2 (₹)"])}</td>
                  <td class="num">${Number(r["Channel ROAS (×)"]).toFixed(2)}×</td>
                </tr>`).join("")}
                <tr class="row-hilite">
                  <td><strong>${esc(bpTot.Channel)}</strong></td>
                  <td class="num">${fINR(bpTot["Allocated Budget (₹)"])}</td>
                  <td class="num">${fPct(bpTot["Budget Share %"])}</td>
                  <td class="num">${fINR(bpTot["Assumed Delivered CAC (₹)"], 1)}</td>
                  <td class="num">${fNum(bpTot["Projected Orders"], 0)}</td>
                  <td class="num" style="color:${bpTot["Post-Spend CM2 (₹)"] >= 0 ? "var(--accent)" : "var(--alert)"}">${fINR(bpTot["Post-Spend CM2 (₹)"])}</td>
                  <td class="num">${Number(bpTot["Channel ROAS (×)"]).toFixed(2)}×</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">Campaign Funnel Readiness Tracker (12 KPIs · All 5 Channels × 3 Price Cells)</h3>
            ${badgeHtml("₹0 Spent")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Track ID</th><th>Channel</th><th>Price Cell</th><th class="num">Planned</th><th class="num">Actual Spend</th><th class="num">CTR / ROAS</th></tr></thead>
              <tbody>
                ${D.marketing_actuals.slice(0, 9).map((m) => `<tr class="${String(m.Track_ID).includes("GAP") ? "row-warn" : ""}">
                  <td><strong>${esc(m.Track_ID)}</strong></td>
                  <td>${esc(m.Channel)}</td>
                  <td>${esc(m.Price_Cell)}</td>
                  <td class="num">${fINR(m.Planned_Budget_INR)}</td>
                  <td class="num">${fINR(m.Actual_Spend_INR)}</td>
                  <td>${badgeHtml("Pending Telemetry")}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-title-row">
            <h3 class="card-title">CRM Retention Repeat Sensitivity (@ Solo ₹549 Base, CAC = ₹261.27)</h3>
            ${badgeHtml("9,843 Cross-Sell Base")}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th class="num">12M Orders</th><th class="num">Repeat Orders</th><th class="num">LTV @ ₹120 CRM</th><th class="num">LTV @ ₹95 CRM</th><th class="num">LTV:CAC @ ₹95</th><th class="num">Net Cohort Profit</th></tr></thead>
              <tbody>
                ${D.retention_ltv.map((r) => `<tr class="${Math.abs(r["12M Total Orders / Buyer"] - 1.85) < 0.05 ? "row-hilite" : ""}">
                  <td class="num"><strong>${Number(r["12M Total Orders / Buyer"]).toFixed(2)}×</strong></td>
                  <td class="num">${Number(r["Repeat Orders / Yr"]).toFixed(2)}</td>
                  <td class="num">${fINR(r["CRM Cost ₹120 (Avg)"], 1)}</td>
                  <td class="num"><strong>${fINR(r["CRM Cost ₹95 (Base Med)"], 1)}</strong></td>
                  <td class="num">${Number(r["LTV:CAC @ ₹95 CRM"]).toFixed(2)}×</td>
                  <td class="num" style="color:${r["Net Profit @ ₹95 CRM"] >= 0 ? "var(--accent)" : "var(--alert)"}">${fINR(r["Net Profit @ ₹95 CRM"], 1)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <p class="card-note">Owned Cross-Sell Pool: COMP001 SA+LHA Wash (3,363), COMP003 Niacinamide Lotion (4,004), COMP002 HOCl Spray (2,476) = 9,843 observed reviews.</p>
        </div>
      </div>
    `;
  }

  function attachTooltips() {
    const tip = document.getElementById("chart-tooltip");
    document.querySelectorAll(".tip-el").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        tip.textContent = el.getAttribute("data-tip") || "";
        tip.style.display = "block";
      });
      el.addEventListener("mousemove", (e) => {
        tip.style.left = `${Math.min(window.innerWidth - 270, e.clientX + 12)}px`;
        tip.style.top = `${e.clientY - 28}px`;
      });
      el.addEventListener("mouseleave", () => { tip.style.display = "none"; });
    });
  }

  function render() {
    const root = document.getElementById("app-root");
    const views = { exec: renderExec, market: renderMarket, competitor: renderCompetitor, customer: renderCustomer, pricing: renderPricing, financial: renderFinancial, marketing: renderMarketing };
    root.innerHTML = (views[state.tab] || renderExec)();
    attachTooltips();
    bindLocalControls();
  }

  function bindLocalControls() {
    const bind = (id, key, isNum = false) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", (e) => { state[key] = isNum ? Number(e.target.value) : e.target.value; render(); });
    };
    bind("mkt-scope", "marketScope");
    bind("mkt-fx", "fxBasis");
    const gtUp = document.getElementById("gt-csv-input");
    if (gtUp) {
      gtUp.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          state.trendsImport = parseTrendsCsvText(String(reader.result || ""), f.name);
          render();
        };
        reader.readAsText(f, "utf-8");
      });
    }
    const gtReset = document.getElementById("gt-csv-reset");
    if (gtReset) {
      gtReset.addEventListener("click", () => {
        state.trendsImport = { rows: [], errors: [], warnings: [], state: "unavailable", filename: null };
        render();
      });
    }
    bind("cmp-cat", "compCat");
    bind("cmp-brand", "compBrand");
    bind("fin-mode", "pnlMode");
    bind("mkg-plan", "budgetPlan");
    bind("mkg-ch", "channelFilter");

    // Live Pricing Sandbox sliders (update smoothly without losing focus)
    const slMap = [["sl-cogs", "cogs"], ["sl-cac", "cac"], ["sl-fail", "fail"], ["sl-ord", "orders12m"]];
    slMap.forEach(([sid, skey]) => {
      const el = document.getElementById(sid);
      if (el) {
        el.addEventListener("input", (e) => {
          state.sandbox[skey] = Number(e.target.value);
          // Recompute numeric KPI cards directly to keep smooth drag interaction
          const isDuo = state.sku.includes("Duo");
          const mrp = isDuo ? 898 : Number(state.sku.replace(/[^0-9]/g, ""));
          const p = SC_PARAMS[state.scenario];
          const inv = isDuo ? 749 : mrp * (1 - p.disc);
          const netRev = inv / 1.18;
          const delivRate = 1 - state.sandbox.fail / 100;
          const rtoSh = (state.sandbox.fail / 100) * 0.785;
          const retSh = (state.sandbox.fail / 100) * 0.215;
          const rtoLoss = ((state.sandbox.fail / 100) * p.rev + (rtoSh * p.dmg + retSh) * state.sandbox.cogs) / delivRate;
          const pgCod = (1 - p.cod) * inv * p.pg + p.cod * p.codFee;
          const cm1 = netRev - state.sandbox.cogs - (p.fwd / delivRate) - rtoLoss - pgCod;
          const cm2 = cm1 - state.sandbox.cac;
          const ltvCm = cm1 + (state.sandbox.orders12m - 1) * (cm1 - p.crmRep);
          const ltvCac = ltvCm / state.sandbox.cac;
          const maxCpc = (cm1 * delivRate) * 0.02;
          document.getElementById("lbl-cogs").textContent = `₹${state.sandbox.cogs}`;
          document.getElementById("lbl-cac").textContent = `₹${state.sandbox.cac}`;
          document.getElementById("lbl-fail").textContent = `${state.sandbox.fail.toFixed(1)}%`;
          document.getElementById("lbl-ord").textContent = `${state.sandbox.orders12m.toFixed(2)}×`;
          const e1 = document.getElementById("sb-cm1"), e2 = document.getElementById("sb-cm2"), e3 = document.getElementById("sb-ltv"), e4 = document.getElementById("sb-cpc");
          e1.textContent = fINR(cm1, 1); e1.className = `kpi-val ${cm1 > 0 ? "pos" : "neg"}`;
          e2.textContent = fINR(cm2, 1); e2.className = `kpi-val ${cm2 >= 0 ? "pos" : "neg"}`;
          e3.textContent = `${ltvCac.toFixed(2)}×`; e3.className = `kpi-val ${ltvCac >= 1.5 ? "pos" : (ltvCac < 1 ? "neg" : "")}`;
          e4.textContent = fINR(maxCpc, 2);
        });
      }
    });
  }

  // Global Listeners
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.setAttribute("aria-selected", btn.getAttribute("data-tab") === state.tab ? "true" : "false");
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.setAttribute("aria-selected", "false"));
      btn.setAttribute("aria-selected", "true");
      state.tab = btn.getAttribute("data-tab");
      try { window.history.replaceState(null, "", `?tab=${state.tab}`); } catch (_) {}
      render();
    });
  });

  document.getElementById("flt-scenario").addEventListener("change", (e) => {
    state.scenario = e.target.value;
    const sp = SC_PARAMS[state.scenario];
    const deliv = 1 - (sp.cod * sp.rto + sp.ret);
    state.sandbox = {
      cogs: sp.mfg + sp.pkg,
      cac: Math.round(sp.cacPre / deliv),
      fail: Number(((sp.cod * sp.rto + sp.ret) * 100).toFixed(2)),
      orders12m: sp.ord12m
    };
    render();
  });
  document.getElementById("flt-sku").addEventListener("change", (e) => { state.sku = e.target.value; render(); });
  document.getElementById("flt-horizon").addEventListener("change", (e) => { state.horizon = Number(e.target.value); render(); });

  render();
})();

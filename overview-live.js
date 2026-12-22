(() => {
  const pondKey = 'tilapiaPondsV1';
  const visitKey = 'tilapiaVisitsV1';
  const harvestKey = 'tilapiaHarvestClosuresV1';
  const recordKey = 'fishFarmRecordsV1';
  const put = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); }
    catch { return []; }
  };
  const tr = text => window.farmI18n?.translate(text) || text;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const currentFish = pond => {
    const losses = read(visitKey).filter(row => row.pondId === pond.id)
      .reduce((sum, row) => sum + (Number(row.deaths) || 0), 0);
    return Math.max(0, (Number(pond.initialFish) || 0) - losses);
  };
  const ageText = date => {
    if (!date) return '';
    const start = new Date(`${date}T00:00:00`);
    if (Number.isNaN(start.getTime())) return '';
    const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    const months = Math.floor(days / 30);
    return months ? `${months} ${tr('เดือน')}` : `${days} ${tr('วัน')}`;
  };
  function render() {
    const ponds = read(pondKey);
    const active = ponds.filter(pond => pond.status !== 'resting' && !pond.resting).length;
    const resting = ponds.length - active;
    const visits = read(visitKey);
    const totalFish = ponds.reduce((sum, pond) => sum + currentFish(pond), 0);
    put('frySummaryPonds', ponds.length.toLocaleString());
    put('frySummaryFish', totalFish.toLocaleString());
    const byFarmer = new Map();
    ponds.forEach(pond => {
      const name = String(pond.farmer || tr('ไม่ระบุชื่อเกษตรกร')).trim() || tr('ไม่ระบุชื่อเกษตรกร');
      const key = name.toLocaleLowerCase();
      const row = byFarmer.get(key) || { name, ponds: [], fish: 0, mrp: 0, paid: 0, hasMrp: false, hasPaid: false };
      const unitFactor = pond.seedPriceUnit === 'thousand' ? (Number(pond.initialFish) || 0) / 1000 : (Number(pond.initialFish) || 0);
      const mrpTotal = Number(pond.seedMrpTotal) || ((Number(pond.seedMrp) || 0) * unitFactor);
      const paidTotal = Number(pond.seedCost) || ((Number(pond.seedPurchasePrice) || 0) * unitFactor);
      row.ponds.push(pond.id);
      row.fish += Number(pond.initialFish) || 0;
      row.mrp += mrpTotal;
      row.paid += paidTotal;
      row.hasMrp ||= Number(pond.seedMrp) > 0 || Number(pond.seedMrpTotal) > 0;
      row.hasPaid ||= Number(pond.seedPurchasePrice) > 0 || Number(pond.seedCost) > 0;
      byFarmer.set(key, row);
    });
    const priceSummary = document.getElementById('fryFarmerValueSummary');
    if (priceSummary) {
      const totals = [...byFarmer.values()].sort((a, b) => a.name.localeCompare(b.name));
      priceSummary.innerHTML = totals.length ? totals.map(row => `<div class="fry-farmer-row"><b>${esc(row.name)}</b><small>${row.ponds.map(esc).join(', ')} · ${row.fish.toLocaleString()} ${tr('ตัว')}</small><span>${tr('มูลค่ารวมตาม MRP')}: ${row.hasMrp ? `${row.mrp.toLocaleString(undefined, { maximumFractionDigits: 2 })} BDT` : '—'}</span><strong>${tr('มูลค่ารวมที่เกษตรกรซื้อ')}: ${row.hasPaid ? `${row.paid.toLocaleString(undefined, { maximumFractionDigits: 2 })} BDT` : '—'}</strong></div>`).join('') : `<small>${tr('ยังไม่มีข้อมูลราคา')}</small>`;
    }
        const managementRecords = read(recordKey).filter(row => ['pondprep', 'water', 'followup'].includes(row.section));
    const waterChecks = visits.filter(row => ['temp', 'do', 'ph', 'tan', 'nitrite'].some(key => row[key] !== null && row[key] !== undefined && row[key] !== '')).length;
    put('managementSummaryRecords', `${managementRecords.length.toLocaleString()} ${tr('รายการ')}`);
    put('managementSummaryChecks', `${waterChecks.toLocaleString()} ${tr('ครั้ง')}`);
    const feedRows = visits.filter(row => Number(row.feedKg) > 0);
    const feedKg = feedRows.reduce((sum, row) => sum + (Number(row.feedKg) || 0), 0);
    const feedCost = feedRows.reduce((sum, row) => sum + (row.feedPrice == null ? 0 : (Number(row.feedKg) || 0) * Number(row.feedPrice)), 0);
    put('feedSummaryKg', `${feedKg.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${tr('กก.')}`);
    put('feedSummarySpend', feedRows.some(row => row.feedPrice != null) ? `${feedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })} BDT` : '—');
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const harvestRows = [...read(harvestKey), ...visits].filter(row => String(row.date || '').slice(0, 7) === monthKey);
    const harvestKg = harvestRows.reduce((sum, row) => sum + (Number(row.harvestKg) || 0), 0);
    const measured = [...visits].filter(row => Number(row.meanWeight) > 0).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))[0];
    put('fishSummaryKg', `${harvestKg.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${tr('กก.')}`);
    put('fishSummaryWeight', measured ? `${Number(measured.meanWeight).toLocaleString()} ${tr('กรัม/ตัว')}` : '—');
    put('fishSummaryVisits', visits.length.toLocaleString());
    const count = document.getElementById('pondCount');
    if (count) count.innerHTML = `${ponds.length} <small>${tr('บ่อ')}</small>`;
    const metrics = document.querySelectorAll('.metrics .metric');
    if (metrics[0]) metrics[0].querySelector('.metric-foot').innerHTML =
      `<span class="positive">● ${tr('กำลังเลี้ยง')} ${active} ${tr('บ่อ')}</span> · ${tr('พักบ่อ')} ${resting} ${tr('บ่อ')}`;
    if (metrics[1]) {
      const totalFish = ponds.reduce((sum, pond) => sum + currentFish(pond), 0);
      metrics[1].querySelector('.metric-value').innerHTML = `${totalFish.toLocaleString()} <small>${tr('ตัว')}</small>`;
      metrics[1].querySelector('.metric-foot').textContent = tr('รวมจากยอดปลาตั้งต้นและบันทึกการตายของบ่อที่ลงทะเบียน');
    }
    if (metrics[2]) {
      metrics[2].querySelector('.metric-value').innerHTML = `— <small>${tr('กก.')}</small>`;
      metrics[2].querySelector('.metric-foot').textContent = tr('ยังไม่มีข้อมูลสต็อกอาหารที่บันทึก');
    }
    if (metrics[3]) {
      const now = new Date();
      const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      const kg = read(harvestKey).filter(row => String(row.date || '').slice(0, 7) === monthKey)
        .reduce((sum, row) => sum + (Number(row.harvestKg) || 0), 0);
      metrics[3].querySelector('.metric-value').innerHTML = `${kg.toLocaleString()} <small>${tr('กก.')}</small>`;
      metrics[3].querySelector('.metric-foot').textContent = tr('รวมจากบันทึกการจับปลาเดือนนี้');
    }
    const grid = document.getElementById('pondGrid');
    if (!grid) return;
    if (!ponds.length) {
      grid.innerHTML = `<p class="visit-empty">${tr('ยังไม่มีบ่อที่ลงทะเบียน')}</p>`;
      return;
    }
    grid.innerHTML = ponds.map(pond => {
      const fish = currentFish(pond);
      const restingPond = pond.status === 'resting' || pond.resting;
      return `<article class="pond"><div class="pond-top"><b>${esc(pond.id)}</b><span class="pill${restingPond ? ' warn' : ''}">${tr(restingPond ? 'พักบ่อ' : 'กำลังเลี้ยง')}</span></div><div class="fish">${restingPond ? '🌱' : '🐟'}</div><div class="pond-type">${esc(pond.farmer || tr('ไม่ระบุชื่อเกษตรกร'))}${ageText(pond.stockDate) ? ` · ${tr('อายุ')} ${ageText(pond.stockDate)}` : ''}</div><div class="pond-stats">${fish.toLocaleString()} <span>${tr('ตัว')}</span>${pond.initialFish ? ` · ${tr('ปล่อยเริ่มต้น')} ${Number(pond.initialFish).toLocaleString()}` : ''}</div></article>`;
    }).join('');
  }
  function start() {
    render();
    const registry = document.getElementById('pondRegistryList');
    if (registry) new MutationObserver(render).observe(registry, { childList: true, characterData: true, subtree: true });
    window.addEventListener('storage', render);
    window.addEventListener('farm-language-change', render);
    window.addEventListener('pageshow', render);
    window.addEventListener('farm-data-updated', render);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

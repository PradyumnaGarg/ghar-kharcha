'use strict';

const STORE_KEY = 'ghar-kharcha-v1';
const DEFAULT_BUDGET = 25000;

const T = {
  en: {
    left: 'Money left this month', over: 'Over budget by', budget: 'Budget', spent: 'Spent', toPay: 'Still to pay',
    cash: 'Cash', phonepe: 'PhonePe', online: 'Online', pending: 'To pay', paidSec: 'Paid',
    add: '+ Add expense', month: 'This month', history: 'Past months', settings: 'Settings',
    noMonth: 'Nothing written for this month yet.', startMonth: 'Start this month',
    noItems: 'No expenses yet. Tap "Add expense" below.',
    name: 'Expense name', amount: 'Amount (₹)', addMore: '+ Add another bill to this', addAmt: 'Bill amount', addBtn: 'Add',
    paidQ: 'Is it paid?', yes: 'Paid', no: 'Not yet', how: 'Paid by', date: 'Date paid', every: 'Show this every month',
    save: 'Save', del: 'Delete this expense', delQ: 'Delete this expense?', close: 'Close',
    edit: 'Edit expense', newExp: 'New expense', markedPaid: 'marked paid', markedUnpaid: 'marked not paid', undo: 'UNDO',
    saved: 'Saved', deleted: 'Deleted', needName: 'Please write the expense name', notSet: 'amount not set',
    total: 'Total spent', avg: 'average per month', where: 'Where the money went in',
    budgetTitle: 'Monthly budget', budgetHelp: 'Money kept for the month. Used for this month and all coming months.',
    lang: 'Language', backupTitle: 'Keep your data safe',
    backupHelp: 'Everything is saved only on this phone. Save a backup file once a month and send it to family on WhatsApp.',
    backup: 'Save backup file', restore: 'Bring back from backup file', excel: 'Download for Excel',
    restoreQ: 'This will replace everything in the app with the backup file. Continue?', restored: 'Backup brought back',
    badFile: 'This is not a Ghar Kharcha backup file', goToday: 'Go to this month', today: 'Today',
    syncOk: '✓ Saved online', syncPending: 'Will save online when internet is available', syncBusy: 'Saving online…',
    syncError: 'Could not save online. Will try again.', syncBad: 'Family code is not correct',
    cloudTitle: 'Online saving', cloudHelp: 'Type the family code once. After that everything saves online by itself and opens on any phone with the same code.',
    cloudOff: 'Online saving is not set up in this app yet.', code: 'Family code', connect: 'Connect', connected: 'This phone is connected.',
    syncNow: 'Save online now', disconnect: 'Disconnect this phone', disconnectQ: 'Stop online saving on this phone? Data on this phone stays.',
    needNet: 'No internet. Try again later.',
  },
  hi: {
    left: 'इस महीने बचा पैसा', over: 'बजट से ज़्यादा खर्च', budget: 'बजट', spent: 'खर्च हुआ', toPay: 'देना बाकी',
    cash: 'नकद', phonepe: 'फोनपे', online: 'ऑनलाइन', pending: 'देना बाकी', paidSec: 'दे दिया',
    add: '+ नया खर्च जोड़ें', month: 'यह महीना', history: 'पिछले महीने', settings: 'सेटिंग',
    noMonth: 'इस महीने का अभी कुछ नहीं लिखा है।', startMonth: 'यह महीना शुरू करें',
    noItems: 'अभी कोई खर्च नहीं। नीचे "नया खर्च जोड़ें" दबाएँ।',
    name: 'खर्च का नाम', amount: 'रकम (₹)', addMore: '+ इसमें एक और बिल जोड़ें', addAmt: 'बिल की रकम', addBtn: 'जोड़ें',
    paidQ: 'पैसा दे दिया?', yes: 'दे दिया', no: 'अभी नहीं', how: 'कैसे दिया', date: 'किस तारीख को', every: 'हर महीने दिखाएँ',
    save: 'सेव करें', del: 'यह खर्च हटाएँ', delQ: 'यह खर्च हटाना है?', close: 'बंद करें',
    edit: 'खर्च बदलें', newExp: 'नया खर्च', markedPaid: 'दे दिया', markedUnpaid: 'बाकी में वापस', undo: 'वापस लें',
    saved: 'सेव हो गया', deleted: 'हटा दिया', needName: 'खर्च का नाम लिखें', notSet: 'रकम नहीं लिखी',
    total: 'कुल खर्च', avg: 'हर महीने औसत', where: 'पैसा कहाँ गया —',
    budgetTitle: 'महीने का बजट', budgetHelp: 'महीने के लिए रखा पैसा। इस महीने और आगे के सभी महीनों में लगेगा।',
    lang: 'भाषा', backupTitle: 'अपना हिसाब सुरक्षित रखें',
    backupHelp: 'सारा हिसाब सिर्फ इसी फोन में है। महीने में एक बार बैकअप फ़ाइल बनाकर घरवालों को WhatsApp पर भेज दें।',
    backup: 'बैकअप फ़ाइल बनाएँ', restore: 'बैकअप फ़ाइल से वापस लाएँ', excel: 'Excel के लिए डाउनलोड',
    restoreQ: 'ऐप का सारा हिसाब बैकअप फ़ाइल से बदल जाएगा। आगे बढ़ें?', restored: 'बैकअप वापस आ गया',
    badFile: 'यह घर खर्चा की बैकअप फ़ाइल नहीं है', goToday: 'इस महीने पर जाएँ', today: 'आज',
    syncOk: '✓ ऑनलाइन सेव है', syncPending: 'इंटरनेट आने पर ऑनलाइन सेव होगा', syncBusy: 'ऑनलाइन सेव हो रहा है…',
    syncError: 'ऑनलाइन सेव नहीं हुआ। फिर कोशिश होगी।', syncBad: 'फैमिली कोड सही नहीं है',
    cloudTitle: 'ऑनलाइन सेव', cloudHelp: 'फैमिली कोड एक बार लिखें। उसके बाद सब अपने आप ऑनलाइन सेव होगा और उसी कोड से किसी भी फोन पर खुलेगा।',
    cloudOff: 'इस ऐप में ऑनलाइन सेव अभी चालू नहीं है।', code: 'फैमिली कोड', connect: 'जोड़ें', connected: 'यह फोन जुड़ा हुआ है।',
    syncNow: 'अभी ऑनलाइन सेव करें', disconnect: 'इस फोन को हटाएँ', disconnectQ: 'इस फोन पर ऑनलाइन सेव बंद करें? फोन का हिसाब रहेगा।',
    needNet: 'इंटरनेट नहीं है। बाद में कोशिश करें।',
  },
};

let S = { app: 'ghar-kharcha', v: 1, budget: DEFAULT_BUDGET, lang: 'en', months: {}, dirty: {}, sync: { code: '', last: '' } };
let view = { screen: 'month', key: monthKey(new Date()) };
let draft = null;
let toastTimer = null;

const $ = (sel) => document.querySelector(sel);
const t = (k) => (T[S.lang] || T.en)[k] || T.en[k] || k;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rupee = (n) => '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n || 0));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const locale = () => (S.lang === 'hi' ? 'hi-IN' : 'en-IN');

function monthKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
function todayISO() { const d = new Date(); return monthKey(d) + '-' + String(d.getDate()).padStart(2, '0'); }
function shiftKey(key, by) { const [y, m] = key.split('-').map(Number); return monthKey(new Date(y, m - 1 + by, 1)); }
function monthName(key, opts) {
  const [y, m] = key.split('-').map(Number);
  return new Intl.DateTimeFormat(locale(), opts || { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));
}
function shortDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short' }).format(new Date(y, m - 1, d));
}

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { console.error(e); }
}
function validBackup(d) { return d && d.app === 'ghar-kharcha' && d.months && typeof d.months === 'object'; }
function cleanMonth(m) {
  return {
    budget: Number(m.budget) || S.budget,
    del: m.del && typeof m.del === 'object' ? m.del : {},
    items: (m.items || []).map((it) => ({
      id: it.id || uid(), name: String(it.name || ''), amount: Number(it.amount) || 0, paid: !!it.paid,
      mode: ['cash', 'phonepe', 'online'].includes(it.mode) ? it.mode : '', date: it.date || '',
      note: it.note || '', recurring: it.recurring !== false, parts: Array.isArray(it.parts) ? it.parts.map(Number) : [],
      u: Number(it.u) || 0,
    })),
  };
}
function adopt(d) {
  S = {
    app: 'ghar-kharcha', v: 1, budget: Number(d.budget) || DEFAULT_BUDGET, lang: d.lang === 'hi' ? 'hi' : 'en', months: {},
    dirty: d.dirty && typeof d.dirty === 'object' ? d.dirty : {},
    sync: { code: (d.sync && d.sync.code) || '', last: (d.sync && d.sync.last) || '' },
  };
  for (const [key, m] of Object.entries(d.months)) {
    if (/^\d{4}-\d{2}$/.test(key)) S.months[key] = cleanMonth(m || {});
  }
}

function lastAmount(name, beforeKey) {
  const keys = Object.keys(S.months).filter((k) => k < beforeKey).sort().reverse();
  for (const k of keys) {
    const hit = S.months[k].items.find((it) => it.name === name && it.amount > 0);
    if (hit) return hit.amount;
  }
  return 0;
}
function createMonth(key) {
  const prev = Object.keys(S.months).filter((k) => k < key && S.months[k].items.length).sort().pop();
  const items = prev
    ? S.months[prev].items.filter((it) => it.recurring).map((it) => ({
        id: uid(), name: it.name, amount: it.amount || lastAmount(it.name, key), paid: false,
        mode: it.mode, date: '', note: '', recurring: true, parts: [], u: 0,
      }))
    : [];
  S.months[key] = { budget: S.budget, items, del: {} };
  if (items.length) touch(key); else save();
}
function totals(m) {
  const r = { paid: 0, pending: 0, cash: 0, phonepe: 0, online: 0 };
  for (const it of m.items) {
    if (it.paid) { r.paid += it.amount; if (it.mode) r[it.mode] += it.amount; } else r.pending += it.amount;
  }
  return r;
}

/* ---------- screens ---------- */

function render() {
  document.documentElement.lang = S.lang;
  const body = view.screen === 'history' ? historyScreen() : view.screen === 'settings' ? settingsScreen() : monthScreen();
  const tab = (id, icon, label) =>
    `<button data-act="tab" data-id="${id}" class="${view.screen === id ? 'on' : ''}"><span>${icon}</span>${label}</button>`;
  $('#app').innerHTML = body +
    `<nav class="tabs">${tab('month', '🏠', t('month'))}${tab('history', '📅', t('history'))}${tab('settings', '⚙️', t('settings'))}</nav>`;
}

function rowHTML(it) {
  const sub = [it.paid && it.mode ? t(it.mode) : '', it.paid ? shortDate(it.date) : '', !it.amount ? t('notSet') : '']
    .filter(Boolean).join(' · ');
  return `<div class="row ${it.paid ? 'paid' : ''} ${it.amount ? '' : 'zero'}">
    <button class="tick" data-act="tick" data-id="${it.id}" aria-label="${esc(it.name)}: ${it.paid ? t('no') : t('yes')}"><i>✓</i></button>
    <button class="rowmain" data-act="edit" data-id="${it.id}">
      <span><span class="name">${esc(it.name)}</span>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}</span>
      <span class="amt">${it.amount ? rupee(it.amount) : '—'}</span>
    </button></div>`;
}

function monthScreen() {
  const key = view.key;
  const m = S.months[key];
  const isNow = key === monthKey(new Date());
  let html = `<header class="topbar">
      <button class="navbtn" data-act="prev" aria-label="Previous month">‹</button>
      <h1>${esc(monthName(key))}</h1>
      <button class="navbtn" data-act="next" aria-label="Next month">›</button>
    </header>`;
  if (!isNow) html += `<button class="today-link" data-act="today">${t('goToday')}</button>`;
  html += `<div class="syncline ${syncState}" data-sync>${esc(syncText())}</div>`;
  if (!m) {
    return html + `<div class="list"><div class="empty">${t('noMonth')}<br><button class="btn" data-act="start">${t('startMonth')}</button></div></div>`;
  }
  const tt = totals(m);
  const left = m.budget - tt.paid;
  const pct = Math.max(0, Math.min(100, (tt.paid / (m.budget || 1)) * 100));
  const split = ['cash', 'phonepe', 'online'].filter((k) => tt[k]).map((k) => `<span>${t(k)} ${rupee(tt[k])}</span>`).join('');
  html += `<section class="summary ${left < 0 ? 'over' : ''}">
      <div class="label">${left < 0 ? t('over') : t('left')}</div>
      <div class="big">${rupee(Math.abs(left))}</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="stats">
        <div><span>${t('budget')}</span><b>${rupee(m.budget)}</b></div>
        <div><span>${t('spent')}</span><b>${rupee(tt.paid)}</b></div>
        <div><span>${t('toPay')}</span><b>${rupee(tt.pending)}</b></div>
      </div>
      ${split ? `<div class="split">${split}</div>` : ''}
    </section>`;
  const pend = m.items.filter((it) => !it.paid);
  const paid = m.items.filter((it) => it.paid);
  if (!m.items.length) html += `<div class="list" style="margin-top:20px"><div class="empty">${t('noItems')}</div></div>`;
  if (pend.length) {
    html += `<div class="section-title"><span>${t('pending')} (${pend.length})</span><b>${rupee(tt.pending)}</b></div>
      <div class="list">${pend.map(rowHTML).join('')}</div>`;
  }
  if (paid.length) {
    html += `<div class="section-title"><span>${t('paidSec')} (${paid.length})</span><b>${rupee(tt.paid)}</b></div>
      <div class="list">${paid.map(rowHTML).join('')}</div>`;
  }
  return html + `<button class="btn fab" data-act="new">${t('add')}</button>`;
}

function historyScreen() {
  const keys = Object.keys(S.months).filter((k) => S.months[k].items.length).sort().reverse();
  let html = `<header class="topbar"><h1>${t('history')}</h1></header>`;
  const years = [...new Set(keys.map((k) => k.slice(0, 4)))];
  for (const y of years) {
    const ks = keys.filter((k) => k.startsWith(y));
    const sums = ks.map((k) => totals(S.months[k]).paid);
    const total = sums.reduce((a, b) => a + b, 0);
    const active = sums.filter((s) => s > 0).length || 1;
    html += `<div class="yearhead"><h2>${y}</h2><span>${t('total')} <b>${rupee(total)}</b> · ${rupee(total / active)} ${t('avg')}</span></div><div class="list">`;
    ks.forEach((k, i) => {
      const b = S.months[k].budget || 1;
      const over = sums[i] > b;
      html += `<button class="mrow" data-act="open" data-id="${k}">
        <div class="top"><span>${esc(monthName(k, { month: 'long' }))}</span><b>${rupee(sums[i])}</b></div>
        <div class="track"><i class="${over ? 'over' : ''}" style="width:${Math.min(100, (sums[i] / b) * 100)}%"></i></div>
      </button>`;
    });
    html += '</div>';
    const by = {};
    for (const k of ks) for (const it of S.months[k].items) if (it.paid) by[it.name] = (by[it.name] || 0) + it.amount;
    const top = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 8);
    if (top.length) {
      html += `<div class="section-title"><span>${t('where')} ${y}</span></div><div class="list"><div class="where">` +
        top.map(([n, v]) => `<div><span>${esc(n)}</span><b>${rupee(v)}</b></div>`).join('') + '</div></div>';
    }
  }
  if (!keys.length) html += `<div class="list"><div class="empty">${t('noMonth')}</div></div>`;
  return html;
}

function settingsScreen() {
  return `<header class="topbar"><h1>${t('settings')}</h1></header>
    <div class="card"><h3>${t('budgetTitle')}</h3><p>${t('budgetHelp')}</p>
      <div class="inline"><input class="money" id="budgetIn" inputmode="numeric" value="${S.budget}">
      <button class="btn" data-act="budget">${t('save')}</button></div></div>
    <div class="card"><h3>${t('lang')}</h3>
      <div class="seg two" style="margin-top:10px">
        <button data-act="lang" data-id="en" class="${S.lang === 'en' ? 'on' : ''}">English</button>
        <button data-act="lang" data-id="hi" class="${S.lang === 'hi' ? 'on' : ''}">हिंदी</button>
      </div></div>
    ${cloudCard()}
    <div class="card"><h3>${t('backupTitle')}</h3><p>${t('backupHelp')}</p>
      <button class="btn wide" data-act="backup">${t('backup')}</button>
      <button class="btn wide ghost" data-act="excel">${t('excel')}</button>
      <button class="btn wide ghost" data-act="restore">${t('restore')}</button></div>`;
}

/* ---------- editor sheet ---------- */

function openEditor(id) {
  const m = S.months[view.key];
  const src = id ? m.items.find((it) => it.id === id) : null;
  draft = src
    ? { ...src, parts: [...(src.parts || [])], isNew: false }
    : { id: uid(), name: '', amount: 0, paid: true, mode: 'phonepe', date: defaultDate(), note: '', recurring: false, parts: [], u: 0, isNew: true };
  renderSheet();
  $('#sheet').showModal();
}
function defaultDate() {
  return view.key === monthKey(new Date()) ? todayISO() : '';
}
function readDraft() {
  if (!draft) return;
  const g = (i) => $('#' + i);
  if (g('fName')) draft.name = g('fName').value.trim();
  if (g('fAmount')) draft.amount = Math.max(0, Number(g('fAmount').value) || 0);
  if (g('fDate')) draft.date = g('fDate').value;
  if (g('fEvery')) draft.recurring = g('fEvery').checked;
}
function renderSheet() {
  const d = draft;
  const seg = (k) => `<button type="button" data-act="mode" data-id="${k}" class="${d.mode === k ? 'on' : ''}">${t(k)}</button>`;
  $('#sheet').innerHTML = `<div class="sheet-in">
    <div class="sheet-head"><h2>${d.isNew ? t('newExp') : t('edit')}</h2>
      <button class="navbtn" data-act="close" aria-label="${t('close')}">✕</button></div>
    <label class="field" for="fName">${t('name')}</label>
    <input type="text" id="fName" value="${esc(d.name)}" autocomplete="off" enterkeyhint="next">
    <label class="field" for="fAmount">${t('amount')}</label>
    <input class="money" id="fAmount" inputmode="numeric" pattern="[0-9]*" value="${d.amount || ''}" placeholder="0" autocomplete="off">
    ${d.parts.length > 1 ? `<div class="parts">${d.parts.map((p) => rupee(p)).join(' + ')}</div>` : ''}
    ${d.adding
      ? `<div class="inline" style="margin-top:10px"><input id="fMore" inputmode="numeric" pattern="[0-9]*" placeholder="${t('addAmt')}" autocomplete="off">
         <button type="button" class="btn" data-act="addpart">${t('addBtn')}</button></div>`
      : `<button type="button" class="linkbtn" data-act="more">${t('addMore')}</button>`}
    <label class="field">${t('paidQ')}</label>
    <div class="seg two">
      <button type="button" data-act="paid" data-id="1" class="${d.paid ? 'on' : ''}">✓ ${t('yes')}</button>
      <button type="button" data-act="paid" data-id="0" class="${d.paid ? '' : 'on'}">${t('no')}</button>
    </div>
    ${d.paid ? `<label class="field">${t('how')}</label><div class="seg">${seg('cash')}${seg('phonepe')}${seg('online')}</div>
      <label class="field" for="fDate">${t('date')}</label><input type="date" id="fDate" value="${esc(d.date)}">` : ''}
    <label class="check"><input type="checkbox" id="fEvery" ${d.recurring ? 'checked' : ''}> ${t('every')}</label>
    <div class="sheet-actions">
      <button type="button" class="btn wide" data-act="save">${t('save')}</button>
      ${d.isNew ? '' : `<button type="button" class="btn wide danger" data-act="delete">${t('del')}</button>`}
    </div></div>`;
  if (d.adding) $('#fMore').focus();
  else if (d.isNew && !d.name) $('#fName').focus();
}

function sheetAction(act, id) {
  readDraft();
  const d = draft;
  if (act === 'close') return closeSheet();
  if (act === 'mode') d.mode = id;
  if (act === 'paid') {
    d.paid = id === '1';
    if (d.paid && !d.date) d.date = defaultDate();
    if (d.paid && !d.mode) d.mode = 'phonepe';
  }
  if (act === 'more') d.adding = true;
  if (act === 'addpart') {
    const extra = Math.max(0, Number($('#fMore').value) || 0);
    if (extra) {
      const known = d.parts.reduce((a, b) => a + b, 0);
      if (!d.parts.length || known !== d.amount) d.parts = d.amount ? [d.amount] : [];
      d.parts.push(extra);
      d.amount = d.parts.reduce((a, b) => a + b, 0);
    }
    d.adding = false;
  }
  if (act === 'save') {
    if (!d.name) { toast(t('needName')); $('#fName').focus(); return; }
    const m = S.months[view.key];
    if (d.parts.reduce((a, b) => a + b, 0) !== d.amount) d.parts = [];
    const item = { id: d.id, name: d.name, amount: d.amount, paid: d.paid, mode: d.mode, date: d.paid ? d.date : '', note: d.note, recurring: d.recurring, parts: d.parts, u: Date.now() };
    const i = m.items.findIndex((it) => it.id === d.id);
    if (i >= 0) m.items[i] = item; else m.items.push(item);
    touch(view.key); closeSheet(); render(); toast(t('saved'));
    return;
  }
  if (act === 'delete') {
    if (!confirm(t('delQ'))) return;
    const m = S.months[view.key];
    m.items = m.items.filter((it) => it.id !== d.id);
    m.del = m.del || {}; m.del[d.id] = Date.now();
    touch(view.key); closeSheet(); render(); toast(t('deleted'));
    return;
  }
  renderSheet();
}
function closeSheet() { draft = null; $('#sheet').close(); }

/* ---------- online saving (Supabase) ---------- */

const CLOUD = window.KHARCHA_CLOUD || {};
const cloudReady = () => !!(CLOUD.url && CLOUD.key);
let syncState = 'off';
let syncTimer = null;
let syncing = false;

function syncText() {
  return { ok: t('syncOk'), pending: t('syncPending'), busy: t('syncBusy'), error: t('syncError'), badcode: t('syncBad') }[syncState] || '';
}
function setSync(state) {
  syncState = state;
  document.querySelectorAll('[data-sync]').forEach((el) => { el.textContent = syncText(); el.className = 'syncline ' + state; });
}
async function rpc(fn, args) {
  const res = await fetch(CLOUD.url.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { apikey: CLOUD.key, Authorization: 'Bearer ' + CLOUD.key, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(fn + ' ' + res.status + ' ' + (await res.text()).slice(0, 200));
  return res.json();
}
function touch(key) {
  S.dirty[key] = 1;
  save();
  scheduleSync();
}
function scheduleSync(ms) {
  if (!cloudReady() || !S.sync.code) return;
  setSync('pending');
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncNow, ms || 1500);
}
function mergeMonth(local, remote) {
  const del = { ...(remote.del || {}) };
  for (const [id, ts] of Object.entries(local.del || {})) del[id] = Math.max(del[id] || 0, ts);
  const theirs = new Map(remote.items.map((it) => [it.id, it]));
  const items = [];
  for (const mine of local.items) {
    const other = theirs.get(mine.id);
    items.push(other && (other.u || 0) > (mine.u || 0) ? other : mine);
    theirs.delete(mine.id);
  }
  for (const other of theirs.values()) items.push(other);
  return { budget: local.budget, items: items.filter((it) => !(del[it.id] >= (it.u || 0))), del };
}
async function syncNow() {
  if (!cloudReady() || !S.sync.code || syncing) return;
  if (navigator.onLine === false) return setSync('pending');
  syncing = true;
  setSync('busy');
  try {
    const full = !S.sync.last;
    const rows = await rpc('kharcha_pull', { p_code: S.sync.code, p_since: S.sync.last || null });
    let last = S.sync.last;
    let changed = false;
    for (const r of rows) {
      if (r.key === 'settings') {
        if (!S.dirty.settings && r.data && Number(r.data.budget)) { S.budget = Number(r.data.budget); changed = true; }
      } else if (/^\d{4}-\d{2}$/.test(r.key)) {
        const remote = cleanMonth(r.data || {});
        S.months[r.key] = S.dirty[r.key] && S.months[r.key] ? mergeMonth(S.months[r.key], remote) : remote;
        changed = true;
      }
      if (!last || r.updated_at > last) last = r.updated_at;
    }
    if (full && !rows.some((r) => r.key === 'settings')) S.dirty.settings = 1;
    S.sync.last = last;
    save();
    for (const key of Object.keys(S.dirty)) {
      const read = () => JSON.stringify(key === 'settings' ? { budget: S.budget } : S.months[key]);
      const sent = read();
      if (sent === undefined) { delete S.dirty[key]; continue; }
      await rpc('kharcha_push', { p_code: S.sync.code, p_key: key, p_data: JSON.parse(sent) });
      if (read() === sent) delete S.dirty[key];
      save();
    }
    setSync(Object.keys(S.dirty).length ? 'pending' : 'ok');
    if (changed && !draft) render();
  } catch (err) {
    console.error(err);
    setSync(/unknown family code/.test(String(err.message)) ? 'badcode' : 'error');
  } finally {
    syncing = false;
  }
}
async function connectCloud(raw) {
  const code = String(raw || '').trim();
  if (!code || !cloudReady()) return;
  if (navigator.onLine === false) return toast(t('needNet'));
  try {
    if (!(await rpc('kharcha_check', { p_code: code }))) return toast(t('syncBad'));
  } catch (err) { console.error(err); return toast(t('syncError')); }
  S.sync = { code, last: '' };
  for (const k of Object.keys(S.months)) if (S.months[k].items.length) S.dirty[k] = 1;
  save();
  render();
  await syncNow();
  render();
}
function cloudCard() {
  if (!cloudReady()) return '';
  if (!S.sync.code) {
    return `<div class="card"><h3>${t('cloudTitle')}</h3><p>${t('cloudHelp')}</p>
      <div class="inline"><input type="text" id="codeIn" placeholder="${t('code')}" autocomplete="off" autocapitalize="off" spellcheck="false">
      <button class="btn" data-act="connect">${t('connect')}</button></div></div>`;
  }
  return `<div class="card"><h3>${t('cloudTitle')}</h3><p>${t('connected')}</p>
    <div class="syncline ${syncState}" data-sync style="margin:0 0 12px;text-align:left">${esc(syncText())}</div>
    <button class="btn wide" data-act="syncnow">${t('syncNow')}</button>
    <button class="btn wide ghost" data-act="disconnect">${t('disconnect')}</button></div>`;
}

/* ---------- actions ---------- */

function toast(msg, undo) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>` + (undo ? `<button data-act="undo">${t('undo')}</button>` : '');
  el.classList.add('show');
  el.onclick = (e) => { if (e.target.dataset.act === 'undo') { undo(); el.classList.remove('show'); } };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), undo ? 6000 : 2200);
}

function toggleTick(id) {
  const it = S.months[view.key].items.find((x) => x.id === id);
  if (!it) return;
  if (!it.paid && !it.amount) return openEditor(id);
  const before = { paid: it.paid, date: it.date, mode: it.mode };
  it.paid = !it.paid;
  if (it.paid) { it.date = it.date || defaultDate(); it.mode = it.mode || 'phonepe'; }
  const key = view.key;
  it.u = Date.now(); touch(key); render();
  toast(`${it.name} — ${it.paid ? t('markedPaid') : t('markedUnpaid')}`, () => {
    Object.assign(it, before); it.u = Date.now(); touch(key); render();
  });
}

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function exportCSV() {
  const q = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const lines = ['Month,Expense,Amount,Paid,Paid by,Date'];
  for (const k of Object.keys(S.months).sort()) {
    for (const it of S.months[k].items) lines.push([k, q(it.name), it.amount, it.paid ? 'Yes' : 'No', it.mode, it.date].join(','));
  }
  download('ghar-kharcha.csv', '﻿' + lines.join('\r\n'), 'text/csv');
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  if (el.closest('#sheet')) return sheetAction(act, id);
  if (el.closest('#toast')) return;
  switch (act) {
    case 'tab': view.screen = id; if (id === 'month') view.key = monthKey(new Date()); break;
    case 'prev': view.key = shiftKey(view.key, -1); break;
    case 'next': view.key = shiftKey(view.key, 1); break;
    case 'today': view.key = monthKey(new Date()); break;
    case 'open': view.key = id; view.screen = 'month'; break;
    case 'start': createMonth(view.key); break;
    case 'tick': return toggleTick(id);
    case 'edit': return openEditor(id);
    case 'new': return openEditor(null);
    case 'lang': S.lang = id; save(); break;
    case 'budget': {
      const v = Math.max(0, Number($('#budgetIn').value) || 0);
      if (v) {
        S.budget = v;
        const now = monthKey(new Date());
        for (const k of Object.keys(S.months)) if (k >= now) { S.months[k].budget = v; S.dirty[k] = 1; }
        touch('settings'); toast(t('saved'));
      }
      break;
    }
    case 'backup':
      return download(`ghar-kharcha-backup-${todayISO()}.json`, JSON.stringify({ ...S, dirty: undefined, sync: undefined }), 'application/json');
    case 'connect': return connectCloud($('#codeIn').value);
    case 'syncnow': if (navigator.onLine === false) return toast(t('needNet')); return syncNow();
    case 'disconnect':
      if (!confirm(t('disconnectQ'))) return;
      S.sync = { code: '', last: '' }; S.dirty = {}; save(); setSync('off');
      break;
    case 'excel': return exportCSV();
    case 'restore': return $('#restoreFile').click();
  }
  render();
  window.scrollTo(0, 0);
});

$('#restoreFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!validBackup(data)) return toast(t('badFile'));
    if (!confirm(t('restoreQ'))) return;
    const keep = S.sync;
    adopt(data);
    S.sync = { code: keep.code, last: keep.last };
    S.dirty = { settings: 1 };
    for (const k of Object.keys(S.months)) S.dirty[k] = 1;
    save(); scheduleSync(); render(); toast(t('restored'));
  } catch (err) { toast(t('badFile')); }
});
$('#sheet').addEventListener('cancel', () => { draft = null; });
$('#sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet') closeSheet(); });

async function boot() {
  let stored = null;
  try { stored = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { /* start fresh */ }
  if (validBackup(stored)) adopt(stored);
  else {
    try {
      const res = await fetch('data/backup.json', { cache: 'no-store' });
      if (res.ok) { const data = await res.json(); if (validBackup(data)) adopt(data); }
    } catch (e) { /* no starter data: begin empty */ }
  }
  if (!S.months[view.key]) createMonth(view.key);
  save();
  const linkCode = (location.hash.match(/code=([^&]+)/) || [])[1];
  if (linkCode) history.replaceState(null, '', location.pathname + location.search);
  if (cloudReady() && S.sync.code) syncState = Object.keys(S.dirty).length ? 'pending' : 'ok';
  render();
  if (cloudReady()) {
    if (linkCode && !S.sync.code) connectCloud(decodeURIComponent(linkCode)); else syncNow();
    window.addEventListener('online', () => syncNow());
    document.addEventListener('visibilitychange', () => { if (!document.hidden) syncNow(); });
    setInterval(() => { if (!document.hidden) syncNow(); }, 60000);
  }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
boot();

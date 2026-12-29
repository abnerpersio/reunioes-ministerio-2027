import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { E, J, arquivo } from '../reunioes.js';

const FUSO = 'America/Sao_Paulo';
const ALERTAS = ['P7D', 'PT2H'];
const ALERTAS_ASSINATURA = ['P7D', 'P1D', 'PT2H'];
const DESLOCAMENTO = 'PT30M';
const DURACAO_MIN = { ERJ: 90, ECJ: 90 };
const DURACAO_PADRAO_MIN = 120;

const saida = process.argv[2] ?? 'ics';
const carimbo = new Date().toISOString().replace(/[-:]|\.\d+/g, '');

const esc = (t) => t.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');

function dobrar(linha) {
  const partes = [];
  let atual = '';
  for (const c of linha) {
    if (Buffer.byteLength(atual + c) > 74) {
      partes.push(atual);
      atual = '';
    }
    atual += c;
  }
  return [...partes, atual].join('\r\n ');
}

function horario(e, somarMin = 0) {
  const [h, m] = e.h.split(':').map(Number);
  const total = h * 60 + m + somarMin;
  const hhmm = [Math.floor(total / 60), total % 60].map((n) => String(n).padStart(2, '0')).join('');
  return `;TZID=${FUSO}:${e.d.replaceAll('-', '')}T${hhmm}00`;
}

function evento(e, alertas) {
  const notas = [e.o, 'Término estimado: o livreto traz só o início.', 'Fonte: Calendário de Reuniões 2027, Regional Jundiaí'];
  return [
    'BEGIN:VEVENT',
    `UID:${e.i}@reunioes-ministerio-2027`,
    `DTSTAMP:${carimbo}`,
    `DTSTART${horario(e)}`,
    `DTEND${horario(e, DURACAO_MIN[e.s] ?? DURACAO_PADRAO_MIN)}`,
    `SUMMARY:${esc(e.t)}`,
    ...(e.l === J ? [`LOCATION:${esc(e.l)}`, 'X-APPLE-TRAVEL-ADVISORY-BEHAVIOR:DISABLED', `X-APPLE-TRAVEL-DURATION;VALUE=DURATION:${DESLOCAMENTO}`] : []),
    `DESCRIPTION:${esc(notas.filter(Boolean).join('\n'))}`,
    ...alertas.flatMap((a) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(e.t)}`, `TRIGGER:-${a}`, 'END:VALARM']),
    'END:VEVENT',
  ];
}

function calendario(eventos, { alertas = ALERTAS, cabecalho = [] } = {}) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//reunioes-ministerio-2027//PT-BR',
    'CALSCALE:GREGORIAN',
    ...cabecalho,
    'BEGIN:VTIMEZONE',
    `TZID:${FUSO}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:-0300',
    'TZOFFSETTO:-0300',
    'TZNAME:-03',
    'END:STANDARD',
    'END:VTIMEZONE',
    ...eventos.flatMap((e) => evento(e, alertas)),
    'END:VCALENDAR',
  ].map(dobrar).join('\r\n') + '\r\n';
}

if (new Set(E.map((e) => e.i)).size !== E.length) throw new Error('Duas reuniões têm o mesmo id');
if (new Set(E.map(arquivo)).size !== E.length) throw new Error('Duas reuniões geram o mesmo arquivo .ics');

mkdirSync(saida, { recursive: true });
for (const e of E) writeFileSync(join(saida, arquivo(e)), calendario([e]));
const meus = E.filter((e) => e.k === 'c');
writeFileSync(join(saida, 'meus-compromissos.ics'), calendario(meus));
const assinatura = {
  alertas: ALERTAS_ASSINATURA,
  cabecalho: ['METHOD:PUBLISH', 'X-WR-CALNAME:Ministério 2027 (CJM)', `X-WR-TIMEZONE:${FUSO}`, 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H'],
};
writeFileSync(join(saida, 'assinatura-cjm.ics'), calendario(meus, assinatura));
console.log(`${E.length} reuniões, meus-compromissos.ics e assinatura-cjm.ics (${meus.length}) em ${saida}`);

import type { LangCode } from './i18n';

const LANG_BCP47: Record<LangCode, string> = {
  ja: 'ja-JP',
  en: 'en-US',
  es: 'es-ES',
  pt: 'pt-BR',
  vi: 'vi-VN',
  zh: 'zh-CN',
  ko: 'ko-KR',
  tl: 'tl-PH',
  th: 'th-TH',
};

function toNaturalReading(text: string, lang: LangCode): string {
  const noEmoji = text.replace(/[^\p{L}\p{N}\p{P}\p{Z}ー〜！？。、]/gu, '');
  if (lang !== 'ja') return noEmoji;
  return noEmoji
    .replace(/1個|１コ|1コ/g, 'いっこ')
    .replace(/2個|２コ|2コ/g, 'にこ')
    .replace(/5個|５コ|5コ/g, 'ごこ')
    .replace(/怪獣/g, 'かいじゅう')
    .replace(/色/g, 'いろ')
    .replace(/形/g, 'かたち')
    .replace(/気分転換/g, 'きぶんてんかん')
    .replace(/順番/g, 'じゅんばん')
    .replace(/相棒/g, 'あいぼう')
    .replace(/脳トレ/g, 'のうとれ')
    .replace(/仕分け/g, 'しわけ')
    .replace(/Lv\./g, 'レベル');
}

function pickBestVoice(langCode: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const prefix = langCode.split('-')[0];
  const matched = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix) || (prefix === 'tl' && v.lang.toLowerCase().startsWith('fil')));
  if (matched.length === 0) return null;
  return (
    matched.find((v) => v.name.includes('Google') || v.name.includes('Natural')) ||
    matched.find((v) => /Kyoko|Nanami|Samantha|Monica|Luciana|Ting-Ting|Yuna|Kanya|Linh/i.test(v.name)) ||
    matched[0]
  );
}

async function tryVoicevoxSpeak(text: string): Promise<boolean> {
  try {
    const qUrl = 'http://127.0.0' + encodeURIComponent(text);
    const qRes = await fetch(qUrl, { method: 'POST' });
    if (!qRes.ok) return false;
    const query = await qRes.json();
    const sRes = await fetch('http://127.0.0', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query),
    });
    if (!sRes.ok) return false;
    const blob = await sRes.blob();
    const audio = new Audio(URL.createObjectURL(blob));
    await audio.play();
    return true;
  } catch {
    return false;
  }
}

export async function speakText(text: string, muted: boolean, lang: LangCode = 'ja') {
  if (muted || typeof window === 'undefined') return;
  const reading = toNaturalReading(text, lang);
  if (!reading.trim()) return;

  if (lang === 'ja') {
    const ok = await tryVoicevoxSpeak(reading);
    if (ok) return;
  }

  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const bcp47 = LANG_BCP47[lang];
    const uttr = new SpeechSynthesisUtterance(reading);
    uttr.lang = bcp47;
    const bestVoice = pickBestVoice(bcp47);
    if (bestVoice) uttr.voice = bestVoice;
    uttr.rate = 0.95;
    uttr.pitch = 1.02;
    window.speechSynthesis.speak(uttr);
  } catch {}
}

export function cleanChildSpeech(raw: string): string {
  return raw
    .replace(/(ええと|えーと|えっと|あのー|あのね|うーん|なんか|そのー|えー|まあ|um|uh|like|este|pues|então|à|ờ|那个|嗯)/gi, '')
    .replace(/[、。！？.,!?\s]+/g, '')
    .trim();
}

export function listenChildVoice(
  onResult: (cleanedText: string, rawText: string) => void,
  onError: () => void,
  lang: LangCode = 'ja'
) {
  const SpeechRec =
    (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => any }).webkitSpeechRecognition;

  if (!SpeechRec) {
    onError();
    return;
  }

  try {
    const rec = new SpeechRec();
    rec.lang = LANG_BCP47[lang];
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event: any) => {
      const raw = event.results?.[0]?.[0]?.transcript || '';
      onResult(cleanChildSpeech(raw) || raw, raw);
    };
    rec.onerror = () => onError();
    rec.start();
  } catch {
    onError();
  }
}

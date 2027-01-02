import { useState, useEffect } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import { type LangCode } from './i18n';
import { recordBehavior } from './aiObserver';

interface Choice { emoji: string; labelJa: string; labelEn: string; isSafe: boolean; resultJa: string; resultEn: string; }
interface SocialScenario { id?: string; emoji: string; situationJa: string; situationEn: string; choices: Choice[]; }
interface Props { lang: string; muted: boolean; noTextMode?: boolean; onAddStars: (n: number) => void; onClose?: () => void; initialTab?: 'smash' | 'social'; }

const FEELINGS = [
  { id: 'volcano', emoji: '🌋', ja: 'カッカ・いかり', en: 'Hot Anger', color: '#f97316' },
  { id: 'storm', emoji: '⛈️', ja: 'イライラ・もやもや', en: 'Stormy', color: '#eab308' },
  { id: 'cloud', emoji: '☁️', ja: 'しょんぼり・ふあん', en: 'Cloudy Sad', color: '#38bdf8' },
];

const SOCIAL_SCENARIOS: SocialScenario[] = [
  {
    id: 'toy',
    emoji: '🧸💢',
    situationJa: 'あそんでいた おもちゃを いきなり とられた！',
    situationEn: 'Someone suddenly took your toy!',
    choices: [
      { emoji: '👊', labelJa: 'たたく', labelEn: 'Hit or push', isSafe: false, resultJa: 'とられたら くやしいよね。でも たたく前に 言葉で つたえてみよう！', resultEn: 'Feeling mad is okay! Try using your words next time.' },
      { emoji: '✋🗣️', labelJa: '「かして」と言う', labelEn: 'Say "My turn" or call adult', isSafe: true, resultJa: '大正解！言葉か 大人をつかうと 自分が まもられるよ！', resultEn: 'Great job! Words or adults protect you!' },
    ],
  },
  {
    id: 'tease',
    emoji: '😝💢',
    situationJa: '「へたくそ！」「バカ！」と からかわれた！',
    situationEn: 'Someone teased you and called you names!',
    choices: [
      { emoji: '🤬', labelJa: 'やりかえす', labelEn: 'Hit back', isSafe: false, resultJa: 'イヤな気持ちになったね。深呼吸して その場から はなれてみよう！', resultEn: 'Hitting falls into their trap! Walk away!' },
      { emoji: '🚶💨', labelJa: 'その場をはなれる', labelEn: 'Ignore and walk away', isSafe: true, resultJa: '最強のガード！はなれた 君の 勝ちだよ！', resultEn: 'Ultimate shield! Walking away makes you the winner!' },
    ],
  },
  {
    id: 'change',
    emoji: '📅⚡',
    situationJa: 'たのしみにしていた 予定が きゅうに 変わった！',
    situationEn: 'A fun plan suddenly changed!',
    choices: [
      { emoji: '💥', labelJa: 'あばれる', labelEn: 'Throw things', isSafe: false, resultJa: 'きゅうに 変わると ビックリするよね！まず ふーっと 長く 息をはこう！', resultEn: 'Tantrums hurt more. Take a 3-second breath first!' },
      { emoji: '😮‍💨🔄', labelJa: 'ふーっとしんこきゅう', labelEn: 'Breathe 3s & pick plan B', isSafe: true, resultJa: 'すごい切り替え力！脳が どんどん 強くなっているよ！', resultEn: 'Amazing flexibility! Your brain is getting stronger!' },
    ],
  },
  {
    id: 'lose',
    emoji: '🎮😭',
    situationJa: 'ゲームや かけっこで 負けて くやしい！',
    situationEn: 'You lost a game and feel frustrated!',
    choices: [
      { emoji: '🗯️', labelJa: 'けとばす', labelEn: 'Yell and kick', isSafe: false, resultJa: '負けると くやしいよね！ひと息ついて つぎの チャンスを ねらおう！', resultEn: 'Losing feels tough! Take a deep breath and try again!' },
      { emoji: '👏✨', labelJa: '1回せのびする', labelEn: 'Stretch & say "Next time!"', isSafe: true, resultJa: 'かっこいい！負けても 切り替えられる人は みんなに 応援されるよ！', resultEn: 'Cool! Everyone cheers for someone who bounces back!' },
    ],
  },
];

export function AngerAndSocialDojo({ lang, muted, noTextMode = false, onAddStars, onClose, initialTab }: Props) {
  const [subTab, setSubTab] = useState<'calm' | 'social' | 'parent'>(initialTab === 'social' ? 'social' : 'calm');
  const [step, setStep] = useState<'label' | 'pulse' | 'reflect'>('label');
  const [picked, setPicked] = useState(FEELINGS[0]);
  const [inhale, setInhale] = useState(true);
  const [scIdx, setScIdx] = useState(0);
  const [scFeedback, setScFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [parentRunning, setParentRunning] = useState(false);
  const [parentSec, setParentSec] = useState(16);
  useEffect(() => {
    if (subTab !== 'calm' || step !== 'pulse') return;
    setInhale(true);
    let half = 0;
    const t = setInterval(() => {
      half += 1;
      if (half >= 6) { clearInterval(t); setStep('reflect'); playTone('win', muted); return; }
      setInhale(half % 2 === 0);
    }, 2500);
    return () => clearInterval(t);
  }, [subTab, step, muted]);

  useEffect(() => {
    if (!parentRunning) return;
    const t = setInterval(() => setParentSec((s) => (s <= 1 ? (setParentRunning(false), playTone('win', muted), 16) : s - 1)), 1000);
    return () => clearInterval(t);
  }, [parentRunning, muted]);

  const pickFeeling = (f: typeof FEELINGS[0]) => {
    setPicked(f); playTone("tap", muted); recordBehavior(250, true, "ruler_label"); setStep("pulse");
    if (!muted && lang === "ja") speakText(f.ja + "だね。光に合わせてゆっくり呼吸しよう", muted, lang as LangCode);
  };
  const sc = SOCIAL_SCENARIOS[scIdx % SOCIAL_SCENARIOS.length];
  return (
    <div style={{ background: '#0f172a', border: '2px solid #eab308', borderRadius: 20, padding: 14, marginBottom: 14, color: '#f8fafc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontWeight: 900, fontSize: 16, color: '#fde047' }}>{lang === 'ja' ? '🌙 ほのか鎮静＆対人道場' : 'Calm & Social Dojo'}</div>
        {onClose && <button onClick={onClose} style={{ background: '#1e293b', color: '#fde047', border: '1px solid #eab308', borderRadius: 10, padding: '4px 10px', cursor: 'pointer' }}>✕</button>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 12 }}>
        {(['calm', 'social', 'parent'] as const).map((t) => (
          <button key={t} onClick={() => { setSubTab(t); setStep('label'); }} style={{ padding: '8px 4px', borderRadius: 10, border: '1px solid #eab308', fontWeight: 800, fontSize: 12, background: subTab === t ? '#eab308' : '#1e293b', color: subTab === t ? '#0f172a' : '#fef08a', cursor: 'pointer' }}>
            {t === 'calm' ? '🌙 ほのか呼吸' : t === 'social' ? '🛡️ 修羅場練習' : '🛑 親ブレーキ'}
          </button>
        ))}
      </div>
      {subTab === 'calm' && (
        <div style={{ textAlign: 'center', padding: 14, background: '#1e293b', borderRadius: 16 }}>
          {step === 'label' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {FEELINGS.map((f) => (
                <button key={f.id} onClick={() => pickFeeling(f)} style={{ padding: 12, borderRadius: 14, border: `2px solid ${f.color}`, background: '#0f172a', color: '#f8fafc', cursor: 'pointer' }}>
                  <div style={{ fontSize: 36 }}>{f.emoji}</div>
                  {!noTextMode && <div style={{ fontSize: 12, fontWeight: 800, marginTop: 4 }}>{lang === 'ja' ? f.ja : f.en}</div>}
                </button>
              ))}
            </div>
          )}
          {step === 'pulse' && (
            <div style={{ padding: 24 }}><div style={{ fontSize: 32, marginBottom: 10 }}>{picked.emoji}</div>
              <div style={{ width: 96, height: 96, margin: '0 auto', borderRadius: '50%', background: 'radial-gradient(circle, rgba(253,224,71,0.55) 0%, rgba(15,23,42,0) 72%)', transform: `scale(${inhale ? 1.45 : 0.75})`, transition: 'transform 2.5s ease-in-out', willChange: 'transform' }} />
              {!noTextMode && <div style={{ marginTop: 18, fontSize: 13, color: '#fef08a', opacity: 0.85 }}>{inhale ? '… ゆっくり すう …' : '… 静かに はく …'}</div>}
            </div>
          )}
          {step === 'reflect' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[{ e: '💧', t: 'おみず' }, { e: '🗣️', t: 'ことば' }, { e: '🧸', t: 'すきなこと' }, { e: '🛋️', t: 'やすむ' }].map((x) => (
                <button key={x.e} onClick={() => { playTone('win', muted); onAddStars(2); setStep('label'); }} style={{ padding: 10, borderRadius: 12, border: '1px solid #eab308', background: '#0f172a', color: '#fef08a', cursor: 'pointer' }}>
                  <div style={{ fontSize: 26 }}>{x.e}</div>{!noTextMode && <div style={{ fontSize: 12 }}>{x.t}</div>}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. 対人・修羅場シミュレーション */}
      {subTab === 'social' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 46, marginBottom: 6 }}>{sc.emoji}</div>
          <div style={{ fontWeight: 900, fontSize: 15, color: '#0f172a', marginBottom: 10 }}>
            {lang === 'ja' ? sc.situationJa : sc.situationEn}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {sc.choices.map((c, idx) => (
              <button
                key={idx}
                onClick={() => {
                  recordBehavior(1000, c.isSafe, 'social_sim');
                  if (c.isSafe) {
                    playTone('win', muted);
                    onAddStars(2);
                  } else {
                    playTone('tap', muted);
                  }
                  const msg = lang === 'ja' ? c.resultJa : c.resultEn;
                  setScFeedback({ ok: c.isSafe, text: msg });
                  if (!muted) speakText(msg, muted, lang as LangCode);
                }}
                style={{ padding: 12, borderRadius: 14, border: '2px solid #bae6fd', background: '#f0f9ff', cursor: 'pointer' }}
              >
                <div style={{ fontSize: 32 }}>{c.emoji}</div>
                {!noTextMode && <div style={{ fontSize: 13, fontWeight: 800, color: '#0369a1', marginTop: 4 }}>{lang === 'ja' ? c.labelJa : c.labelEn}</div>}
              </button>
            ))}
          </div>
          {scFeedback && (
            <div style={{ marginTop: 10, padding: 10, borderRadius: 12, background: scFeedback.ok ? '#dcfce7' : '#fee2e2', color: scFeedback.ok ? '#166534' : '#991b1b', fontWeight: 800, fontSize: 14 }}>
              {scFeedback.text}
              <div style={{ marginTop: 6 }}>
                <button
                  onClick={() => { setScIdx((i) => i + 1); setScFeedback(null); }}
                  style={{ padding: '6px 14px', borderRadius: 10, border: 'none', background: '#0284c7', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
                >
                  {lang === 'ja' ? 'つぎの問題へ ▶' : 'Next ▶'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. 親用：6秒＋10秒深呼吸アンガーブレーキ */}
      {subTab === 'parent' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 14, textAlign: 'center' }}>
          <div style={{ fontWeight: 900, fontSize: 15, color: '#065f46', marginBottom: 6 }}>
            {lang === 'ja' ? '怒鳴る・手を上げる前の「6秒＋10秒ブレーキ」' : '6s Adrenaline + 10s Breathing Brake'}
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.6, color: '#1f2937', marginBottom: 10 }}>
            {lang === 'ja'
              ? '【やり方】①最初の6秒：口を閉じて1歩離れる → ②次の4秒：鼻から息を吸う → ③最後の6秒：口からゆっくり吐き切る！'
              : 'Adrenaline peaks for 6s. Follow with 4s inhale + 6s exhale (10s) to reset.'}
          </div>
          {!parentRunning ? (
            <button
              onClick={() => { setParentSec(16); setParentRunning(true); playTone('tap', muted); }}
              style={{ padding: '14px 24px', borderRadius: 16, border: 'none', background: '#059669', color: '#fff', fontWeight: 900, fontSize: 16, cursor: 'pointer' }}
            >
              🛑 {lang === 'ja' ? '今すぐ16秒ブレーキを開始' : 'Start 16s Brake Now'}
            </button>
          ) : (
            <div>
              <div style={{ fontSize: 56, fontWeight: 900, color: parentSec > 10 ? '#dc2626' : '#059669' }}>
                {parentSec}s
              </div>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#1f2937' }}>
                {parentSec > 10
                  ? '✋ 最初の6秒：何も言わず口を閉じて待つ'
                  : parentSec > 6
                  ? '🌬️ 4秒かけて 鼻からゆっくり吸う'
                  : '😮‍💨 6秒かけて 口から長く吐ききる'}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

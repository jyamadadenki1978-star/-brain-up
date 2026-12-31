import { useState, useEffect } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import type { LangCode } from './i18n';
import { recordBehavior } from './aiObserver';

interface Props {
  lang: string;
  muted: boolean;
  noTextMode?: boolean;
  onAddStars: (n: number) => void;
  onClose?: () => void;
  initialTab?: 'smash' | 'social';
}

interface SocialScenario {
  id: string;
  emoji: string;
  situationJa: string;
  situationEn: string;
  choices: {
    emoji: string;
    labelJa: string;
    labelEn: string;
    isSafe: boolean;
    resultJa: string;
    resultEn: string;
  }[];
}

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
      { emoji: '💥', labelJa: 'あばれる', labelEn: 'Throw things', isSafe: false, resultJa: 'あばれると もっと つらくなる。まず 3秒 深呼吸しよう！', resultEn: 'Tantrums hurt more. Take a 3-second breath first!' },
      { emoji: '😮‍💨🔄', labelJa: '3秒しんこきゅう', labelEn: 'Breathe 3s & pick plan B', isSafe: true, resultJa: 'すごい切り替え力！脳が どんどん 強くなっているよ！', resultEn: 'Amazing flexibility! Your brain is getting stronger!' },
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
  const [subTab, setSubTab] = useState<'smash' | 'social' | 'parent'>(initialTab || 'smash');

  // 1. イライラ爆発道場（岩破壊 → 3秒深呼吸 → 振り返り）
  const [smashStep, setSmashStep] = useState<'hit' | 'breathe' | 'reflect'>('hit');
  const [hp, setHp] = useState<number>(10);
  const [breathePhase, setBreathePhase] = useState<'in' | 'out'>('in');
  const [breatheCount, setBreatheCount] = useState<number>(3);
  const [, setBreatheRounds] = useState<number>(0);

  // 2. 対人シミュレーション
  const [scIdx, setScIdx] = useState<number>(0);
  const [scFeedback, setScFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // 3. 親用 6秒+10秒アンガーブレーキ
  const [parentRunning, setParentRunning] = useState<boolean>(false);
  const [parentSec, setParentSec] = useState<number>(16);

  useEffect(() => {
    if (subTab !== 'smash' || smashStep !== 'breathe') return;
    let tick = 0; // 1サイクル9秒(吸う3秒+吐く6秒) × 3回 = 27秒
    setBreathePhase('in');
    setBreatheCount(3);
    let timer: ReturnType<typeof setInterval> | null = null;
    const delayId = setTimeout(() => {
      if (lang === 'ja') speakText('すってー', muted, lang as LangCode);
      timer = setInterval(() => {
        tick += 1;
        if (tick >= 10) {
          if (timer) clearInterval(timer);
          setSmashStep('reflect');
          playTone('win', muted);
          if (lang === 'ja') speakText('おしまい！とっても じょうずに できたね', muted, lang as LangCode);
          return;
        }
        const secInCycle = tick % 5; // 0..2:吸う(3秒), 3..8:吐く(6秒)
        const isIn = secInCycle < 2;
        const remain = isIn ? (2 - secInCycle) : (3 - (secInCycle - 2));
        setBreathePhase(isIn ? 'in' : 'out');
        setBreatheCount(remain);
        if (secInCycle === 0 && lang === 'ja') {
          speakText('すってー', muted, lang as LangCode);
        } else if (secInCycle === 2 && lang === 'ja') {
          speakText('はいてー', muted, lang as LangCode);
        }
      }, 1000);
    }, 2500);
    return () => {
      clearTimeout(delayId);
      if (timer) clearInterval(timer);
    };
  }, [subTab, smashStep, muted, lang]);

  useEffect(() => {
    if (!parentRunning) return;
    const timer = setInterval(() => {
      setParentSec((s) => {
        if (s <= 1) {
          setParentRunning(false);
          playTone('win', muted);
          return 16;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [parentRunning, muted]);

  const handleSmash = () => {
    playTone('tap', muted);
    if (hp > 1) {
      setHp(hp - 1);
    } else {
      setHp(0); recordBehavior(250, true, 'anger_smash');
      setSmashStep('breathe');
      setBreathePhase('in');
      setBreatheCount(3);
      setBreatheRounds(0);
      speakText(lang === 'ja' ? 'やったね！いわが われたよ！ふぅーっ、ゆっくり しんこきゅう しようね' : 'Great job! Now breathe slowly', muted, lang as LangCode);
    }
  };

  const resetSmash = () => {
    setHp(10);
    setSmashStep('hit');
  };

  const scenario = SOCIAL_SCENARIOS[scIdx % SOCIAL_SCENARIOS.length];

  return (
    <div style={{ background: '#fff7ed', border: '3px solid #fb923c', borderRadius: 20, padding: 14, marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontWeight: 900, fontSize: 17, color: '#c2410c' }}>
          {initialTab === 'social' ? (lang === 'ja' ? '🛡️ おともだち・トラブル練習' : 'Social Practice') : (lang === 'ja' ? '💥 イライラ爆発＆クールダウン' : 'Cool-Down Smash')}
        </div>
        {onClose && (
          <button onClick={onClose} style={{ background: '#fed7aa', border: 'none', borderRadius: 12, padding: '6px 12px', fontWeight: 800, cursor: 'pointer' }}>
            ✕
          </button>
        )}
      </div>

      {/* 3モード切替ボタン */}
      {!initialTab && (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 12 }}>
        <button
          onClick={() => { setSubTab('smash'); resetSmash(); }}
          style={{ padding: '10px 4px', borderRadius: 12, border: 'none', fontWeight: 800, fontSize: 13, background: subTab === 'smash' ? '#ea580c' : '#ffedd5', color: subTab === 'smash' ? '#fff' : '#9a3412', cursor: 'pointer' }}
        >
          🪨 {noTextMode ? '💥' : (lang === 'ja' ? 'いわ破壊' : 'Smash')}
        </button>
        <button
          onClick={() => { setSubTab('social'); setScFeedback(null); }}
          style={{ padding: '10px 4px', borderRadius: 12, border: 'none', fontWeight: 800, fontSize: 13, background: subTab === 'social' ? '#0284c7' : '#e0f2fe', color: subTab === 'social' ? '#fff' : '#075985', cursor: 'pointer' }}
        >
          🛡️ {noTextMode ? '🤝' : (lang === 'ja' ? '修羅場練習' : 'Social Sim')}
        </button>

      </div>
      )}

      {/* 1. 子ども用：岩破壊 → 3秒深呼吸 → 振り返り */}
      {subTab === 'smash' && (
        <div style={{ textAlign: 'center', padding: 10, background: '#fff', borderRadius: 16 }}>
          {smashStep === 'hit' && (
            <>
              {!noTextMode && (
                <div style={{ fontWeight: 800, fontSize: 15, color: '#9a3412', marginBottom: 8 }}>
                  {lang === 'ja' ? 'イライラ岩を 連打（れんだ）で ぶっこわせ！' : 'Tap fast to smash the anger rock!'}
                </div>
              )}
              <button
                onClick={handleSmash}
                style={{
                  width: 160, height: 160, borderRadius: '50%', border: '4px solid #f97316',
                  background: 'radial-gradient(circle, #ffedd5, #fdba74)', fontSize: 72,
                  cursor: 'pointer', transform: `scale(${0.85 + (hp / 10) * 0.35})`, transition: 'transform 0.06s', willChange: 'transform', touchAction: 'manipulation'
                }}
              >
                {hp > 6 ? '🪨' : hp > 3 ? '🌋' : '💥'}
              </button>
              <div style={{ marginTop: 8, fontWeight: 900, fontSize: 18, color: '#ea580c' }}>
                HP: {'❤️'.repeat(Math.min(hp, 5))} ({hp})
              </div>
            </>
          )}

          {smashStep === 'breathe' && (
            <div style={{ padding: 12 }}>
              <div style={{ fontSize: 64, marginBottom: 6 }}>{breathePhase === 'in' ? '🌬️' : '😮‍💨'}</div>
              <div style={{ fontWeight: 900, fontSize: 22, color: '#0284c7' }}>
                {breathePhase === 'in'
                  ? (lang === 'ja' ? '3びょう すってー……〜' : 'Breathe IN (3s)')
                  : (lang === 'ja' ? '6びょう はいてー……' : 'Breathe OUT (3s)')}
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, color: '#0369a1', margin: '8px 0' }}>{breatheCount}</div>
            </div>
          )}

          {smashStep === 'reflect' && (
            <div style={{ padding: 8 }}>
              <div style={{ fontSize: 44 }}>🌈✨</div>
              {!noTextMode && (
                <div style={{ fontWeight: 800, fontSize: 15, color: '#15803d', marginBottom: 10 }}>
                  {lang === 'ja' ? 'おちついたね！つぎは どうする？ 絵をえらぼう' : 'Calm now! Pick your next move:'}
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  { e: '💧', t: 'おみずをのむ' },
                  { e: '🗣️', t: 'ことばでつたえる' },
                  { e: '🧸', t: 'すきなことをする' },
                  { e: '🛋️', t: 'すこし休む' },
                ].map((item) => (
                  <button
                    key={item.e}
                    onClick={() => {
                      playTone('win', muted);
                      onAddStars(2);
                      resetSmash();
                    }}
                    style={{ padding: 12, borderRadius: 14, border: '2px solid #86efac', background: '#f0fdf4', fontSize: 28, cursor: 'pointer' }}
                  >
                    <div>{item.e}</div>
                    {!noTextMode && <div style={{ fontSize: 12, fontWeight: 800, color: '#166534' }}>{item.t}</div>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. 対人・修羅場シミュレーション */}
      {subTab === 'social' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 46, marginBottom: 6 }}>{scenario.emoji}</div>
          <div style={{ fontWeight: 900, fontSize: 15, color: '#0f172a', marginBottom: 10 }}>
            {lang === 'ja' ? scenario.situationJa : scenario.situationEn}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {scenario.choices.map((c, idx) => (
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

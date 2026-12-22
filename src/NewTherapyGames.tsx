import React, { useState, useRef } from 'react';
import { playTone } from './sound';
function speakAudioPrompt(text: string, lang: string, muted: boolean) {
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ja' ? 'ja-JP' : 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch {}
}
import { recordBehavior } from './aiObserver';
import type { LangCode } from './i18n';

interface NewGameProps {
  lang: LangCode;
  muted: boolean;
  onAddStars: (n: number) => void;
}

/* ============================================================================
 * 1. 🐛 ちょうちょに なろう！（作業療法・線なぞり＆5段階ちょうちょ進化）
 * ============================================================================ */
const BUTTERFLY_STAGES = [
  { lv: 1, name: '🟡 モンキチョウ（かわいい きいろいちょうちょ）', icon: '🦋', color: '#eab308', desc: 'まっすぐな みちを ゆっくり なぞろう！' },
  { lv: 2, name: '🔵 ルリシジミ（キラキラ あおい ほうせきのちょうちょ）', icon: '🦋', color: '#0284c7', desc: 'ゆるやかな なみの みちを なぞろう！' },
  { lv: 3, name: '🟠 アゲハチョウ（りっぱな もようの ちょうちょ）', icon: '🦋', color: '#ea580c', desc: 'おおきな Sじカーブを はみださずに なぞろう！' },
  { lv: 4, name: '🟣 オオムラサキ（にほんの くにちょう・むらさきちょうちょ）', icon: '🦋', color: '#7c3aed', desc: 'カクカク まがる ジグザグみちを すすめ！' },
  { lv: 5, name: '🌈✨ 伝説の 虹色ゴールデンスター蝶', icon: '🦋', color: '#db2777', desc: 'ぐるっと まわる 達人めいろに ちょうせん！' },
];

const PATH_POINTS: Record<number, { x: number; y: number }[]> = {
  1: [{ x: 40, y: 110 }, { x: 150, y: 110 }, { x: 260, y: 110 }],
  2: [{ x: 35, y: 130 }, { x: 95, y: 75 }, { x: 160, y: 145 }, { x: 225, y: 75 }, { x: 265, y: 110 }],
  3: [{ x: 40, y: 50 }, { x: 240, y: 50 }, { x: 240, y: 110 }, { x: 60, y: 110 }, { x: 60, y: 170 }, { x: 260, y: 170 }],
  4: [{ x: 35, y: 165 }, { x: 85, y: 55 }, { x: 145, y: 165 }, { x: 205, y: 55 }, { x: 265, y: 155 }],
  5: [{ x: 35, y: 180 }, { x: 35, y: 40 }, { x: 265, y: 40 }, { x: 265, y: 175 }, { x: 95, y: 175 }, { x: 95, y: 95 }, { x: 205, y: 95 }, { x: 205, y: 135 }],
};

export const ButterflyTraceGame: React.FC<NewGameProps> = ({ muted, onAddStars }) => {
  const [lv, setLv] = useState<number>(1);
  const [progressIdx, setProgressIdx] = useState<number>(0);
  const [dragging, setDragging] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [offTrackMsg, setOffTrackMsg] = useState<string>('');
  const [unlockedLvs, setUnlockedLvs] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('hk_butterflies') || '[]'); } catch { return []; }
  });
  const svgRef = useRef<SVGSVGElement | null>(null);

  const pts = PATH_POINTS[lv] || PATH_POINTS[1];
  const stage = BUTTERFLY_STAGES[lv - 1];
  const tolerance = Math.max(24, 42 - lv * 3); // レベルが上がるほど道幅がシビアに

  const resetStage = (nextLv = lv) => {
    setLv(nextLv);
    setProgressIdx(0);
    setDragging(false);
    setCompleted(false);
    setOffTrackMsg('');
  };

  const getSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 300,
      y: ((clientY - rect.top) / rect.height) * 210,
    };
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!dragging || completed) return;
    const pos = getSvgCoords(clientX, clientY);
    if (!pos) return;

    const nextTarget = pts[Math.min(progressIdx + 1, pts.length - 1)];
    const currTarget = pts[progressIdx];

    // 次のチェックポイントに近づいたら前進
    const distNext = Math.hypot(pos.x - nextTarget.x, pos.y - nextTarget.y);
    if (distNext <= tolerance) {
      const nextIdx = progressIdx + 1;
      setProgressIdx(nextIdx);
      setOffTrackMsg('');
      playTone('tap', muted);
      if (nextIdx >= pts.length - 1) {
        setCompleted(true);
        setDragging(false);
        playTone('win', muted);
        recordBehavior(1500, true, 'butterfly_trace');
        onAddStars(lv >= 4 ? 2 : 1);
        if (!unlockedLvs.includes(lv)) {
          const updated = [...unlockedLvs, lv];
          setUnlockedLvs(updated);
          localStorage.setItem('hk_butterflies', JSON.stringify(updated));
        }
      }
      return;
    }

    // 線分からの距離を計算して大きくはみ出したら優しく戻す
    const dx = nextTarget.x - currTarget.x;
    const dy = nextTarget.y - currTarget.y;
    const lenSq = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((pos.x - currTarget.x) * dx + (pos.y - currTarget.y) * dy) / lenSq));
    const projX = currTarget.x + t * dx;
    const projY = currTarget.y + t * dy;
    const distLine = Math.hypot(pos.x - projX, pos.y - projY);

    if (distLine > tolerance + 16) {
      setDragging(false);
      playTone('lose', muted);
      setOffTrackMsg('💡 みちから はずれたよ！🐛 イモムシさんを もう1かい ゆっくり なぞってみよう！');
    }
  };

  const currentPos = pts[progressIdx];
  const goalPos = pts[pts.length - 1];
  const polyStr = pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div style={{ background: '#ffffff', borderRadius: 18, padding: 14, border: '2px solid #86efac', textAlign: 'center' }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#166534', marginBottom: 6 }}>
        🐛 ちょうちょに なろう！（ゆびで せんを なぞろう）
      </div>

      {/* レベル選択バー */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => { playTone('tap', muted); resetStage(n); }}
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              border: lv === n ? '2px solid #16a34a' : '1px solid #cbd5e1',
              background: lv === n ? '#dcfce7' : '#f8fafc',
              color: lv === n ? '#14532d' : '#475569',
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Lv.{n} {unlockedLvs.includes(n) ? '🦋' : ''}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: '#0f766e', marginBottom: 8 }}>
        {stage.desc}
      </div>

      {offTrackMsg && (
        <div style={{ background: '#fef3c7', color: '#92400e', padding: '8px 10px', borderRadius: 10, fontSize: 12.5, fontWeight: 800, marginBottom: 8 }}>
          {offTrackMsg}
        </div>
      )}

      {completed ? (
        <div style={{ background: 'linear-gradient(135deg, #fef9c3 0%, #dcfce7 100%)', borderRadius: 16, padding: 16, border: '2px solid #eab308' }}>
          <div style={{ fontSize: 54, lineHeight: 1.1 }}>🦋✨🌸</div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#14532d', marginTop: 6 }}>
            やったね！Lv.{lv} クリア！
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: stage.color, marginTop: 4 }}>
            {stage.name} に へんしんしたよ！
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
            <button
              type="button"
              onClick={() => resetStage(lv)}
              style={{ padding: '8px 16px', borderRadius: 999, border: '1px solid #94a3b8', background: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
            >
              🔁 もう1かい
            </button>
            {lv < 5 && (
              <button
                type="button"
                onClick={() => { playTone('tap', muted); resetStage(lv + 1); }}
                style={{ padding: '8px 18px', borderRadius: 999, border: 'none', background: '#16a34a', color: '#fff', fontWeight: 900, fontSize: 14, cursor: 'pointer' }}
              >
                ⬆️ つぎの ちょうちょ（Lv.{lv + 1}）へ！
              </button>
            )}
          </div>
        </div>
      ) : (
        <div style={{ touchAction: 'none', userSelect: 'none' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 300 210"
            style={{ width: '100%', maxWidth: 340, height: 210, background: '#f0fdf4', borderRadius: 14, border: '2px dashed #4ade80' }}
            onPointerDown={(e) => {
              const pos = getSvgCoords(e.clientX, e.clientY);
              if (pos && Math.hypot(pos.x - currentPos.x, pos.y - currentPos.y) <= 45) {
                setDragging(true);
                setOffTrackMsg('');
              }
            }}
            onPointerMove={(e) => handleMove(e.clientX, e.clientY)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            {/* 道 */}
            <polyline points={polyStr} fill="none" stroke="#bbf7d0" strokeWidth={tolerance * 1.4} strokeLinecap="round" strokeLinejoin="round" />
            <polyline points={polyStr} fill="none" stroke="#22c55e" strokeWidth={4} strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" />
            {/* ゴール */}
            <text x={goalPos.x} y={goalPos.y + 10} fontSize="28" textAnchor="middle">🌸</text>
            {/* イモムシ（現在地） */}
            <circle cx={currentPos.x} cy={currentPos.y} r="22" fill={dragging ? '#fde047' : '#ffffff'} stroke="#16a34a" strokeWidth="3" />
            <text x={currentPos.x} y={currentPos.y + 9} fontSize="24" textAnchor="middle">🐛</text>
          </svg>
          <div style={{ fontSize: 12, color: '#475569', marginTop: 6, fontWeight: 700 }}>
            👆 🐛イモムシを ゆびで おさえたまま、🌸おはなまで ゆっくり なぞろう！
          </div>
        </div>
      )}

      {/* ちょうちょ進化図鑑バー */}
      <div style={{ marginTop: 10, padding: '6px 10px', background: '#f8fafc', borderRadius: 10, fontSize: 12, color: '#334155', fontWeight: 700 }}>
        🦋 あつめた ちょうちょ図鑑：{unlockedLvs.length} / 5 しゅるい
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. 👂 みみできく きおく（聴覚ワーキングメモリ・高レベル逆唱あり）
 * ============================================================================ */
const AUDIO_ITEMS = [
  { id: 'apple', emoji: '🍎', name: 'りんご' },
  { id: 'car', emoji: '🚗', name: 'くるま' },
  { id: 'dog', emoji: '🐶', name: 'いぬ' },
  { id: 'banana', emoji: '🍌', name: 'ばなな' },
  { id: 'train', emoji: '🚃', name: 'でんしゃ' },
  { id: 'cat', emoji: '🐱', name: 'ねこ' },
  { id: 'ball', emoji: '⚽', name: 'ぼーる' },
  { id: 'book', emoji: '📘', name: 'えほん' },
];

export const AuditoryMemoryGame: React.FC<NewGameProps> = ({ lang, muted, onAddStars }) => {
  const [lv, setLv] = useState<number>(1);
  const [phase, setPhase] = useState<'idle' | 'listening' | 'input' | 'result'>('idle');
  const [targetSeq, setTargetSeq] = useState<typeof AUDIO_ITEMS>([]);
  const [picked, setPicked] = useState<typeof AUDIO_ITEMS>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const countForLv = lv === 1 ? 2 : lv === 2 ? 3 : lv === 3 ? 4 : lv === 4 ? 3 : 4;
  const isReverse = lv >= 4; // Lv.4以上は「ぎゃくのじゅんばん（逆唱）」に進化！

  const speakSequence = (seq: typeof AUDIO_ITEMS, reverseMode: boolean) => {
    setPhase('listening');
    const names = seq.map((x) => x.name).join(' 、 ');
    const prompt = reverseMode
      ? `${names} 。 いわれたのと ぎゃくの じゅんばんで おしてね！`
      : `${names} 、 を じゅんばんに おしてね！`;
    speakAudioPrompt(prompt, lang, muted);
    const waitMs = Math.max(2200, seq.length * 1100 + 1200);
    setTimeout(() => setPhase('input'), waitMs);
  };

  const startRound = (nextLv = lv) => {
    playTone('tap', muted);
    const cnt = nextLv === 1 ? 2 : nextLv === 2 ? 3 : nextLv === 3 ? 4 : nextLv === 4 ? 3 : 4;
    const rev = nextLv >= 4;
    const shuffled = [...AUDIO_ITEMS].sort(() => Math.random() - 0.5).slice(0, cnt);
    setTargetSeq(shuffled);
    setPicked([]);
    setFeedback(null);
    speakSequence(shuffled, rev);
  };

  const handlePick = (item: (typeof AUDIO_ITEMS)[0]) => {
    if (phase !== 'input') return;
    playTone('tap', muted);
    const nextPicked = [...picked, item];
    setPicked(nextPicked);

    const expected = isReverse ? [...targetSeq].reverse() : targetSeq;
    if (nextPicked.length === expected.length) {
      const ok = nextPicked.every((x, i) => x.id === expected[i].id);
      recordBehavior(1200, ok, 'auditory_memory');
      if (ok) {
        playTone('win', muted);
        onAddStars(isReverse ? 2 : 1);
        setFeedback({
          ok: true,
          msg: `🎉 だいせいかい！ 耳でしっかり おぼえられたね！${isReverse ? '（ぎゃくの じゅんばんクリアすごい！）' : ''}`,
        });
      } else {
        playTone('lose', muted);
        const ansStr = expected.map((x) => `${x.emoji}${x.name}`).join(' → ');
        const myStr = nextPicked.map((x) => `${x.emoji}${x.name}`).join(' → ');
        setFeedback({
          ok: false,
          msg: `ざんねん！ せいかいは【 ${ansStr} 】だったよ！（あなた：【 ${myStr} 】）`,
        });
      }
      setPhase('result');
    }
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: 18, padding: 14, border: '2px solid #93c5fd', textAlign: 'center' }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#1e3a8a', marginBottom: 6 }}>
        👂 みみできく きおく（おとを きいて おぼえよう）
      </div>

      {/* レベル選択 */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => { setLv(n); setPhase('idle'); }}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border: lv === n ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: lv === n ? '#dbeafe' : '#f8fafc',
              color: lv === n ? '#1e40af' : '#475569',
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Lv.{n}{n >= 4 ? '(ぎゃく)' : ''}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0369a1', marginBottom: 10 }}>
        {isReverse
          ? `🔥 チャレンジLv.${lv}：きこえた ${countForLv}こを【ぎゃくの じゅんばん】で おそう！`
          : `🌱 Lv.${lv}：こえで きこえた ${countForLv}こを おなじ じゅんばんで おそう！`}
      </div>

      {phase === 'idle' && (
        <button
          type="button"
          onClick={() => startRound(lv)}
          className="bouncy-btn btn-pink"
        >
          👂 こえを きいて スタート！
        </button>
      )}

      {phase === 'listening' && (
        <div style={{ padding: 20, background: '#eff6ff', borderRadius: 16, border: '2px dashed #60a5fa' }}>
          <div style={{ fontSize: 48 }}>👂🔊</div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#1d4ed8', marginTop: 6 }}>
            よーく みみを すませて きいてね……！
          </div>
        </div>
      )}

      {phase === 'input' && (
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#1e40af', marginBottom: 8 }}>
            👆 {isReverse ? 'ぎゃくの じゅんばんで' : 'きこえた じゅんばんで'} タップしてね！（あと {countForLv - picked.length}こ）
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 10 }}>
            {Array.from({ length: countForLv }).map((_, i) => (
              <span key={i} style={{ width: 44, height: 44, borderRadius: 12, background: '#f1f5f9', border: '2px solid #93c5fd', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                {picked[i] ? picked[i].emoji : '？'}
              </span>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 10 }}>
            {AUDIO_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePick(item)}
                style={{ padding: '10px 4px', borderRadius: 14, border: '2px solid #bfdbfe', background: '#eff6ff', cursor: 'pointer', fontWeight: 800 }}
              >
                <div style={{ fontSize: 28 }}>{item.emoji}</div>
                <div style={{ fontSize: 12, color: '#1e3a8a' }}>{item.name}</div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => speakSequence(targetSeq, isReverse)}
            style={{ padding: '8px 16px', borderRadius: 999, border: '2px solid #38bdf8', background: '#e0f2fe', color: '#0369a1', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
          >
            🔊 もう1かい きく
          </button>
        </div>
      )}

      {phase === 'result' && feedback && (
        <div style={{ padding: 14, borderRadius: 14, background: feedback.ok ? '#dcfce7' : '#fef2f2', border: `2px solid ${feedback.ok ? '#22c55e' : '#f87171'}` }}>
          <div style={{ fontSize: 14.5, fontWeight: 900, color: feedback.ok ? '#14532d' : '#991b1b', lineHeight: 1.5 }}>
            {feedback.msg}
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 10 }}>
            <button
              type="button"
              onClick={() => startRound(lv)}
              style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#2563eb', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
            >
              🔁 つぎの もんだい
            </button>
            {feedback.ok && lv < 5 && (
              <button
                type="button"
                onClick={() => { setLv(lv + 1); startRound(lv + 1); }}
                style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#16a34a', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
              >
                ⬆️ Lv.{lv + 1} へステップアップ！
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. ✏️ つくえの おかたづけ（TEACCH定位置整理・くしゃくしゃプリント＝📮だす箱！）
 * ============================================================================ */
type DeskZone = 'tray' | 'drawer1' | 'shelf' | 'trash';

const DESK_ZONES: { id: DeskZone; label: string; guide: string; color: string }[] = [
  { id: 'tray', label: '📮 おうちの人に出す箱', guide: 'テスト・しゅくだい・おたより・くしゃくしゃプリント', color: '#f97316' },
  { id: 'drawer1', label: '✏️ 1だんめ（ぶんぼうぐ）', guide: 'えんぴつ・けしごむ・はさみ・のり', color: '#3b82f6' },
  { id: 'shelf', label: '📚 ほんたて', guide: 'きょうかしょ・ドリル・えほん', color: '#10b981' },
  { id: 'trash', label: '🗑️ ゴミばこ', guide: 'けしかす・おかしのふくろ・つかったティッシュ', color: '#64748b' },
];

const DESK_ITEMS: { emoji: string; name: string; zone: DeskZone; hint: string }[] = [
  { emoji: '📄', name: 'くしゃくしゃの紙（よく見たらおたより！）', zone: 'tray', hint: 'くしゃくしゃに丸まっていても、よく見たら大事な「おたより・プリント」だよ！ゴミ箱じゃなく『📮 おうちの人に出す箱』に入れようね！' },
  { emoji: '💯', name: 'かえってきた テスト', zone: 'tray', hint: 'テストやプリントは引き出しの奥に入れると忘れちゃうよ！『📮 おうちの人に出す箱』に置こうね！' },
  { emoji: '📝', name: 'しゅくだい プリント', zone: 'tray', hint: 'しゅくだいプリントはおうちの人に確認してもらうから『📮 おうちの人に出す箱』が定位置だよ！' },
  { emoji: '✏️', name: 'えんぴつ', zone: 'drawer1', hint: 'えんぴつなどの文房具は、一番上の『✏️ 1だんめ（ぶんぼうぐ）』にしまおう！' },
  { emoji: '🧼', name: 'けしごむ', zone: 'drawer1', hint: 'けしごむは『✏️ 1だんめ（ぶんぼうぐ）』に入れるとすぐ見つかるよ！' },
  { emoji: '✂️', name: 'はさみ', zone: 'drawer1', hint: 'はさみは『✏️ 1だんめ（ぶんぼうぐ）』に安全にしまおうね！' },
  { emoji: '📘', name: 'こくごの きょうかしょ', zone: 'shelf', hint: '教科書や本は引き出しじゃなく『📚 ほんたて』に立てて並べよう！' },
  { emoji: '📕', name: 'さんすう ドリル', zone: 'shelf', hint: 'ドリルは『📚 ほんたて』に立てておくとパッと取り出せるよ！' },
  { emoji: '🗑️', name: 'けしかす', zone: 'trash', hint: 'けしかすは『🗑️ ゴミばこ』に捨てて、机をスッキリさせよう！' },
  { emoji: '🍬', name: 'おかしの からふくろ', zone: 'trash', hint: 'お菓子の袋は『🗑️ ゴミばこ』に入れようね！' },
];

export const DeskTidyGame: React.FC<NewGameProps> = ({ muted, onAddStars }) => {
  const [lv, setLv] = useState<number>(1);
  const [queue, setQueue] = useState<typeof DESK_ITEMS>(() => [...DESK_ITEMS].sort(() => Math.random() - 0.5).slice(0, 5));
  const [idx, setIdx] = useState<number>(0);
  const [coachMsg, setCoachMsg] = useState<string>('');
  const [score, setScore] = useState<number>(0);

  const hideGuide = lv >= 3; // Lv.3はお手本ガイドを隠して記憶だけで挑戦！
  const current = queue[idx];
  const isFinished = idx >= queue.length;

  const restart = (nextLv = lv) => {
    setLv(nextLv);
    const pool = nextLv === 1
      ? DESK_ITEMS.filter((x) => x.zone === 'drawer1' || x.zone === 'trash') // Lv.1は2択から安心スタート
      : DESK_ITEMS; // Lv.2〜3は「📮 だす箱（テスト・くしゃくしゃプリント）」含む全4か所！
    setQueue([...pool].sort(() => Math.random() - 0.5).slice(0, 5));
    setIdx(0);
    setCoachMsg('');
    setScore(0);
  };

  const activeZones = lv === 1
    ? DESK_ZONES.filter((z) => z.id === 'drawer1' || z.id === 'trash')
    : DESK_ZONES;

  const handleSort = (chosen: DeskZone) => {
    if (!current) return;
    if (chosen === current.zone) {
      playTone('win', muted);
      recordBehavior(900, true, 'desk_tidy');
      setScore((s) => s + 1);
      setCoachMsg(`⭕ せいかい！「${current.name}」の定位置バッチリだね！`);
      setIdx((i) => i + 1);
      if (idx + 1 >= queue.length) {
        onAddStars(lv >= 2 ? 2 : 1);
      }
    } else {
      playTone('lose', muted);
      recordBehavior(900, false, 'desk_tidy');
      setCoachMsg(`💡 おしい！ ${current.hint}`);
    }
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: 18, padding: 14, border: '2px solid #fdba74', textAlign: 'center' }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#9a3412', marginBottom: 6 }}>
        ✏️ つくえの おかたづけ（ていいち せいりゲーム）
      </div>

      {/* レベル選択 */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 8 }}>
        {[
          { n: 1, label: 'Lv.1 かんたん(2たく)' },
          { n: 2, label: 'Lv.2 テスト・だす箱あり' },
          { n: 3, label: 'Lv.3 おてほんなし達人' },
        ].map((item) => (
          <button
            key={item.n}
            type="button"
            onClick={() => { playTone('tap', muted); restart(item.n); }}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border: lv === item.n ? '2px solid #ea580c' : '1px solid #cbd5e1',
              background: lv === item.n ? '#ffedd5' : '#f8fafc',
              color: lv === item.n ? '#9a3412' : '#475569',
              fontWeight: 800,
              fontSize: 11.5,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 上部の「定位置お手本ガイド」（Lv.1〜2で常時表示） */}
      {!hideGuide ? (
        <div style={{ background: '#fff7ed', border: '1.5px solid #fed7aa', borderRadius: 12, padding: '8px 10px', marginBottom: 10, textAlign: 'left' }}>
          <div style={{ fontSize: 11.5, fontWeight: 900, color: '#c2410c', marginBottom: 4 }}>
            📍 どこに おくか 決まっているよ（おてほん）：
          </div>
          {activeZones.map((z) => (
            <div key={z.id} style={{ fontSize: 11.5, color: '#431407', marginBottom: 2 }}>
              ・<strong>{z.label}</strong> ＝ {z.guide}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: '#fef3c7', borderRadius: 10, padding: '6px', marginBottom: 10, fontSize: 12, fontWeight: 800, color: '#92400e' }}>
          🔥 Lv.3 達人モード：おてほんなしで 定位置に しまおう！
        </div>
      )}

      {coachMsg && (
        <div style={{ background: coachMsg.startsWith('⭕') ? '#dcfce7' : '#fef3c7', color: coachMsg.startsWith('⭕') ? '#14532d' : '#92400e', padding: '8px 10px', borderRadius: 10, fontSize: 12.5, fontWeight: 800, marginBottom: 10, lineHeight: 1.45 }}>
          {coachMsg}
        </div>
      )}

      {isFinished ? (
        <div style={{ padding: 16, background: '#ffedd5', borderRadius: 14, border: '2px solid #fb923c' }}>
          <div style={{ fontSize: 40 }}>✨🎒✨</div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#9a3412', marginTop: 4 }}>
            つくえが ピカピカに なったね！（{score} / {queue.length} もんクリア）
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 10 }}>
            <button
              type="button"
              onClick={() => restart(lv)}
              style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#ea580c', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
            >
              🔁 もう1かい かたづける
            </button>
            {lv < 3 && (
              <button
                type="button"
                onClick={() => restart(lv + 1)}
                style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#16a34a', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
              >
                ⬆️ Lv.{lv + 1} へ！
              </button>
            )}
          </div>
        </div>
      ) : (
        <div>
          <div style={{ background: '#f8fafc', borderRadius: 14, padding: 14, border: '2px dashed #cbd5e1', marginBottom: 10 }}>
            <div style={{ fontSize: 11.5, color: '#64748b', fontWeight: 700 }}>
              のこり {queue.length - idx} こ ／ つくえの上にあるもの：
            </div>
            <div style={{ fontSize: 46, margin: '4px 0' }}>{current.emoji}</div>
            <div style={{ fontSize: 15, fontWeight: 900, color: '#0f172a' }}>{current.name}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {activeZones.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => handleSort(z.id)}
                style={{
                  padding: '12px 8px',
                  borderRadius: 14,
                  border: `2px solid ${z.color}`,
                  background: '#ffffff',
                  color: '#0f172a',
                  fontWeight: 900,
                  fontSize: 13,
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                }}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

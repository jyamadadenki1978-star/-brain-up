import React, { useState, useRef, useEffect } from 'react';
import { playTone } from './sound';
import { recordBehavior } from './aiObserver';
import type { LangCode } from './i18n';

interface ExtraGameProps {
  lang: LangCode;
  muted: boolean;
  onAddStars: (n: number) => void;
}

/* ============================================================================
 * 4. 👀 どれが ちがうかな？（視覚探索・図と地の弁別）
 * ============================================================================ */
const ODD_PAIRS = [
  { base: '🐶', odd: '🐱', hint: 'ワンちゃんの中に 1ぴきだけ ネコちゃんがいるよ！' },
  { base: '🍎', odd: '🍅', hint: 'りんごの中に 1つだけ トマトがまざっているよ！' },
  { base: '🚗', odd: '🚕', hint: 'あかい車の中に 1だいだけ きいろいタクシーがあるよ！' },
  { base: '😀', odd: '😉', hint: 'みんなの中で 1人だけ ウインクしているよ！' },
  { base: '🕒', odd: '🕘', hint: 'はりの むき（3じ と 9じ）が 1つだけ ちがうよ！' },
  { base: '⬅️', odd: '➡️', hint: 'やじるしの むきが 1つだけ はんたいだよ！' },
];

export const VisualSearchGame: React.FC<ExtraGameProps> = ({ muted, onAddStars }) => {
  const [lv, setLv] = useState<number>(1);
  const [roundSeed, setRoundSeed] = useState<number>(0);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const [cleared, setCleared] = useState<boolean>(false);

  const gridSize = lv === 1 ? 3 : lv === 2 ? 4 : 5;
  const totalCells = gridSize * gridSize;
  const pairPool = lv <= 2 ? ODD_PAIRS.slice(0, 4) : ODD_PAIRS;
  const pair = pairPool[roundSeed % pairPool.length];
  const oddIndex = (roundSeed * 7 + lv * 3) % totalCells;

  const nextRound = (nextLv = lv) => {
    setLv(nextLv);
    setRoundSeed((s) => s + 1);
    setWrongIdx(null);
    setCleared(false);
  };

  const handleTap = (idx: number) => {
    if (cleared) return;
    if (idx === oddIndex) {
      playTone('win', muted);
      recordBehavior(1100, true, 'visual_search');
      setCleared(true);
      setWrongIdx(null);
      onAddStars(lv >= 3 ? 2 : 1);
    } else {
      playTone('lose', muted);
      recordBehavior(1100, false, 'visual_search');
      setWrongIdx(idx);
    }
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: 18, padding: 14, border: '2px solid #c4b5fd', textAlign: 'center' }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#4c1d95', marginBottom: 6 }}>
        👀 どれが ちがうかな？（なかまはずれ さがし）
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
        {[1, 2, 3, 4].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => { playTone('tap', muted); nextRound(n); }}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border: lv === n ? '2px solid #7c3aed' : '1px solid #cbd5e1',
              background: lv === n ? '#ede9fe' : '#f8fafc',
              color: lv === n ? '#4c1d95' : '#475569',
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Lv.{n} ({n === 1 ? '3×3' : n === 2 ? '4×4' : '5×5'})
          </button>
        ))}
      </div>

      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#5b21b6', marginBottom: 8 }}>
        👆 たくさん ならんだ中から、<strong>1つだけ ちがうもの</strong>を 見つけて タップしよう！
      </div>

      {wrongIdx !== null && !cleared && (
        <div style={{ background: '#fef3c7', color: '#92400e', padding: '7px 10px', borderRadius: 10, fontSize: 12.5, fontWeight: 800, marginBottom: 8 }}>
          💡 おしい！ヒント：{pair.hint}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        gap: 6,
        maxWidth: 320,
        margin: '0 auto 10px',
      }}>
        {Array.from({ length: totalCells }).map((_, i) => {
          const isOdd = i === oddIndex;
          return (
            <button
              key={i}
              type="button"
              onClick={() => handleTap(i)}
              style={{
                aspectRatio: '1 / 1',
                borderRadius: 12,
                border: cleared && isOdd ? '3px solid #16a34a' : wrongIdx === i ? '2px solid #f59e0b' : '1.5px solid #ddd6fe',
                background: cleared && isOdd ? '#dcfce7' : '#f5f3ff',
                fontSize: gridSize === 3 ? 34 : gridSize === 4 ? 26 : 22,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isOdd ? pair.odd : pair.base}
            </button>
          );
        })}
      </div>

      {cleared && (
        <div style={{ background: '#dcfce7', padding: 12, borderRadius: 14, border: '2px solid #22c55e' }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#14532d' }}>
            🎉 すごい！めざとく 見つけたね！
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
            <button
              type="button"
              onClick={() => nextRound(lv)}
              style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#7c3aed', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
            >
              🔁 つぎの もんだい
            </button>
            {lv < 4 && (
              <button
                type="button"
                onClick={() => nextRound(lv + 1)}
                style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#16a34a', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
              >
                ⬆️ Lv.{lv + 1} へ！
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 5. ⏱️ こころの とけい（時間感覚・衝動コントロール）
 * ============================================================================ */
export const InnerClockGame: React.FC<ExtraGameProps> = ({ muted, onAddStars }) => {
  const [lv, setLv] = useState<number>(1);
  const [running, setRunning] = useState<boolean>(false);
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [resultMs, setResultMs] = useState<number | null>(null);
  const startRef = useRef<number>(0);

  const targetSec = lv === 1 ? 5 : lv === 2 ? 8 : lv === 3 ? 10 : 15;
  const visibleLimitMs = lv === 1 ? 2500 : 2000; // 最初の2秒だけ数字が見えて、その後「？」に隠れる

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setElapsedMs(Date.now() - startRef.current);
    }, 50);
    return () => clearInterval(id);
  }, [running]);

  const handleStart = () => {
    playTone('tap', muted);
    setResultMs(null);
    setElapsedMs(0);
    startRef.current = Date.now();
    setRunning(true);
  };

  const handleStop = () => {
    if (!running) return;
    const finalMs = Date.now() - startRef.current;
    setRunning(false);
    setResultMs(finalMs);
    const diffSec = Math.abs(finalMs / 1000 - targetSec);
    const ok = diffSec <= 1.2;
    recordBehavior(finalMs, ok, 'inner_clock');
    if (ok) {
      playTone('win', muted);
      onAddStars(diffSec <= 0.4 ? 2 : 1);
    } else {
      playTone('lose', muted);
    }
  };

  const resSec = resultMs !== null ? (resultMs / 1000).toFixed(2) : null;
  const diff = resultMs !== null ? resultMs / 1000 - targetSec : 0;

  return (
    <div style={{ background: '#ffffff', borderRadius: 18, padding: 14, border: '2px solid #5eead4', textAlign: 'center' }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#115e59', marginBottom: 6 }}>
        ⏱️ こころの とけい（ピタリ止め チャレンジ）
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 8 }}>
        {[
          { n: 1, label: 'Lv.1 (5びょう)' },
          { n: 2, label: 'Lv.2 (8びょう)' },
          { n: 3, label: 'Lv.3 (10びょう)' },
          { n: 4, label: 'Lv.4 (15びょう)' },
        ].map((item) => (
          <button
            key={item.n}
            type="button"
            onClick={() => { playTone('tap', muted); setLv(item.n); setRunning(false); setResultMs(null); }}
            style={{
              padding: '5px 9px',
              borderRadius: 999,
              border: lv === item.n ? '2px solid #0d9488' : '1px solid #cbd5e1',
              background: lv === item.n ? '#ccfbf1' : '#f8fafc',
              color: lv === item.n ? '#115e59' : '#475569',
              fontWeight: 800,
              fontSize: 11.5,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f766e', marginBottom: 10 }}>
        とちゅうから 数字が かくれるよ！こころの中で<strong>「{targetSec}びょう」</strong>数えて ストップを押そう！
      </div>

      <div style={{ background: '#f0fdfa', borderRadius: 16, padding: 18, border: '2px solid #99f6e4', marginBottom: 10 }}>
        <div style={{ fontSize: 38, fontWeight: 900, color: '#0f172a' }}>
          {running
            ? elapsedMs < visibleLimitMs
              ? `${(elapsedMs / 1000).toFixed(1)} びょう`
              : '🙈 ？？？ びょう'
            : resSec !== null
            ? `${resSec} びょう！`
            : `めざせ ${targetSec}.00 びょう`}
        </div>
        {running && elapsedMs >= visibleLimitMs && (
          <div style={{ fontSize: 13, fontWeight: 800, color: '#0d9488', marginTop: 4 }}>
            💓 いま こころの中で カウント中……！
          </div>
        )}
      </div>

      {resultMs !== null && (
        <div style={{
          padding: 12,
          borderRadius: 12,
          marginBottom: 10,
          background: Math.abs(diff) <= 1.2 ? '#dcfce7' : '#fef3c7',
          color: Math.abs(diff) <= 1.2 ? '#14532d' : '#92400e',
          fontWeight: 800,
          fontSize: 13.5,
        }}>
          {Math.abs(diff) <= 0.4
            ? `🏆 奇跡のピタリ賞！（ずれ ${Math.abs(diff).toFixed(2)}びょう）こころの時計が完璧すぎる！`
            : Math.abs(diff) <= 1.2
            ? `🎉 だいせいかい！（目標 ${targetSec}びょう ／ ずれ ${Math.abs(diff).toFixed(2)}びょう）`
            : diff < 0
            ? `💡 おしい！あと ${Math.abs(diff).toFixed(1)}びょう はやかったよ！ゆっくり「1・2・3…」と数えてみよう！`
            : `💡 おしい！${diff.toFixed(1)}びょう すぎたよ！もう少しだけ早めに押してみよう！`}
        </div>
      )}

      {running ? (
        <button
          type="button"
          onClick={handleStop}
          className="bouncy-btn btn-pink"
          style={{ width: '100%' }}
        >
          🛑 いまだ！ストップ！
        </button>
      ) : (
        <button
          type="button"
          onClick={handleStart}
          className="bouncy-btn btn-green"
          style={{ width: '100%' }}
        >
          ▶️ {targetSec}びょう チャレンジ スタート！
        </button>
      )}
    </div>
  );
};

/* ============================================================================
 * 6. 🪞 どっちの て？（体操・ダンスの左右マスター：後ろ向き → 先生モード）
 * ============================================================================ */
export const LeftRightMirrorGame: React.FC<ExtraGameProps> = ({ muted, onAddStars }) => {
  const [lv, setLv] = useState<number>(1);
  const [round, setRound] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Lv.1〜2は「同じ後ろ向き（自分の左右そのまま）」、Lv.3〜4は「体操の先生と同じ向かい合わせ（鏡反転）」
  const isFacingFront = lv >= 3;
  // キャラクター自身の「右手('right')」か「左手('left')」のどちらを上げているか
  const charHand: 'left' | 'right' = (round + lv) % 2 === 0 ? 'right' : 'left';
  // 画面上で左側に見える手か、右側に見える手か
  const visualSide: 'left' | 'right' = isFacingFront
    ? (charHand === 'right' ? 'left' : 'right') // 向かい合わせだと、キャラの右手は画面の左側！
    : charHand; // 後ろ向きだと、キャラの右手は画面の右側！

  const handleAnswer = (chosenHand: 'left' | 'right') => {
    const ok = chosenHand === charHand;
    recordBehavior(1000, ok, 'left_right_mirror');
    if (ok) {
      playTone('win', muted);
      onAddStars(isFacingFront ? 2 : 1);
      setFeedback({
        ok: true,
        msg: isFacingFront
          ? `🎉 だいせいかい！むかいあわせの 先生の「${charHand === 'right' ? 'みぎて' : 'ひだりて'}」を見抜いたね！ダンス名人だ！`
          : `⭕ せいかい！じぶんと同じむきだから「${charHand === 'right' ? 'みぎて' : 'ひだりて'}」でバッチリだね！`,
      });
    } else {
      playTone('lose', muted);
      setFeedback({
        ok: false,
        msg: isFacingFront
          ? `💡 おしい！先生は むかいあわせ だから、じぶんと反対になるよ！ 先生の「${charHand === 'right' ? 'みぎて' : 'ひだりて'}」は、じぶんから見ると【${visualSide === 'left' ? 'ひだりがわ' : 'みぎがわ'}】にあるんだね！`
          : `💡 おしい！うしろむき だから、じぶんの体と同じほうだよ！${charHand === 'right' ? 'お箸を持つほう（みぎて）' : 'はんたいのほう（ひだりて）'}を思い出そう！`,
      });
    }
  };

  return (
    <div style={{ background: '#ffffff', borderRadius: 18, padding: 14, border: '2px solid #f9a8d4', textAlign: 'center' }}>
      <div style={{ fontWeight: 900, fontSize: 16, color: '#9d174d', marginBottom: 6 }}>
        🪞 どっちの て？（たいそう・ダンスの さゆうマスター）
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 8 }}>
        {[
          { n: 1, label: 'Lv.1 おなじむき(うしろ姿)' },
          { n: 3, label: 'Lv.2 たいそうの先生(むかいあわせ)' },
        ].map((item) => (
          <button
            key={item.n}
            type="button"
            onClick={() => { playTone('tap', muted); setLv(item.n); setFeedback(null); setRound((r) => r + 1); }}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border: lv === item.n ? '2px solid #db2777' : '1px solid #cbd5e1',
              background: lv === item.n ? '#fce7f3' : '#f8fafc',
              color: lv === item.n ? '#9d174d' : '#475569',
              fontWeight: 800,
              fontSize: 11.5,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#be185d', marginBottom: 8 }}>
        {isFacingFront
          ? '🕺 たいそうの 先生が こっちを むいているよ！先生の「どっちの手」が あがってる？'
          : '🐻 くまさんが じぶんと おなじ むき（うしろ姿）だよ！どっちの手が あがってる？'}
      </div>

      {/* キャラクター図解 */}
      <div style={{ background: '#fdf2f8', borderRadius: 16, padding: 14, border: '2px solid #fbcfe8', marginBottom: 10 }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: '#831843', marginBottom: 4 }}>
          {isFacingFront ? '👀 むかいあわせ（先生モード）' : '🔙 おなじむき（うしろ姿）'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 42 }}>
          <span style={{ opacity: visualSide === 'left' ? 1 : 0.2, transform: visualSide === 'left' ? 'scale(1.25)' : 'scale(0.9)' }}>
            🙋‍♂️
          </span>
          <span>{isFacingFront ? '🐻' : '🧸'}</span>
          <span style={{ opacity: visualSide === 'right' ? 1 : 0.2, transform: visualSide === 'right' ? 'scale(1.25)' : 'scale(0.9)' }}>
            🙋‍♀️
          </span>
        </div>
        <div style={{ fontSize: 13, fontWeight: 900, color: '#be185d', marginTop: 6 }}>
          ✨ {visualSide === 'left' ? '画面の【ひだりがわ】の手' : '画面の【みぎがわ】の手'} が あがっているよ！
        </div>
      </div>

      {feedback ? (
        <div style={{
          padding: 12,
          borderRadius: 12,
          background: feedback.ok ? '#dcfce7' : '#fef3c7',
          color: feedback.ok ? '#14532d' : '#92400e',
          fontWeight: 800,
          fontSize: 13,
          lineHeight: 1.5,
        }}>
          <div>{feedback.msg}</div>
          <button
            type="button"
            onClick={() => { playTone('tap', muted); setFeedback(null); setRound((r) => r + 1); }}
            style={{ marginTop: 8, padding: '8px 18px', borderRadius: 999, border: 'none', background: '#db2777', color: '#fff', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
          >
            🔁 つぎの ポーズへ！
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            type="button"
            onClick={() => handleAnswer('left')}
            style={{ padding: '14px 8px', borderRadius: 14, border: '2px solid #3b82f6', background: '#eff6ff', color: '#1e3a8a', fontWeight: 900, fontSize: 15, cursor: 'pointer' }}
          >
            ⬅️ ひだりて（左手）
          </button>
          <button
            type="button"
            onClick={() => handleAnswer('right')}
            style={{ padding: '14px 8px', borderRadius: 14, border: '2px solid #ef4444', background: '#fef2f2', color: '#991b1b', fontWeight: 900, fontSize: 15, cursor: 'pointer' }}
          >
            ➡️ みぎて（右手）
          </button>
        </div>
      )}
    </div>
  );
};

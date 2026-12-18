import React, { useState, useMemo, useEffect } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import type { LangCode } from './i18n';
import { VOCAB_250, type VocabItem } from './vocabData';
import {
  recordWordResult,
  pickSmartWordIndex,
  getMasteredCount,
} from './forgettingCurve';

interface LogicTidyGameProps {
  lang: LangCode;
  muted: boolean;
  onSuccess: () => void;
}

const TIDY_ITEMS: {
  emoji: string;
  name: Record<LangCode, string>;
  box: 'food' | 'vehicle' | 'animal' | 'daily';
}[] = [
  { emoji: '🍎', name: { ja: 'りんご', en: 'Apple', es: 'Manzana', pt: 'Maçã', vi: 'Táo', zh: '苹果', ko: '사과', tl: 'Mansanas', th: 'แอปเปิล' }, box: 'food' },
  { emoji: '🍙', name: { ja: 'おにぎり', en: 'Rice ball', es: 'Bola de arroz', pt: 'Bolinho', vi: 'Cơm nắm', zh: '饭团', ko: '주먹밥', tl: 'Bola ng kanin', th: 'ข้าวปั้น' }, box: 'food' },
  { emoji: '🍌', name: { ja: 'ばなな', en: 'Banana', es: 'Plátano', pt: 'Banana', vi: 'Chuối', zh: '香蕉', ko: '바나나', tl: 'Saging', th: 'กล้วย' }, box: 'food' },
  { emoji: '🍞', name: { ja: 'ぱん', en: 'Bread', es: 'Pan', pt: 'Pão', vi: 'Bánh mì', zh: '面包', ko: '빵', tl: 'Tinapay', th: 'ขนมปัง' }, box: 'food' },
  { emoji: '🍓', name: { ja: 'いちご', en: 'Strawberry', es: 'Fresa', pt: 'Morango', vi: 'Dâu tây', zh: '草莓', ko: '딸기', tl: 'Presas', th: 'สตรอว์เบอร์รี' }, box: 'food' },
  { emoji: '🥚', name: { ja: 'たまご', en: 'Egg', es: 'Huevo', pt: 'Ovo', vi: 'Trứng', zh: '鸡蛋', ko: '달걀', tl: 'Itlog', th: 'ไข่' }, box: 'food' },
  { emoji: '🚗', name: { ja: 'くるま', en: 'Car', es: 'Coche', pt: 'Carro', vi: 'Ô tô', zh: '汽车', ko: '자동차', tl: 'Kotse', th: 'รถยนต์' }, box: 'vehicle' },
  { emoji: '🚃', name: { ja: 'でんしゃ', en: 'Train', es: 'Tren', pt: 'Trem', vi: 'Tàu hỏa', zh: '电车', ko: '전철', tl: 'Tren', th: 'รถไฟ' }, box: 'vehicle' },
  { emoji: '✈️', name: { ja: 'ひこうき', en: 'Airplane', es: 'Avión', pt: 'Avião', vi: 'Máy bay', zh: '飞机', ko: '비행기', tl: 'Eroplano', th: 'เครื่องบิน' }, box: 'vehicle' },
  { emoji: '🚒', name: { ja: 'しょうぼうしゃ', en: 'Fire truck', es: 'Camión bomberos', pt: 'Caminhão bombeiros', vi: 'Xe cứu hỏa', zh: '消防车', ko: '소방차', tl: 'Trak ng bumbero', th: 'รถดับเพลิง' }, box: 'vehicle' },
  { emoji: '🚑', name: { ja: 'きゅうきゅうしゃ', en: 'Ambulance', es: 'Ambulancia', pt: 'Ambulância', vi: 'Xe cứu thương', zh: '救护车', ko: '구급차', tl: 'Ambulansya', th: 'รถพยาบาล' }, box: 'vehicle' },
  { emoji: '🚢', name: { ja: 'ふね', en: 'Ship', es: 'Barco', pt: 'Navio', vi: 'Tàu thủy', zh: '轮船', ko: '배', tl: 'Barko', th: 'เรือ' }, box: 'vehicle' },
  { emoji: '🐶', name: { ja: 'いぬ', en: 'Dog', es: 'Perro', pt: 'Cão', vi: 'Chó', zh: '小狗', ko: '강아지', tl: 'Aso', th: 'หมา' }, box: 'animal' },
  { emoji: '🐱', name: { ja: 'ねこ', en: 'Cat', es: 'Gato', pt: 'Gato', vi: 'Mèo', zh: '小猫', ko: '고양이', tl: 'Pusa', th: 'แมว' }, box: 'animal' },
  { emoji: '🐰', name: { ja: 'うさぎ', en: 'Rabbit', es: 'Conejo', pt: 'Coelho', vi: 'Thỏ', zh: '兔子', ko: '토끼', tl: 'Koneho', th: 'กระต่าย' }, box: 'animal' },
  { emoji: '🐘', name: { ja: 'ぞう', en: 'Elephant', es: 'Elefante', pt: 'Elefante', vi: 'Voi', zh: '大象', ko: '코끼리', tl: 'Elepante', th: 'ช้าง' }, box: 'animal' },
  { emoji: '🐦', name: { ja: 'とり', en: 'Bird', es: 'Pájaro', pt: 'Pássaro', vi: 'Chim', zh: '小鸟', ko: '새', tl: 'Ibon', th: 'นก' }, box: 'animal' },
  { emoji: '🐟', name: { ja: 'さかな', en: 'Fish', es: 'Pez', pt: 'Peixe', vi: 'Cá', zh: '小鱼', ko: '물고기', tl: 'Isda', th: 'ปลา' }, box: 'animal' },
  { emoji: '👟', name: { ja: 'くつ', en: 'Shoe', es: 'Zapato', pt: 'Sapato', vi: 'Giày', zh: '鞋子', ko: '신발', tl: 'Sapatos', th: 'รองเท้า' }, box: 'daily' },
  { emoji: '🪥', name: { ja: 'はぶらし', en: 'Toothbrush', es: 'Cepillo', pt: 'Escova', vi: 'Bàn chải', zh: '牙刷', ko: '칫솔', tl: 'Sepilyo', th: 'แปรงสีฟัน' }, box: 'daily' },
  { emoji: '🧢', name: { ja: 'ぼうし', en: 'Hat', es: 'Gorra', pt: 'Boné', vi: 'Mũ', zh: '帽子', ko: '모자', tl: 'Sumbrero', th: 'หมวก' }, box: 'daily' },
  { emoji: '✂️', name: { ja: 'はさみ', en: 'Scissors', es: 'Tijeras', pt: 'Tesoura', vi: 'Kéo', zh: '剪刀', ko: '가위', tl: 'Gunting', th: 'กรรไกร' }, box: 'daily' },
  { emoji: '📖', name: { ja: 'えほん', en: 'Book', es: 'Libro', pt: 'Livro', vi: 'Sách', zh: '绘本', ko: '그림책', tl: 'Libro', th: 'หนังสือนิทาน' }, box: 'daily' },
  { emoji: '☂️', name: { ja: 'かさ', en: 'Umbrella', es: 'Paraguas', pt: 'Guarda-chuva', vi: 'Ô dù', zh: '雨伞', ko: '우산', tl: 'Payong', th: 'ร่ม' }, box: 'daily' },
];

const LEVEL_LABELS: Record<1 | 2 | 3 | 4 | 5, Record<LangCode, string>> = {
  1: { ja: 'Lv.1 生活・体', en: 'Lv.1 Basics', es: 'Nv.1 Básico', pt: 'Nv.1 Básico', vi: 'Cấp 1 Cơ bản', zh: 'Lv.1 生活基础', ko: 'Lv.1 생활기초', tl: 'Lv.1 Batayan', th: 'Lv.1 พื้นฐาน' },
  2: { ja: 'Lv.2 毎日の動き', en: 'Lv.2 Actions', es: 'Nv.2 Acciones', pt: 'Nv.2 Ações', vi: 'Cấp 2 Hành động', zh: 'Lv.2 每日动作', ko: 'Lv.2 매일동작', tl: 'Lv.2 Kilos', th: 'Lv.2 การกระทำ' },
  3: { ja: 'Lv.3 気持ち・SOS', en: 'Lv.3 Feelings', es: 'Nv.3 Emociones', pt: 'Nv.3 Emoções', vi: 'Cấp 3 Cảm xúc', zh: 'Lv.3 心情表达', ko: 'Lv.3 감정표현', tl: 'Lv.3 Damdamin', th: 'Lv.3 ความรู้สึก' },
  4: { ja: 'Lv.4 社会・時間', en: 'Lv.4 Social/Time', es: 'Nv.4 Social', pt: 'Nv.4 Social', vi: 'Cấp 4 Giao tiếp', zh: 'Lv.4 社交时间', ko: 'Lv.4 사회시간', tl: 'Lv.4 Pakikipagkapwa', th: 'Lv.4 สังคมเวลา' },
  5: { ja: 'Lv.5 意味の推理', en: 'Lv.5 Thinking', es: 'Nv.5 Lógica', pt: 'Nv.5 Lógica', vi: 'Cấp 5 Tư duy', zh: 'Lv.5 逻辑推理', ko: 'Lv.5 의미추리', tl: 'Lv.5 Pag-iisip', th: 'Lv.5 การคิดวิเคราะห์' },
};

export const LogicTidyGame: React.FC<LogicTidyGameProps> = ({ lang, muted, onSuccess }) => {
  const [mode, setMode] = useState<'vocab' | 'tidy'>('vocab');
  const [level, setLevel] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [streakUp, setStreakUp] = useState(0);
  const [streakDown, setStreakDown] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [levelNotice, setLevelNotice] = useState<string | null>(null);
  const [qSeed, setQSeed] = useState(0);

  // お片付けモード用ステート
  const [tidyIdx, setTidyIdx] = useState(0);
  const [tidyFeedback, setTidyFeedback] = useState<'ok' | 'ng' | null>(null);

  const levelPool = useMemo(() => VOCAB_250.filter((v) => v.lv === level), [level]);

  const currentRound = useMemo(() => {
    const picked = pickSmartWordIndex(levelPool, recentIds);
    const target: VocabItem = levelPool[picked.index] || levelPool[0];
    // 同じレベルから不正解の選択肢を3つ選ぶ
    const distractors = levelPool
      .filter((v) => v.w.ja !== target.w.ja)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const choices = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, choices, reason: picked.reason };
  }, [levelPool, qSeed]);

  const stats = useMemo(() => getMasteredCount(VOCAB_250), [qSeed, isCorrect]);

  const speakCurrentQuestion = () => {
    if (muted) return;
    if (mode === 'vocab') {
      speakText(currentRound.target.q[lang] || currentRound.target.q.ja, muted, lang);
    } else {
      const item = TIDY_ITEMS[tidyIdx % TIDY_ITEMS.length];
      speakText(item.name[lang] || item.name.ja, muted, lang);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      speakCurrentQuestion();
    }, 250);
    return () => clearTimeout(timer);
  }, [qSeed, mode, level, tidyIdx]);

  const handleVocabAnswer = (choice: VocabItem) => {
    if (isCorrect === true) return;
    const correct = choice.w.ja === currentRound.target.w.ja;
    setSelectedChoice(choice.w.ja);
    setIsCorrect(correct);
    recordWordResult(currentRound.target.w.ja, correct);

    if (correct) {
      if (!muted) {
        playTone('win', muted);
        
        
        setTimeout(() => {
          speakText(currentRound.target.w[lang] || currentRound.target.w.ja, muted, lang);
        }, 350);
      }
      onSuccess();
      const nextUp = streakUp + 1;
      setStreakDown(0);
      if (nextUp >= 3 && level < 5) {
        const nextLv = (level + 1) as 1 | 2 | 3 | 4 | 5;
        setStreakUp(0);
        setLevelNotice(lang === 'ja' ? `🎉 3れんぞく せいかい！ Lv.${nextLv} へ ステップアップ！` : `🎉 3 in a row! Level up to Lv.${nextLv}!`);
        setTimeout(() => {
          setLevel(nextLv);
          setLevelNotice(null);
        }, 1800);
      } else {
        setStreakUp(nextUp);
      }
    } else {
      if (!muted) {
        playTone('lose', muted);
      }
      setStreakUp(0);
      const nextDown = streakDown + 1;
      if (nextDown >= 2 && level > 1) {
        const prevLv = (level - 1) as 1 | 2 | 3 | 4 | 5;
        setStreakDown(0);
        setLevelNotice(lang === 'ja' ? `🌱 ゆっくり いこう！ Lv.${prevLv} で れんしゅうしよう` : `🌱 Let's practice gently at Lv.${prevLv}!`);
        setTimeout(() => {
          setLevel(prevLv);
          setLevelNotice(null);
        }, 1800);
      } else {
        setStreakDown(nextDown);
      }
    }
  };

  const handleNextVocab = () => {
    setRecentIds((prev) => [currentRound.target.w.ja, ...prev].slice(0, 8));
    setSelectedChoice(null);
    setIsCorrect(null);
    setQSeed((s) => s + 1);
  };

  const handleTidyDrop = (box: 'food' | 'vehicle' | 'animal' | 'daily') => {
    const item = TIDY_ITEMS[tidyIdx % TIDY_ITEMS.length];
    if (item.box === box) {
      setTidyFeedback('ok');
      if (!muted) {
        playTone('chime', muted);
        
      }
      onSuccess();
      setTimeout(() => {
        setTidyFeedback(null);
        setTidyIdx((i) => i + 1);
      }, 950);
    } else {
      setTidyFeedback('ng');
      if (!muted) playTone('lose', muted);
      setTimeout(() => setTidyFeedback(null), 700);
    }
  };

  const reasonBadge = () => {
    if (currentRound.reason === 'review') {
      return {
        text: lang === 'ja' ? '🔁 わすれかけ 復習タイム！' : '🔁 Spaced Review!',
        bg: '#fef3c7',
        color: '#b45309',
      };
    }
    if (currentRound.reason === 'weak') {
      return {
        text: lang === 'ja' ? '💪 にがて 克服チャレンジ！' : '💪 Practice Again!',
        bg: '#fce7f3',
        color: '#be185d',
      };
    }
    return {
      text: lang === 'ja' ? '✨ あたらしい ことば！' : '✨ New Word!',
      bg: '#e0f2fe',
      color: '#0369a1',
    };
  };

  const badge = reasonBadge();
  const currentTidy = TIDY_ITEMS[tidyIdx % TIDY_ITEMS.length];

  return (
    <div style={{ padding: '10px', maxWidth: '520px', margin: '0 auto' }}>
      {/* モード切替タブ */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
        <button
          onClick={() => setMode('vocab')}
          style={{
            flex: 1,
            padding: '10px 8px',
            borderRadius: '14px',
            border: 'none',
            fontWeight: 800,
            fontSize: '0.95rem',
            cursor: 'pointer',
            background: mode === 'vocab' ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : '#e2e8f0',
            color: mode === 'vocab' ? '#fff' : '#334155',
          }}
        >
          🧠 {lang === 'ja' ? 'ことば推理 (250語)' : 'Word Logic (250)'}
        </button>
        <button
          onClick={() => setMode('tidy')}
          style={{
            flex: 1,
            padding: '10px 8px',
            borderRadius: '14px',
            border: 'none',
            fontWeight: 800,
            fontSize: '0.95rem',
            cursor: 'pointer',
            background: mode === 'tidy' ? 'linear-gradient(135deg, #059669, #10b981)' : '#e2e8f0',
            color: mode === 'tidy' ? '#fff' : '#334155',
          }}
        >
          🧺 {lang === 'ja' ? 'おかたづけ仕分け' : 'Tidy Sort'}
        </button>
      </div>

      {mode === 'vocab' ? (
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '14px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)' }}>
          {/* 忘却曲線マスター進捗 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 700, color: '#475569' }}>
            <span>🏆 {lang === 'ja' ? `マスター: ${stats.mastered} / 250語` : `Mastered: ${stats.mastered} / 250`}</span>
            <span style={{ background: badge.bg, color: badge.color, padding: '3px 9px', borderRadius: '999px' }}>{badge.text}</span>
          </div>

          {/* 5段階レベル手動切替ボタン */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '10px', overflowX: 'auto' }}>
            {([1, 2, 3, 4, 5] as const).map((lv) => (
              <button
                key={lv}
                onClick={() => {
                  setLevel(lv);
                  setSelectedChoice(null);
                  setIsCorrect(null);
                  setStreakUp(0);
                  setStreakDown(0);
                }}
                style={{
                  flex: 1,
                  minWidth: '58px',
                  padding: '6px 4px',
                  borderRadius: '10px',
                  border: level === lv ? '2px solid #4f46e5' : '1px solid #cbd5e1',
                  background: level === lv ? '#eef2ff' : '#f8fafc',
                  color: level === lv ? '#3730a3' : '#64748b',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                }}
              >
                {LEVEL_LABELS[lv][lang] || `Lv.${lv}`}
              </button>
            ))}
          </div>

          {levelNotice && (
            <div style={{ background: '#fef08a', color: '#854d0e', padding: '8px', borderRadius: '12px', textAlign: 'center', fontWeight: 800, marginBottom: '8px', fontSize: '0.9rem' }}>
              {levelNotice}
            </div>
          )}

          {/* ヒント問題文カード（タップで音声読み上げ） */}
          <div
            onClick={speakCurrentQuestion}
            style={{
              background: '#f1f5f9',
              borderRadius: '16px',
              padding: '14px',
              textAlign: 'center',
              marginBottom: '12px',
              cursor: 'pointer',
              border: '2px dashed #94a3b8',
            }}
          >
            <div style={{ fontSize: '0.78rem', color: '#4f46e5', fontWeight: 700, marginBottom: '4px' }}>
              🔊 {lang === 'ja' ? 'タップで もういちど きく' : 'Tap to listen again'}
            </div>
            <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#1e293b', lineHeight: 1.45 }}>
              {currentRound.target.q[lang] || currentRound.target.q.ja}
            </div>
          </div>

          {/* 4択ボタン（スマホ縦画面で押しやすい大きな2列グリッド） */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {currentRound.choices.map((item) => {
              const isSelected = selectedChoice === item.w.ja;
              const isAnswer = item.w.ja === currentRound.target.w.ja;
              let bg = '#ffffff';
              let border = '2px solid #cbd5e1';
              if (isCorrect !== null) {
                if (isAnswer && isCorrect) {
                  bg = '#dcfce7';
                  border = '3px solid #16a34a';
                } else if (isSelected && !isCorrect) {
                  bg = '#fee2e2';
                  border = '3px solid #dc2626';
                }
              }
              return (
                <button
                  key={item.w.ja}
                  onClick={() => handleVocabAnswer(item)}
                  style={{
                    minHeight: '68px',
                    padding: '10px 8px',
                    borderRadius: '16px',
                    border,
                    background: bg,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                  }}
                >
                  <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{item.emoji}</span>
                  <span style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>
                    {item.w[lang] || item.w.ja}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 間違い時のやさしい励まし */}
          {isCorrect === false && (
            <div style={{ marginTop: '10px', textAlign: 'center', color: '#dc2626', fontWeight: 800, fontSize: '0.92rem' }}>
              {lang === 'ja' ? '💡 おしい！ もういちど えらんでみよう！' : '💡 Almost! Try picking again!'}
            </div>
          )}

          {/* 正解後の発語トレーニング＆次へボタン */}
          {isCorrect === true && (
            <div style={{ marginTop: '12px', background: '#ecfdf5', border: '2px solid #10b981', borderRadius: '16px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#065f46', marginBottom: '6px' }}>
                🎉 {lang === 'ja' ? `せいかい！「${currentRound.target.w.ja}」` : `Great! "${currentRound.target.w[lang]}"`}
              </div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                <button
                  onClick={() => !muted && speakText(currentRound.target.w[lang] || currentRound.target.w.ja, muted, lang)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: 'none',
                    background: '#f59e0b',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  🗣️ {lang === 'ja' ? 'こえに だして 言おう！' : 'Say it out loud!'}
                </button>
                <button
                  onClick={handleNextVocab}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '12px',
                    border: 'none',
                    background: '#16a34a',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                  }}
                >
                  {lang === 'ja' ? 'つぎへ ▶' : 'Next ▶'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* お片付け仕分けゲーム (全24問) */
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '14px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)', textAlign: 'center' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#475569', marginBottom: '6px' }}>
            {lang === 'ja' ? 'どこの おへやに おかたづけ する？' : 'Which box does this belong in?'}
          </div>
          <div
            onClick={speakCurrentQuestion}
            style={{
              background: '#fefce8',
              border: '2px solid #facc15',
              borderRadius: '18px',
              padding: '14px',
              marginBottom: '12px',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: '3.2rem', lineHeight: 1.1 }}>{currentTidy.emoji}</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#1e293b', marginTop: '4px' }}>
              {currentTidy.name[lang] || currentTidy.name.ja}
            </div>
          </div>

          {tidyFeedback === 'ok' && (
            <div style={{ color: '#16a34a', fontWeight: 900, fontSize: '1.1rem', marginBottom: '8px' }}>
              ✨ {lang === 'ja' ? 'ばっちり おかたづけ できたね！' : 'Awesome job tidying up!'}
            </div>
          )}
          {tidyFeedback === 'ng' && (
            <div style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.95rem', marginBottom: '8px' }}>
              🤔 {lang === 'ja' ? 'あれ？ べつの はこ かも！' : 'Hmm, try another box!'}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {[
              { key: 'food' as const, emoji: '🍽️', label: { ja: 'たべもの', en: 'Food', es: 'Comida', pt: 'Comida', vi: 'Đồ ăn', zh: '食物', ko: '음식', tl: 'Pagkain', th: 'อาหาร' } },
              { key: 'vehicle' as const, emoji: '🚗', label: { ja: 'のりもの', en: 'Vehicles', es: 'Vehículos', pt: 'Veículos', vi: 'Xe cộ', zh: '交通工具', ko: '탈것', tl: 'Sasakyan', th: 'ยานพาหนะ' } },
              { key: 'animal' as const, emoji: '🐾', label: { ja: 'どうぶつ', en: 'Animals', es: 'Animales', pt: 'Animais', vi: 'Động vật', zh: '动物', ko: '동물', tl: 'Hayop', th: 'สัตว์' } },
              { key: 'daily' as const, emoji: '🎒', label: { ja: 'せいかつ・どうぐ', en: 'Daily Items', es: 'Cosas diarias', pt: 'Itens diários', vi: 'Đồ dùng', zh: '生活用品', ko: '생활용품', tl: 'Gamit', th: 'ของใช้' } },
            ].map((b) => (
              <button
                key={b.key}
                onClick={() => handleTidyDrop(b.key)}
                style={{
                  minHeight: '64px',
                  borderRadius: '16px',
                  border: '2px solid #cbd5e1',
                  background: '#f8fafc',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  color: '#1e293b',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                }}
              >
                <span style={{ fontSize: '1.6rem' }}>{b.emoji}</span>
                <span>{b.label[lang] || b.label.ja}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

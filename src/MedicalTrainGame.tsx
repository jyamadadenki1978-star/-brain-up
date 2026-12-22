import React, { useState, useEffect } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import type { LangCode } from './i18n';

interface MedicalTrainGameProps {
  lang: LangCode;
  muted: boolean;
  onSuccess: () => void;
}

const LABELS: Record<LangCode, {
  dualTab: string;
  emotionTab: string;
  dualRule: string;
  start: string;
  score: string;
  emotionPrompt: string;
  emotions: [string, string, string, string];
}> = {
  ja: {
    dualTab: '🚀 同時キャッチ(注意訓練)',
    emotionTab: '😊 きもち読み取り(SST)',
    dualRule: '☄️隕石をよけて ⭐星だけキャッチ！(20秒)',
    start: '▶ スタート',
    score: 'スコア',
    emotionPrompt: 'この子は いま どんな きもちかな？',
    emotions: ['😄 うれしい', '😢 かなしい', '😠 おこってる', '😲 びっくり'],
  },
  en: {
    dualTab: '🚀 Dual Focus (Attention)',
    emotionTab: '😊 Emotion Reading (SST)',
    dualRule: 'Dodge ☄️ Meteors & Catch ⭐ Stars! (20s)',
    start: '▶ START',
    score: 'Score',
    emotionPrompt: 'How is this person feeling right now?',
    emotions: ['😄 Happy', '😢 Sad', '😠 Angry', '😲 Surprised'],
  },
  es: {
    dualTab: '🚀 Atención Dual',
    emotionTab: '😊 Leer Emociones (SST)',
    dualRule: '¡Esquiva ☄️ meteoros y atrapa ⭐ estrellas! (20s)',
    start: '▶ EMPEZAR',
    score: 'Puntos',
    emotionPrompt: '¿Cómo se siente esta persona ahora?',
    emotions: ['😄 Feliz', '😢 Triste', '😠 Enojado', '😲 Sorprendido'],
  },
  pt: {
    dualTab: '🚀 Atenção Dupla',
    emotionTab: '😊 Ler Emoções (SST)',
    dualRule: 'Desvie dos ☄️ meteoros e pegue ⭐ estrelas! (20s)',
    start: '▶ COMEÇAR',
    score: 'Pontos',
    emotionPrompt: 'Como essa pessoa está se sentindo agora?',
    emotions: ['😄 Feliz', '😢 Triste', '😠 Bravo', '😲 Surpreso'],
  },
  vi: {
    dualTab: '🚀 Chú ý kép (Focus)',
    emotionTab: '😊 Đọc cảm xúc (SST)',
    dualRule: 'Né ☄️ thiên thạch và bắt ⭐ ngôi sao! (20 giây)',
    start: '▶ BẮT ĐẦU',
    score: 'Điểm',
    emotionPrompt: 'Bạn nhỏ này đang cảm thấy thế nào?',
    emotions: ['😄 Vui vẻ', '😢 Buồn bã', '😠 Tức giận', '😲 Ngạc nhiên'],
  },
  zh: {
    dualTab: '🚀 双重注意训练',
    emotionTab: '😊 读懂表情情绪(SST)',
    dualRule: '躲开☄️陨石，只接住⭐星星！(20秒)',
    start: '▶ 开始',
    score: '得分',
    emotionPrompt: '他现在是什么心情呢？',
    emotions: ['😄 开心', '😢 难过', '😠 生气', '😲 惊讶'],
  },
  ko: {
    dualTab: '🚀 동시 캐치(주의력 훈련)',
    emotionTab: '😊 감정 읽기(SST)',
    dualRule: '☄️운석을 피하고 ⭐별만 잡으세요! (20초)',
    start: '▶ 시작',
    score: '점수',
    emotionPrompt: '이 아이는 지금 어떤 기분일까요?',
    emotions: ['😄 기뻐요', '😢 슬퍼요', '😠 화났어요', '😲 놀랐어요'],
  },
  tl: {
    dualTab: '🚀 Dual Focus (Atensyon)',
    emotionTab: '😊 Pagbasa ng Damdamin (SST)',
    dualRule: 'Iwasan ang ☄️ Bulalakaw at hulihin ang ⭐ Bituin! (20s)',
    start: '▶ SIMULA',
    score: 'Puntos',
    emotionPrompt: 'Ano kaya ang nararamdaman niya ngayon?',
    emotions: ['😄 Masaya', '😢 Malungkot', '😠 Galit', '😲 Nagulat'],
  },
  th: {
    dualTab: '🚀 จับดาวหลบอุกกาบาต (ฝึกสมาธิ)',
    emotionTab: '😊 อ่านสีหน้าและอารมณ์ (SST)',
    dualRule: 'หลบ ☄️ อุกกาบาต แล้วเก็บเฉพาะ ⭐ ดาว! (20 วินาที)',
    start: '▶ เริ่ม',
    score: 'คะแนน',
    emotionPrompt: 'ตอนนี้เด็กคนนี้กำลังรู้สึกอย่างไรนะ?',
    emotions: ['😄 ดีใจ', '😢 เสียใจ', '😠 โกรธ', '😲 ตกใจ'],
  },
};

const EMOTION_SCENES = [
  {
    sceneEmoji: '🍦💧😭',
    text: {
      ja: 'アイスクリームが じめんに おちちゃった！',
      en: 'The ice cream fell onto the ground!',
      es: '¡El helado se cayó al suelo!',
      pt: 'O sorvete caiu no chão!',
      vi: 'Kem bị rơi xuống đất mất rồi!',
      zh: '冰淇淋掉在地上了！',
      ko: '아이스크림이 땅에 떨어져 버렸어요!',
      tl: 'Nahulog ang sorbetes sa lupa!',
      th: 'ไอศกรีมหล่นลงพื้นเสียแล้ว!',
    },
    why: {
      ja: 'だいすきな おやつが おちて たべられなくなると 「かなしい」 きもちに なるね。',
      en: 'Losing a yummy treat makes people feel sad.',
      es: 'Perder algo rico que querías comer da tristeza.',
      pt: 'Perder um doce gostoso deixa a gente triste.',
      vi: 'Làm rơi món ngon mình thích sẽ thấy buồn.',
      zh: '心爱的冰淇淋掉了吃不到，心里会觉得很难过。',
      ko: '맛있는 간식을 떨어뜨려 못 먹게 되면 슬픈 마음이 들어요.',
      tl: 'Nakakalungkot kapag nahulog ang paboritong pagkain.',
      th: 'เมื่อของอร่อยที่ชอบหล่นพื้นจนกินไม่ได้ คนเราก็จะรู้สึกเสียใจ',
    },
    answerIdx: 1,
  },
  {
    sceneEmoji: '🎁🎉😄',
    text: {
      ja: 'たんじょうびに ほしかった プレゼントを もらった！',
      en: 'Got a birthday gift they really wanted!',
      es: '¡Recibió el regalo de cumpleaños que quería!',
      pt: 'Ganhou o presente de aniversário que tanto queria!',
      vi: 'Nhận được món quà sinh nhật mong ước!',
      zh: '收到了最想要的生日礼物！',
      ko: '생일에 정말 갖고 싶었던 선물을 받았어요!',
      tl: 'Nakatanggap ng regalong matagal nang gusto sa kaarawan!',
      th: 'ได้รับของขวัญวันเกิดที่อยากได้มากที่สุด!',
    },
    why: {
      ja: 'ほしかった ものを もらえると こころが ぽかぽかして 「うれしい」 きもちに なるね！',
      en: 'Getting a special gift makes people feel happy!',
      es: 'Recibir un regalo deseado pone el corazón muy feliz.',
      pt: 'Ganhar um presente querido deixa a gente muito feliz.',
      vi: 'Nhận được món quà mơ ước sẽ thấy rất vui.',
      zh: '收到一直想要的礼物，心里会觉得非常开心！',
      ko: '갖고 싶던 선물을 받으면 마음이 따뜻해지고 기뻐요.',
      tl: 'Masaya ang pakiramdam kapag nakatanggap ng regalong gusto.',
      th: 'เมื่อได้รับของขวัญที่อยากได้ ใจก็จะพองโตและรู้สึกดีใจ',
    },
    answerIdx: 0,
  },
  {
    sceneEmoji: '🧱💥😠',
    text: {
      ja: 'いっしょうけんめい 作った ブロックを こわされた！',
      en: 'Someone knocked down the blocks they built!',
      es: '¡Alguien destruyó los bloques que construyó!',
      pt: 'Alguém derrubou os blocos que ele montou!',
      vi: 'Có bạn làm đổ khối xếp hình vừa xây xong!',
      zh: '辛苦搭好的积木被人推倒了！',
      ko: '열심히 쌓아 올린 블록을 누가 무너뜨렸어요!',
      tl: 'May sumira sa mga bloke na pinaghirapang itayo!',
      th: 'ตัวต่อที่ตั้งใจต่อไว้ถูกคนอื่นทำพังลงมา!',
    },
    why: {
      ja: 'がんばって 作った ものを こわされると 「いやだ！おこりたい！」 きもちに なるね。',
      en: 'Having hard work ruined makes people feel angry.',
      es: 'Cuando rompen lo que hiciste con esfuerzo, da enojo.',
      pt: 'Quando quebram o que você montou com esforço, dá raiva.',
      vi: 'Công sức xây dựng bị làm đổ sẽ khiến mình tức giận.',
      zh: '辛苦搭好的作品被破坏，心里会觉得很生气。',
      ko: '열심히 만든 것을 누가 망가뜨리면 화가 나는 마음이 들어요.',
      tl: 'Nakakagalit kapag sinira ang pinaghirapang gawin.',
      th: 'เมื่อสิ่งที่ตั้งใจทำถูกทำลาย ก็จะรู้สึกโกรธและไม่พอใจ',
    },
    answerIdx: 2,
  },
  {
    sceneEmoji: '🎈💥😲',
    text: {
      ja: 'ふうせんが いきなり 「パン！」と われた！',
      en: 'A balloon suddenly popped with a loud BANG!',
      es: '¡Un globo explotó de repente con un ruido fuerte!',
      pt: 'Um balão estourou de repente com um barulhão!',
      vi: 'Quả bóng bay bất ngờ nổ cái "ĐOÀNG"!',
      zh: '气球突然“砰”的一声炸开了！',
      ko: '풍선이 갑자기 「빵!」 하고 터졌어요!',
      tl: 'Biglang pumutok nang malakas ang lobo!',
      th: 'ลูกโป่งจู่ๆ ก็แตกดัง "ปัง!" ขึ้นมา!',
    },
    why: {
      ja: 'きゅうに おおきな おとが すると 心臓が ドキッとして 「びっくり」 するね！',
      en: 'A sudden loud sound startles our body and makes us surprised!',
      es: 'Un ruido fuerte de repente nos asusta y sorprende.',
      pt: 'Um barulho alto de repente dá um susto e surpresa.',
      vi: 'Tiếng nổ lớn bất ngờ làm tim giật mình và ngạc nhiên.',
      zh: '突然听到巨大的响声，身体会吓一跳、感到吃惊！',
      ko: '갑자기 큰 소리가 나면 심장이 쿵 하고 놀라게 돼요.',
      tl: 'Nakakagulat ang biglaang malakas na tunog.',
      th: 'เสียงดังที่เกิดขึ้นกะทันหันทำให้ตกใจสะดุ้งทันที',
    },
    answerIdx: 3,
  },
];

interface FallingObj {
  id: number;
  lane: number;
  row: number;
  type: 'star' | 'meteor';
}

export const MedicalTrainGame: React.FC<MedicalTrainGameProps> = ({ lang, muted, onSuccess }) => {
  const [subMode, setSubMode] = useState<'dual' | 'emotion'>('dual');
  const t = LABELS[lang] || LABELS.ja;

  // デュアルタスク状態（3レーン・5段落下）
  const [playing, setPlaying] = useState(false);
  const [lane, setLane] = useState<number>(1);
  const [objs, setObjs] = useState<FallingObj[]>([]);
  const [score, setScore] = useState<number>(0);
  const scoreRef = React.useRef<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(20);

  // 表情読み取りSST状態
  const [sceneIdx, setSceneIdx] = useState<number>(0);
  const [sstFeedback, setSstFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPlaying(false);
          if (scoreRef.current >= 3) {
            playTone('win', muted);
            onSuccess();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, muted, onSuccess]);

  useEffect(() => {
    if (!playing) return;
    const tick = window.setInterval(() => {
      setObjs((prev) => {
        const moved = prev
          .map((o) => ({ ...o, row: o.row + 1 }))
          .filter((o) => {
            if (o.row === 4) {
              if (o.lane === lane) {
                if (o.type === 'star') {
                  playTone('step', muted);
                  setScore((s) => s + 1);
                } else {
                  playTone('lose', muted);
                  setScore((s) => Math.max(0, s - 1));
                }
              }
              return false;
            }
            return true;
          });

        const newObj: FallingObj = {
          id: Date.now() + Math.random(),
          lane: Math.floor(Math.random() * 3),
          row: 0,
          type: Math.random() < 0.6 ? 'star' : 'meteor',
        };
        return [...moved, newObj];
      });
    }, 520);
    return () => window.clearInterval(tick);
  }, [playing, lane, muted]);

  const startDual = () => {
    playTone('tap', muted);
    setScore(0);
    setTimeLeft(20);
    setLane(1);
    setObjs([]);
    setPlaying(true);
  };

  const currentScene = EMOTION_SCENES[sceneIdx % EMOTION_SCENES.length];

  const handleEmotionPick = (idx: number) => {
    const whyText = currentScene.why[lang] || currentScene.why.ja;
    const correctLabel = t.emotions[currentScene.answerIdx];
    if (idx === currentScene.answerIdx) {
      playTone('win', muted);
      onSuccess();
      setSstFeedback({ ok: true, text: `⭕ ${correctLabel} ! ⭐+1\n💡 ${whyText}` });
      speakText(`${correctLabel}。${whyText}`, muted, lang);
      setTimeout(() => {
        setSstFeedback(null);
        setSceneIdx((p) => p + 1);
      }, 2200);
    } else {
      playTone('lose', muted);
      const ansPrefix = lang === 'ja' ? '💡 こたえは' : '💡 Answer:';
      setSstFeedback({ ok: false, text: `${ansPrefix}【${correctLabel}】\n${whyText}` });
      speakText(whyText, muted, lang);
    }
  };

  return (
    <div className="center-box">
      <div className="mode-switch">
        <button
          className={subMode === 'dual' ? 'mode-btn active-mode' : 'mode-btn'}
          onClick={() => { playTone('tap', muted); setSubMode('dual'); setPlaying(false); }}
        >
          {t.dualTab}
        </button>
        <button
          className={subMode === 'emotion' ? 'mode-btn active-card-mode' : 'mode-btn'}
          onClick={() => { playTone('tap', muted); setSubMode('emotion'); setPlaying(false); }}
        >
          {t.emotionTab}
        </button>
      </div>

      {subMode === 'dual' ? (
        <div className="logic-card">
          <p className="logic-hint">{t.dualRule}</p>
          <div className="stats-row">
            <span className="pill pill-lv">⏱️ <strong>{timeLeft}s</strong></span>
            <span className="pill pill-best">⭐ {t.score}: <strong>{score}</strong></span>
          </div>

          {!playing ? (
            <button className="bouncy-btn btn-pink" onClick={startDual}>
              {t.start}
            </button>
          ) : (
            <>
              <div className="space-board">
                {[0, 1, 2, 3, 4].map((r) => (
                  <div key={r} className="space-row">
                    {[0, 1, 2].map((c) => {
                      const item = objs.find((o) => o.row === r && o.lane === c);
                      const isRocket = r === 4 && lane === c;
                      return (
                        <div key={c} className="space-cell">
                          {isRocket ? '🚀' : item ? (item.type === 'star' ? '⭐' : '☄️') : ''}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="sort-btn-row" style={{ marginTop: 10 }}>
                <button className="sort-btn sort-blue" onClick={() => { playTone('tap', muted); setLane((l) => Math.max(0, l - 1)); }}>⬅️</button>
                <button className="sort-btn sort-blue" onClick={() => { playTone('tap', muted); setLane((l) => Math.min(2, l + 1)); }}>➡️</button>
              </div>
              <button
                type="button"
                onClick={startDual}
                style={{ marginTop: 8, padding: '6px 14px', borderRadius: 999, border: '1px solid #cbd5e1', background: '#f8fafc', color: '#475569', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
              >
                🔄 {lang === 'ja' ? 'やりなおす' : 'Reset'}
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="logic-card">
          {sstFeedback && (
            <div
              className="clear-banner pop-in"
              style={{
                whiteSpace: 'pre-wrap',
                background: sstFeedback.ok ? '#dcfce7' : '#fef3c7',
                color: sstFeedback.ok ? '#166534' : '#92400e',
                border: sstFeedback.ok ? '2px solid #22c55e' : '2px solid #f59e0b',
              }}
            >
              {sstFeedback.text}
            </div>
          )}
          <div className="logic-emoji">{currentScene.sceneEmoji}</div>
          <p className="logic-hint" onClick={() => speakText(currentScene.text[lang] || currentScene.text.ja, muted, lang)}>
            {currentScene.text[lang] || currentScene.text.ja}
          </p>
          <button
            type="button"
            onClick={() => speakText(currentScene.text[lang] || currentScene.text.ja, muted, lang)}
            style={{ marginBottom: 8, padding: '6px 14px', borderRadius: 999, border: '1.5px solid #38bdf8', background: '#f0f9ff', color: '#0369a1', fontWeight: 800, fontSize: 12.5, cursor: 'pointer' }}
          >
            🔊 {lang === 'ja' ? 'もう1かいきく' : 'Listen Again'}
          </button>
          <p style={{ fontSize: '0.82rem', fontWeight: 800, color: '#475569', margin: '0 0 10px' }}>
            {t.emotionPrompt}
          </p>
          <div className="tidy-bin-grid">
            {t.emotions.map((emLabel, idx) => (
              <button key={idx} className="tidy-bin-btn" onClick={() => handleEmotionPick(idx)}>
                <span className="bin-label">{emLabel}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

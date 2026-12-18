import React, { useState } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import type { LangCode } from './i18n';

interface LogicTidyGameProps {
  lang: LangCode;
  muted: boolean;
  onSuccess: () => void;
}

const INFERENCE_QUESTIONS = [
  {
    emoji: '🖍️',
    hint: {
      ja: 'おえかきに つかう「くれ◯ん」の ◯に入る もじは？',
      en: 'Drawing tool: "C R A Y _ N" — Which letter is missing?',
      es: 'Para dibujar: "L Á P _ Z" — ¿Qué letra falta?',
      pt: 'Para desenhar: "L Á P _ S" — Qual letra falta?',
      vi: 'Dùng để vẽ: "B Ú T  M À _" — Chữ nào còn thiếu?',
      zh: '画画用的“蜡 _”里缺少哪个字？',
      ko: '그림 그릴 때 쓰는 「크레◯」의 ◯에 들어갈 글자는?',
      tl: 'Pangkulay: "K R A Y _ L A" — Anong letra ang nawawala?',
      th: 'ใช้วาดรูป: "สีเที ◯ น" ตัวอักษรใดหายไป?',
    },
    wordDisplay: {
      ja: 'くれ ◯ ん',
      en: 'C R A Y _ N',
      es: 'L Á P _ Z',
      pt: 'L Á P _ S',
      vi: 'B Ú T  M À _',
      zh: '蜡 ◯',
      ko: '크 레 ◯',
      tl: 'K R A Y _ L A',
      th: 'สี เ ที ◯ น',
    },
    choices: {
      ja: ['よ', 'め', 'さ'],
      en: ['O', 'K', 'Z'],
      es: ['I', 'M', 'T'],
      pt: ['I', 'R', 'B'],
      vi: ['U', 'A', 'I'],
      zh: ['笔', '水', '树'],
      ko: ['파스', '나무', '구름'],
      tl: ['O', 'E', 'U'],
      th: ['ย', 'ม', 'ก'],
    },
    answer: {
      ja: 'よ',
      en: 'O',
      es: 'I',
      pt: 'I',
      vi: 'U',
      zh: '笔',
      ko: '파스',
      tl: 'O',
      th: 'ย',
    },
    fullWord: {
      ja: 'くれよん',
      en: 'CRAYON',
      es: 'LÁPIZ',
      pt: 'LÁPIS',
      vi: 'BÚT MÀU',
      zh: '蜡笔',
      ko: '크레파스',
      tl: 'KRAYOLA',
      th: 'สีเทียน',
    },
  },
  {
    emoji: '🍎',
    hint: {
      ja: 'あかくて あまい くだもの「り◯ご」の ◯は？',
      en: 'Sweet red fruit: "A P P L _" — Which letter is missing?',
      es: 'Fruta roja dulce: "M A N Z A N _" — ¿Qué letra falta?',
      pt: 'Fruta vermelha doce: "M A Ç _" — Qual letra falta?',
      vi: 'Quả màu đỏ ngọt: "Q U Ả  T Á _" — Chữ nào thiếu?',
      zh: '又红又甜的“苹 _”里缺少哪个字？',
      ko: '빨갛고 달콤한 과일 「사◯」의 ◯에 들어갈 글자는?',
      tl: 'Matamis na pulang prutas: "M A N S _ N A S" — Anong letra ang kulang?',
      th: 'ผลไม้สีแดงหวานอร่อย: "แ อ ◯ เ ปิ้ ล" ตัวอักษรใดหายไป?',
    },
    wordDisplay: {
      ja: 'り ◯ ご',
      en: 'A P P L _',
      es: 'M A N Z A N _',
      pt: 'M A Ç _',
      vi: 'Q U Ả  T Á _',
      zh: '苹 ◯',
      ko: '사 ◯',
      tl: 'M A N S _ N A S',
      th: 'แ อ ◯ เ ปิ้ ล',
    },
    choices: {
      ja: ['ん', 'く', 'た'],
      en: ['E', 'P', 'X'],
      es: ['A', 'O', 'U'],
      pt: ['Ã', 'E', 'O'],
      vi: ['O', 'Ư', 'Ê'],
      zh: ['果', '花', '草'],
      ko: ['과', '자', '다리'],
      tl: ['A', 'I', 'O'],
      th: ['ป', 'ง', 'ด'],
    },
    answer: {
      ja: 'ん',
      en: 'E',
      es: 'A',
      pt: 'Ã',
      vi: 'O',
      zh: '果',
      ko: '과',
      tl: 'A',
      th: 'ป',
    },
    fullWord: {
      ja: 'りんご',
      en: 'APPLE',
      es: 'MANZANA',
      pt: 'MAÇÃ',
      vi: 'QUẢ TÁO',
      zh: '苹果',
      ko: '사과',
      tl: 'MANSANAS',
      th: 'แอปเปิ้ล',
    },
  },
  {
    emoji: '👟',
    hint: {
      ja: 'そとに でるときに はく「く◯」の ◯は？',
      en: 'Wear on your feet: "S H O _ S" — Which letter is missing?',
      es: 'En los pies: "Z A P A T _ S" — ¿Qué letra falta?',
      pt: 'Nos pés: "S A P A T _ S" — Qual letra falta?',
      vi: 'Đi vào chân: "Đ Ô I  G I À _" — Chữ nào thiếu?',
      zh: '出门穿在脚上的“鞋 _”里缺少哪个字？',
      ko: '밖에 나갈 때 신는 「신◯」의 ◯에 들어갈 글자는?',
      tl: 'Isinusuot sa paa: "S A P _ T O S" — Anong letra ang kulang?',
      th: 'สวมใส่ที่เท้าเวลาออกไปข้างนอก: "ร อ ง เ ◯ า" ตัวอักษรใดหายไป?',
    },
    wordDisplay: {
      ja: 'く ◯',
      en: 'S H O _ S',
      es: 'Z A P A T _ S',
      pt: 'S A P A T _ S',
      vi: 'Đ Ô I  G I À _',
      zh: '鞋 ◯',
      ko: '신 ◯',
      tl: 'S A P _ T O S',
      th: 'ร อ ง เ ◯ า',
    },
    choices: {
      ja: ['つ', 'ま', 'り'],
      en: ['E', 'B', 'W'],
      es: ['O', 'E', 'I'],
      pt: ['O', 'A', 'U'],
      vi: ['Y', 'K', 'M'],
      zh: ['子', '帽', '衣'],
      ko: ['발', '문', '호등'],
      tl: ['A', 'E', 'U'],
      th: ['ท้', 'ก้', 'จ้'],
    },
    answer: {
      ja: 'つ',
      en: 'E',
      es: 'O',
      pt: 'O',
      vi: 'Y',
      zh: '子',
      ko: '발',
      tl: 'A',
      th: 'ท้',
    },
    fullWord: {
      ja: 'くつ',
      en: 'SHOES',
      es: 'ZAPATOS',
      pt: 'SAPATOS',
      vi: 'ĐÔI GIÀY',
      zh: '鞋子',
      ko: '신발',
      tl: 'SAPATOS',
      th: 'รองเท้า',
    },
  },
];

const TIDY_ITEMS = [
  {
    emoji: '🧸',
    name: {
      ja: 'ぬいぐるみ', en: 'Plush Toy', es: 'Peluche', pt: 'Ursinho', vi: 'Gấu bông', zh: '毛绒玩具',
      ko: '인형', tl: 'Laruan', th: 'ตุ๊กตา',
    },
    bin: 'toy',
  },
  {
    emoji: '📖',
    name: {
      ja: 'えほん', en: 'Picture Book', es: 'Libro', pt: 'Livro', vi: 'Sách tranh', zh: '绘本',
      ko: '그림책', tl: 'Libro', th: 'หนังสือนิทาน',
    },
    bin: 'book',
  },
  {
    emoji: '🍌',
    name: {
      ja: 'バナナの皮', en: 'Banana Peel', es: 'Cáscara', pt: 'Casca', vi: 'Vỏ chuối', zh: '香蕉皮',
      ko: '바나나 껍질', tl: 'Balat ng saging', th: 'เปลือกกล้วย',
    },
    bin: 'trash',
  },
  {
    emoji: '🧦',
    name: {
      ja: 'ぬいだくつした', en: 'Dirty Socks', es: 'Calcetines', pt: 'Meia suja', vi: 'Tất bẩn', zh: '换下的袜子',
      ko: '벗은 양말', tl: 'Maruming medyas', th: 'ถุงเท้าที่ใช้แล้ว',
    },
    bin: 'laundry',
  },
];

const BINS = [
  {
    id: 'toy',
    emoji: '📦',
    label: {
      ja: 'おもちゃ箱', en: 'Toy Box', es: 'Caja Juguetes', pt: 'Caixa Brinquedos', vi: 'Hộp đồ chơi', zh: '玩具箱',
      ko: '장난감 상자', tl: 'Kahon ng Laruan', th: 'กล่องของเล่น',
    },
  },
  {
    id: 'book',
    emoji: '📚',
    label: {
      ja: 'ほんだな', en: 'Bookshelf', es: 'Estante', pt: 'Estante', vi: 'Giá sách', zh: '书架',
      ko: '책장', tl: 'Lalagyan ng Libro', th: 'ชั้นหนังสือ',
    },
  },
  {
    id: 'trash',
    emoji: '🗑️',
    label: {
      ja: 'ゴミばこ', en: 'Trash Can', es: 'Basura', pt: 'Lixeira', vi: 'Thùng rác', zh: '垃圾桶',
      ko: '쓰레기통', tl: 'Basurahan', th: 'ถังขยะ',
    },
  },
  {
    id: 'laundry',
    emoji: '🧺',
    label: {
      ja: 'せんたくカゴ', en: 'Laundry', es: 'Ropa Sucia', pt: 'Cesto Roupa', vi: 'Giỏ đồ giặt', zh: '洗衣篮',
      ko: '빨래 바구니', tl: 'Labahan', th: 'ตะกร้าผ้า',
    },
  },
];

export const LogicTidyGame: React.FC<LogicTidyGameProps> = ({ lang, muted, onSuccess }) => {
  const [subMode, setSubMode] = useState<'inference' | 'tidy'>('inference');
  const [qIndex, setQIndex] = useState<number>(0);
  const [tidyIndex, setTidyIndex] = useState<number>(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const currentQ = INFERENCE_QUESTIONS[qIndex % INFERENCE_QUESTIONS.length];
  const currentTidy = TIDY_ITEMS[tidyIndex % TIDY_ITEMS.length];

  const handleInferenceChoice = (ch: string) => {
    if (ch === currentQ.answer[lang]) {
      playTone('win', muted);
      onSuccess();
      const fw = currentQ.fullWord[lang];
      setFeedback(`⭕ ${fw} ! ⭐+1`);
      speakText(fw, muted, lang);
      setTimeout(() => { setFeedback(null); setQIndex((p) => p + 1); }, 1200);
    } else {
      playTone('lose', muted);
      setFeedback('🤔 Try again!');
      setTimeout(() => setFeedback(null), 900);
    }
  };

  const handleTidyChoice = (binId: string) => {
    if (binId === currentTidy.bin) {
      playTone('win', muted);
      onSuccess();
      const nm = currentTidy.name[lang];
      setFeedback(`✨ ${nm} → OK! ⭐+1`);
      speakText(nm, muted, lang);
      setTimeout(() => { setFeedback(null); setTidyIndex((p) => p + 1); }, 1200);
    } else {
      playTone('lose', muted);
      setFeedback('💡 Another box!');
      setTimeout(() => setFeedback(null), 900);
    }
  };

  return (
    <div className="center-box">
      <div className="mode-switch">
        <button className={subMode === 'inference' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => { playTone('tap', muted); setSubMode('inference'); setFeedback(null); }}>
          🧩 Quiz
        </button>
        <button className={subMode === 'tidy' ? 'mode-btn active-mint-sub' : 'mode-btn'} onClick={() => { playTone('tap', muted); setSubMode('tidy'); setFeedback(null); }}>
          🧸 Tidy Up
        </button>
      </div>

      {feedback && <div className="clear-banner pop-in">{feedback}</div>}

      {subMode === 'inference' ? (
        <div className="logic-card">
          <div className="logic-emoji">{currentQ.emoji}</div>
          <p className="logic-hint" onClick={() => speakText(currentQ.hint[lang], muted, lang)}>
            {currentQ.hint[lang]} 🔊
          </p>
          <div className="logic-word-box">{currentQ.wordDisplay[lang]}</div>
          <div className="logic-choices">
            {currentQ.choices[lang].map((ch) => (
              <button key={ch} className="candy-btn num-c2" onClick={() => handleInferenceChoice(ch)}>
                {ch}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="logic-card">
          <div className="tidy-target-box">
            <span className="tidy-emoji">{currentTidy.emoji}</span>
            <span className="tidy-name">{currentTidy.name[lang]}</span>
          </div>
          <div className="tidy-bin-grid">
            {BINS.map((b) => (
              <button key={b.id} className="tidy-bin-btn" onClick={() => handleTidyChoice(b.id)}>
                <span className="bin-emoji">{b.emoji}</span>
                <span className="bin-label">{b.label[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { MamaChat } from './MamaChat';
import type { LangCode } from './i18n';

interface MamaSupportProps {
  lang: LangCode;
  digitBest: number;
  panelBest: number;
  sgBestLevel: number;
  cardBest: number;
  totalPlays: number;
}

const MAMA_LABELS: Record<LangCode, {
  tabAdvice: string;
  tabChat: string;
  cheerTitle: string;
  cheers: string[];
  aiBadge: string;
  sceneHeading: string;
}> = {
  ja: {
    tabAdvice: '🤖 脳タイプ分析＆声かけ',
    tabChat: '💬 世界公的支援＆AI相談',
    cheerTitle: '💐 お母さんへAIからのひとこと',
    cheers: [
      '毎日お子さんと向き合っているだけで100点満点です。今日は5分だけお茶を飲んで深呼吸しましょう☕',
      'うまくいかない日があっても、お母さんのせいではありません。脳の成長には波があって当然です🌱',
      '「怒っちゃったな」と気づけること自体が、お子さんを大切に思っている証拠です💐',
    ],
    aiBadge: '🤖 お子さんの脳トレ結果からAI分析',
    sceneHeading: '🗣️ 困ったときの「魔法の声かけ変換」',
  },
  en: {
    tabAdvice: '🤖 Brain Type & Tips',
    tabChat: '💬 Public Support & AI Chat',
    cheerTitle: '💐 A Warm Note for Mom',
    cheers: [
      'Just showing up for your child every day is already 100 points. Take 5 minutes to breathe today ☕',
      'Hard days are not your fault. Brain development naturally has ups and downs 🌱',
      'Noticing when you lose patience proves how deeply you care about your child 💐',
    ],
    aiBadge: '🤖 AI Analysis from Child’s Play Data',
    sceneHeading: '🗣️ Magic Phrase Reframing',
  },
  es: {
    tabAdvice: '🤖 Análisis Cerebral y Consejos',
    tabChat: '💬 Apoyo Público y Chat AI',
    cheerTitle: '💐 Un Mensaje para Mamá',
    cheers: [
      'Estar al lado de tu hijo cada día ya vale 100 puntos. Tómate 5 minutos para respirar hoy ☕',
      'Los días difíciles no son tu culpa. El desarrollo cerebral tiene altibajos naturales 🌱',
      'Notar cuando pierdes la paciencia demuestra cuánto amas a tu hijo 💐',
    ],
    aiBadge: '🤖 Análisis AI según los juegos de tu hijo',
    sceneHeading: '🗣️ Frases Mágicas para Momentos Difíciles',
  },
  pt: {
    tabAdvice: '🤖 Análise Cerebral e Dicas',
    tabChat: '💬 Apoio Público e Chat AI',
    cheerTitle: '💐 Mensagem para a Mamãe',
    cheers: [
      'Estar ao lado do seu filho todos os dias já vale nota 100. Descanse 5 minutinhos hoje ☕',
      'Dias difíceis não são culpa sua. O desenvolvimento cerebral tem altos e baixos naturais 🌱',
      'Perceber quando ficamos bravas mostra o quanto você ama seu filho 💐',
    ],
    aiBadge: '🤖 Análise da AI com base nos jogos',
    sceneHeading: '🗣️ Frases Mágicas para Momentos Difíceis',
  },
  vi: {
    tabAdvice: '🤖 Phân tích não & Lời khuyên',
    tabChat: '💬 Hỗ trợ công lập & Tư vấn AI',
    cheerTitle: '💐 Lời nhắn gửi Mẹ',
    cheers: [
      'Chỉ cần mẹ ở bên con mỗi ngày đã là 100 điểm rồi. Hãy nghỉ ngơi 5 phút nhé ☕',
      'Những ngày khó khăn không phải lỗi của mẹ đâu. Sự phát triển của trẻ luôn có lúc lên xuống 🌱',
      'Việc mẹ nhận ra mình nóng giận chứng tỏ mẹ yêu thương con rất nhiều 💐',
    ],
    aiBadge: '🤖 Phân tích AI từ kết quả của bé',
    sceneHeading: '🗣️ Cách nói chuyện tích cực',
  },
  zh: {
    tabAdvice: '🤖 脑力分析与沟通建议',
    tabChat: '💬 全球公办支援与AI咨询',
    cheerTitle: '💐 AI送给妈妈的暖心话',
    cheers: [
      '每天陪伴孩子就已经是100分了。今天请深呼吸休息5分钟吧 ☕',
      '遇到不顺利的日子也不是妈妈的错，大脑成长本来就有起伏 🌱',
      '能意识到“刚才发火了”正说明妈妈非常深爱着孩子 💐',
    ],
    aiBadge: '🤖 根据孩子训练结果生成的AI分析',
    sceneHeading: '🗣️ 困难时刻的“魔法沟通转换”',
  },
};

const SCENE_TIPS = [
  {
    id: 'morning',
    label: '🌅 Morning / 朝の支度',
    ng: '「早くしなさい！ / Hurry up!」',
    ok: '「時計の針が【6】になるまでに履けるかな？ / Can we beat the clock to 6?」',
    why: '焦らせる言葉は脳をフリーズさせます。ゲーム化すると動き出せます。',
  },
  {
    id: 'game',
    label: '🎮 Screen Time / ゲーム切り替え',
    ng: '「いい加減にしなさい！ / Turn it off right now!」',
    ok: '「あと3分でタイマーが鳴るよ / 3-minute warning before timer rings!」',
    why: '過集中からの急停止はパニックの元。事前予告が有効です。',
  },
  {
    id: 'clean',
    label: '🧸 Tidy Up / お片付け',
    ng: '「全部片付けなさい！ / Clean everything!」',
    ok: '「まずは赤いおもちゃを3個だけ箱に入れよう！ / Let’s put just 3 red toys in the box!」',
    why: '範囲を1つに絞ると実行機能が働きやすくなります。',
  },
  {
    id: 'panic',
    label: '😭 Meltdown / かんしゃく',
    ng: '「なんで泣いてるの！ / Why are you crying?!」',
    ok: '「びっくりしたね。落ち着くまで隣にいるよ / I’m right here until you feel calm.」',
    why: 'パニック中はまず安心感を与えるのが最短ルートです。',
  },
];

export const MamaSupport: React.FC<MamaSupportProps> = ({
  lang,
  digitBest,
  panelBest,
  sgBestLevel,
  cardBest,
  totalPlays,
}) => {
  const [mamaTab, setMamaTab] = useState<'advice' | 'chat'>('chat');
  const [selectedScene, setSelectedScene] = useState<string>('morning');
  const [cheerIdx, setCheerIdx] = useState<number>(0);

  const t = MAMA_LABELS[lang];

  const getAiParentingAdvice = () => {
    if (totalPlays === 0) {
      return {
        typeTitle: '🔍 Data Standby / データ分析待機中',
        summary: 'Play 1-2 brain games to analyze visual vs. auditory strengths. / 「🎮 脳トレ」で1〜2回遊ぶと得意な覚え方を分析します。',
        actionTip: 'Try Digits & Grid Memory first! / まずは「数字きおく」と「場所きおく」を試してみてください。',
      };
    }
    if (panelBest > digitBest) {
      return {
        typeTitle: '👀 Visual Learner / 見て理解する「視覚優位タイプ」',
        summary: `Visual (${panelBest}) > Auditory (${digitBest}). Visual cues work much better than long verbal instructions.`,
        actionTip: 'Show picture cards or written notes instead of repeating verbal reminders. / 口で3回言うより絵カードやメモを1枚見せるとスッと動けます！',
      };
    }
    if (digitBest > panelBest) {
      return {
        typeTitle: '👂 Auditory & Rhythm Learner / 言葉とリズムで覚えるタイプ',
        summary: `Auditory (${digitBest}) > Visual (${panelBest}). Rhythmic cues and speaking steps aloud boost memory.`,
        actionTip: 'Use short rhythmic chants or let your child say the next step aloud. / リズムに乗せたり本人に声に出させると実行力がアップします！',
      };
    }
    if (sgBestLevel <= 2) {
      return {
        typeTitle: '⚡ High-Energy Explorer / アクセル全開タイプ',
        summary: 'Strong curiosity and fast reactions. Practicing impulse control in Stop & Go.',
        actionTip: 'Tell them what TO do ("Walk slowly") instead of "Don’t run!". / 否定語より「やっていい行動」を短く伝えると落ち着きます。',
      };
    }
    if (cardBest < 8) {
      return {
        typeTitle: '🐢 Careful & Steady / じっくりマイペースタイプ',
        summary: 'Needs extra transition time when rules or schedules change.',
        actionTip: 'Always give a 3-minute countdown before switching activities. / 「あと3分で終わり」の事前予告だけでパニックが激減します。',
      };
    }
    return {
      typeTitle: '🌟 Balanced All-Rounder / バランス成長タイプ',
      summary: `Digits (${digitBest}), Visual (${panelBest}), Flexibility (${cardBest}) are growing steadily!`,
      actionTip: 'Praise specific small efforts right away to build confidence. / できた小さな行動を具体的に褒めると自己肯定感が伸びます。',
    };
  };

  const aiAdvice = getAiParentingAdvice();
  const currentScene = SCENE_TIPS.find((s) => s.id === selectedScene) || SCENE_TIPS[0];

  return (
    <section>
      <div className="mama-sub-tabs">
        <button
          className={mamaTab === 'chat' ? 'mama-sub-btn active-msub' : 'mama-sub-btn'}
          onClick={() => setMamaTab('chat')}
        >
          {t.tabChat}
        </button>
        <button
          className={mamaTab === 'advice' ? 'mama-sub-btn active-msub' : 'mama-sub-btn'}
          onClick={() => setMamaTab('advice')}
        >
          {t.tabAdvice}
        </button>
      </div>

      {mamaTab === 'chat' ? (
        <MamaChat lang={lang} />
      ) : (
        <>
          <div className="mama-cheer-card">
            <div className="mama-cheer-top">
              <span>{t.cheerTitle}</span>
              <button
                className="mini-refresh-btn"
                onClick={() => setCheerIdx((prev) => (prev + 1) % t.cheers.length)}
              >
                🔄
              </button>
            </div>
            <p className="mama-cheer-text">{t.cheers[cheerIdx % t.cheers.length]}</p>
          </div>

          <div className="ai-parent-box">
            <div className="ai-badge">{t.aiBadge}</div>
            <h3 className="parent-type-title">{aiAdvice.typeTitle}</h3>
            <p className="parent-summary">{aiAdvice.summary}</p>
            <div className="parent-action-card">
              <strong>💡 Tip:</strong>
              <p>{aiAdvice.actionTip}</p>
            </div>
          </div>

          <h3 className="section-heading" style={{ marginTop: 16 }}>{t.sceneHeading}</h3>
          <div className="scene-grid">
            {SCENE_TIPS.map((sc) => (
              <button
                key={sc.id}
                className={selectedScene === sc.id ? 'scene-btn active-scene' : 'scene-btn'}
                onClick={() => setSelectedScene(sc.id)}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="phrase-compare-card pop-in">
            <div className="phrase-ng">❌ {currentScene.ng}</div>
            <div className="phrase-ok">⭕ {currentScene.ok}</div>
            <p className="phrase-why">🧠 {currentScene.why}</p>
          </div>
        </>
      )}
    </section>
  );
};

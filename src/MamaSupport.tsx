import { PublicSosGuide } from './PublicSosGuide';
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

const MAMA_UI: Record<LangCode, {
  tabChat: string;
  tabAdvice: string;
  cheerTitle: string;
  cheers: string[];
  calmTitle: string;
  calmDesc: string;
  calmBtn: string;
  calmActive: string;
  sceneHeading: string;
}> = {
  ja: {
    tabChat: '💬 お悩み相談・地域ナビ',
    tabAdvice: '🗣️ 魔法の声かけ変換',
    cheerTitle: '🌸 今日のママ・パパへの言葉',
    cheers: [
      'あなたが笑っていると、それだけでお子さんの心は安心で満たされます。',
      '完璧じゃなくて大丈夫。今日もお子さんを守って育てているだけで100点満点です。',
      'うまくいかない日は、深呼吸して温かい飲み物を一口飲んでくださいね。',
      'お子さんの一番の味方はあなたです。一人で抱え込まず、ここでいつでも吐き出してください。',
    ],
    calmTitle: '🌿 心がザワザワする時の27秒リセット',
    calmDesc: 'イライラや不安で苦しい時は、まず親御さん自身が深呼吸して心を落ち着けましょう。',
    calmBtn: '3秒吸って・6秒吐く（×3回）（ガイド開始）',
    calmActive: 'ゆっくり鼻から吸って… 口からふぅ〜っと長く吐きましょう…',
    sceneHeading: '🗣️ 困った時の「魔法の声かけ変換」',
  },
  en: {
    tabChat: '💬 Caring AI Chat & Local Help',
    tabAdvice: '🗣️ Magic Phrase Converter',
    cheerTitle: '🌸 A Warm Note for You Today',
    cheers: [
      'When you feel calm and supported, your child feels safe too.',
      'You don’t have to be perfect. Caring for your child today is already 10/10.',
      'On tough days, take a slow breath and have a warm sip of tea or water.',
      'You are your child’s biggest ally. Never carry everything alone—share here anytime.',
    ],
    calmTitle: '🌿 27-Second Parent Reset',
    calmDesc: 'When stress builds up, take a brief pause to steady your own heart first.',
    calmBtn: 'Start 27s Reset (3s in / 6s out × 3)',
    calmActive: 'Breathe in slowly through your nose... and exhale gently...',
    sceneHeading: '🗣️ Helpful Phrase Swaps for Tough Moments',
  },
  es: {
    tabChat: '💬 Chat IA Empático y Ayuda Local',
    tabAdvice: '🗣️ Frases Mágicas para Calmar',
    cheerTitle: '🌸 Mensaje de Apoyo para Ti Hoy',
    cheers: [
      'Cuando tú estás en calma, el corazón de tu hijo también se siente seguro.',
      'No tienes que ser perfecta. Cuidar de tu hijo hoy ya vale 100 puntos.',
      'En los días difíciles, respira profundo y tómate un momento para ti.',
      'No estás sola. Aquí puedes desahogarte sin que nadie te juzgue.',
    ],
    calmTitle: '🌿 Pausa de 27 Segundos para Mamá/Papá',
    calmDesc: 'Antes de responder, regálate una respiración profunda para recuperar la calma.',
    calmBtn: 'Iniciar Respiración Lenta',
    calmActive: 'Inhala suave por la nariz... y exhala despacio por la boca...',
    sceneHeading: '🗣️ Cambio de Frases para Momentos Difíciles',
  },
  pt: {
    tabChat: '💬 Chat IA Acolhedor e Apoio Local',
    tabAdvice: '🗣️ Frases Mágicas de Apoio',
    cheerTitle: '🌸 Uma Mensagem Carinhosa para Você',
    cheers: [
      'Quando você está bem e acolhida, seu filho também se sente seguro.',
      'Você não precisa ser perfeita. Cuidar do seu filho hoje já é nota 10.',
      'Nos dias difíceis, respire fundo e tome um gole de água com calma.',
      'Você não está sozinha. Desabafe aqui sempre que precisar.',
    ],
    calmTitle: '🌿 Pausa de 27 Segundos para Você',
    calmDesc: 'Quando o cansaço bater, respire fundo primeiro para acalmar seu coração.',
    calmBtn: 'Iniciar Respiração Calma',
    calmActive: 'Inspire devagar pelo nariz... e solte o ar bem devagar...',
    sceneHeading: '🗣️ Troca de Frases para Momentos Difíceis',
  },
  vi: {
    tabChat: '💬 Trò chuyện AI & Hỗ trợ Địa phương',
    tabAdvice: '🗣️ Câu nói Kỳ diệu cho Con',
    cheerTitle: '🌸 Lời nhắn Dịu dàng Dành cho Bạn',
    cheers: [
      'Khi cha mẹ bình an, trái tim của con cũng sẽ cảm thấy an toàn.',
      'Bạn không cần phải hoàn hảo. Yêu thương và chăm sóc con hôm nay đã là tuyệt vời nhất.',
      'Những ngày mệt mỏi, hãy hít thở sâu và dành cho mình một phút nghỉ ngơi nhé.',
      'Bạn không hề đơn độc. Hãy chia sẻ bất cứ điều gì tại đây bất cứ lúc nào.',
    ],
    calmTitle: '🌿 27 Giây Thư giãn cho Cha Mẹ',
    calmDesc: 'Khi căng thẳng, hãy hít thở sâu để giữ bình tĩnh cho chính mình trước nhé.',
    calmBtn: 'Bắt đầu Hít thở Chậm',
    calmActive: 'Hít vào thật chậm bằng mũi... và thở ra nhẹ nhàng...',
    sceneHeading: '🗣️ Đổi cách nói giúp con dễ hợp tác hơn',
  },
  zh: {
    tabChat: '💬 暖心AI倾诉与当地支持',
    tabAdvice: '🗣️ 魔法沟通话术转换',
    cheerTitle: '🌸 今天送给爸爸妈妈的暖心话',
    cheers: [
      '只有父母先安心，孩子的心才会感到真正的安全。',
      '不必做完美的父母，今天用心陪伴孩子就已经是100分了。',
      '觉得累的时候，请先深呼吸，喝一口温水歇一歇。',
      '你不是一个人在战斗，随时都可以在这里倾诉所有的委屈和烦恼。',
    ],
    calmTitle: '🌿 父母情绪27秒深呼吸重置',
    calmDesc: '感到焦虑或快要发火时，先让自己慢下来深呼吸一次。',
    calmBtn: '开始27秒重置（吸气3秒・呼气6秒 × 3次）',
    calmActive: '用鼻子慢慢深吸气……再用嘴巴缓缓吐气……',
    sceneHeading: '🗣️ 困难时刻的“魔法沟通转换”',
  },
  ko: {
    tabChat: '💬 따뜻한 AI 상담・지역 안내',
    tabAdvice: '🗣️ 마법의 말투 변환',
    cheerTitle: '🌸 오늘 엄마・아빠에게 전하는 말',
    cheers: [
      '부모님이 웃고 계시면, 그것만으로도 아이의 마음은 안심으로 채워집니다.',
      '완벽하지 않아도 괜찮아요. 오늘도 아이를 지키고 돌본 것만으로 100점입니다.',
      '힘든 날에는 깊게 숨을 들이마시고 따뜻한 차 한 잔 드세요.',
      '혼자 껴안지 마세요. 언제든 이곳에서 속마음을 털어놓으세요.',
    ],
    calmTitle: '🌿 마음이 불안할 때 27초 리셋',
    calmDesc: '화나거나 답답할 때는 먼저 부모님 자신이 심호흡하며 마음을 가라앉혀 보세요.',
    calmBtn: '27초 리셋 시작 (3초 들이마시고・6초 내쉬기 × 3회)',
    calmActive: '코로 천천히 숨을 들이마시고… 입으로 길게 후~ 내쉬세요…',
    sceneHeading: '🗣️ 곤란할 때 쓰는 「마법의 말투 변환」',
  },
  tl: {
    tabChat: '💬 Mapagmalasakit na AI Chat at Tulong',
    tabAdvice: '🗣️ Magic Phrase Converter',
    cheerTitle: '🌸 Mainit na Mensahe para sa Magulang',
    cheers: [
      'Kapag kalmado ka, ramdam din ng anak mo na ligtas siya.',
      'Hindi mo kailangang maging perpekto. Sapat na ang pagmamahal mo ngayong araw.',
      'Sa mahihirap na araw, huminga nang malalim at magpahinga sandali.',
      'Hindi ka nag-iisa. Magbahagi rito anumang oras.',
    ],
    calmTitle: '🌿 27-Segundong Pahinga para sa Magulang',
    calmDesc: 'Bago sumagot, huminga muna nang malalim upang pakalmahin ang sarili.',
    calmBtn: 'Simulan ang Mabagal na Paghinga',
    calmActive: 'Huminga nang dahan-dahan sa ilong... at ibuga sa bibig...',
    sceneHeading: '🗣️ Mga Tamang Salita sa Mahihirap na Sitwasyon',
  },
  th: {
    tabChat: '💬 คุยกับ AI ที่เข้าใจและค้นหาหน่วยงานใกล้บ้าน',
    tabAdvice: '🗣️ เปลี่ยนคำพูดให้ลูกเข้าใจง่าย',
    cheerTitle: '🌸 ข้อความให้กำลังใจคุณพ่อคุณแม่วันนี้',
    cheers: [
      'เมื่อคุณพ่อคุณแม่ใจเย็นและสบายใจ ลูกก็จะรู้สึกปลอดภัยไปด้วยค่ะ',
      'ไม่จำเป็นต้องสมบูรณ์แบบ แค่ดูแลและรักลูกในวันนี้ก็ยอดเยี่ยมที่สุดแล้วค่ะ',
      'ในวันที่เหนื่อยล้า ลองหายใจลึกๆ และจิบน้ำอุ่นๆ สักนิดนะคะ',
      'คุณไม่ได้อยู่คนเดียว ระบายความในใจที่นี่ได้ตลอดเวลาเลยค่ะ',
    ],
    calmTitle: '🌿 รีเซ็ตใจ 27 วินาทีสำหรับคุณพ่อคุณแม่',
    calmDesc: 'เมื่อรู้สึกเครียดหรือหงุดหงิด ลองหายใจลึกๆ เพื่อพักใจของตัวเองก่อนนะคะ',
    calmBtn: 'เริ่มรีเซ็ต 27 วิ (เข้า 3 วิ / ออก 6 วิ × 3 รอบ)',
    calmActive: 'หายใจเข้าทางจมูกช้าๆ… แล้วผ่อนลมหายใจออกทางปากยาวๆ…',
    sceneHeading: '🗣️ เปลี่ยนคำพูดในสถานการณ์ที่รับมือยาก',
  },
};

const SCENE_TIPS = [
  {
    id: 'morning',
    label: '🌅 Morning / 朝の支度',
    ng: '「早くしなさい！ / Hurry up!」',
    ok: '「時計の針が【6】になるまでに履けるかな？ / Can we beat the clock to 6?」',
    why: '焦らせる言葉は脳をフリーズさせます。遊びに変えると動き出せます。',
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

const TIMER_LABELS: Record<LangCode, { badge: string; round: (r: number, rem: number) => string; inhale: string; exhale: string; stop: string; done: string }> = {
  ja: { badge: '1:2 呼吸法', round: (r, rem) => `${r}かいめ / 3かい（のこり ${rem}びょう）`, inhale: '🌬️ 鼻から すってー……', exhale: '😮‍💨 口から 長く はいてー……', stop: '⏹️ やめる', done: '✨ 27秒リセット完了！少し呼吸が深くなりましたね。' },
  en: { badge: '1:2 Breathing', round: (r, rem) => `Round ${r} / 3 (${rem}s left)`, inhale: '🌬️ Breathe in gently...', exhale: '😮‍💨 Breathe out slowly...', stop: '⏹️ Stop', done: '✨ 27-Second Reset complete! Take a gentle breath.' },
  es: { badge: 'Respiración 1:2', round: (r, rem) => `Ronda ${r} / 3 (quedan ${rem}s)`, inhale: '🌬️ Inhala suave...', exhale: '😮‍💨 Exhala despacio...', stop: '⏹️ Detener', done: '✨ ¡Pausa de 27 segundos completada!' },
  pt: { badge: 'Respiração 1:2', round: (r, rem) => `Ciclo ${r} / 3 (faltam ${rem}s)`, inhale: '🌬️ Inspire devagar...', exhale: '😮‍💨 Solte o ar bem devagar...', stop: '⏹️ Parar', done: '✨ Pausa de 27 segundos concluída!' },
  vi: { badge: 'Thở 1:2', round: (r, rem) => `Lần ${r} / 3 (còn ${rem} giây)`, inhale: '🌬️ Hít vào nhẹ nhàng...', exhale: '😮‍💨 Thở ra thật chậm...', stop: '⏹️ Dừng lại', done: '✨ Hoàn thành 27 giây thư giãn!' },
  zh: { badge: '1:2 呼吸法', round: (r, rem) => `第 ${r} / 3 轮（剩余 ${rem} 秒）`, inhale: '🌬️ 鼻子慢慢吸气……', exhale: '😮‍💨 嘴巴缓缓吐气……', stop: '⏹️ 停止', done: '✨ 27秒重置完成！呼吸变深了一些呢。' },
  ko: { badge: '1:2 호흡법', round: (r, rem) => `${r}회 / 3회 (남은 시간 ${rem}초)`, inhale: '🌬️ 코로 천천히 들이마시고……', exhale: '😮‍💨 입으로 길게 내쉬세요……', stop: '⏹️ 멈추기', done: '✨ 27초 리셋 완료! 호흡이 한결 편안해졌어요.' },
  tl: { badge: '1:2 Paghinga', round: (r, rem) => `Ikot ${r} / 3 (${rem}s natitira)`, inhale: '🌬️ Huminga nang dahan-dahan...', exhale: '😮‍💨 Ibuga nang mabagal...', stop: '⏹️ Ihinto', done: '✨ Tapos na ang 27-segundong pahinga!' },
  th: { badge: 'หายใจ 1:2', round: (r, rem) => `รอบที่ ${r} / 3 (เหลือ ${rem} วินาที)`, inhale: '🌬️ หายใจเข้าช้าๆ……', exhale: '😮‍💨 ผ่อนลมหายใจออกยาวๆ……', stop: '⏹️ หยุด', done: '✨ รีเซ็ต 27 วินาทีเสร็จสมบูรณ์!' },
};

function Reset27TimerCard({ lang, title, desc, startLabel }: { lang: LangCode; title: string; desc: string; startLabel: string }) {
  const [running, setRunning] = React.useState(false);
  const [tick, setTick] = React.useState(0); // 0..26 (9秒×3回=27秒)
  const [done, setDone] = React.useState(false);
  const tl = TIMER_LABELS[lang] || TIMER_LABELS.en;

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTick((prev) => {
        if (prev + 1 >= 27) {
          setRunning(false);
          setDone(true);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const secInCycle = tick % 9; // 0..2:吸う(3秒), 3..8:吐く(6秒)
  const isIn = secInCycle < 3;
  const remain = isIn ? (3 - secInCycle) : (6 - (secInCycle - 3));
  const round = Math.floor(tick / 9) + 1;

  return (
    <div style={{
      padding: '14px 14px',
      borderRadius: 16,
      background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
      border: '3px solid #0d9488',
      boxShadow: '0 4px 12px rgba(13, 148, 136, 0.18)',
      marginBottom: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontWeight: 900, color: '#115e59', fontSize: 15 }}>{title}</span>
        <span style={{ background: '#0d9488', color: '#fff', fontSize: 11, fontWeight: 800, padding: '2px 8px', borderRadius: 999 }}>
          {tl.badge}
        </span>
      </div>
      <p style={{ margin: '0 0 10px', color: '#134e4a', fontSize: 12.5, lineHeight: 1.5, fontWeight: 600 }}>{desc}</p>

      {running ? (
        <div style={{ background: '#ffffff', borderRadius: 12, padding: '12px', textAlign: 'center', border: '2px solid #14b8a6' }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#0f766e', marginBottom: 2 }}>
            {tl.round(round, 27 - tick)}
          </div>
          <div style={{ fontSize: 18, fontWeight: 900, color: isIn ? '#0284c7' : '#059669' }}>
            {isIn ? tl.inhale : tl.exhale}
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: '#0f172a', lineHeight: 1.2, margin: '4px 0' }}>
            {remain}
          </div>
          <button
            type="button"
            onClick={() => { setRunning(false); setTick(0); }}
            style={{ marginTop: 4, padding: '6px 16px', borderRadius: 999, border: '1px solid #94a3b8', background: '#f8fafc', color: '#334155', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
          >
            {tl.stop}
          </button>
        </div>
      ) : (
        <div>
          {done && (
            <div style={{ background: '#ffffff', color: '#065f46', fontWeight: 800, fontSize: 12.5, padding: '8px 10px', borderRadius: 10, marginBottom: 8, border: '1px solid #5eead4', textAlign: 'center' }}>
              {tl.done}
            </div>
          )}
          <button
            type="button"
            onClick={() => { setDone(false); setTick(0); setRunning(true); }}
            style={{
              width: '100%',
              padding: '11px 16px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(90deg, #0d9488 0%, #0f766e 100%)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 3px 8px rgba(13, 148, 136, 0.3)',
            }}
          >
            🫁 {startLabel}
          </button>
        </div>
      )}
    </div>
  );
}

export const MamaSupport: React.FC<MamaSupportProps> = ({ lang }) => {
  const [mamaTab, setMamaTab] = useState<'chat' | 'advice'>('chat');
  const [selectedScene, setSelectedScene] = useState<string>('morning');
  const [cheerIdx, setCheerIdx] = useState<number>(0);

  const t = MAMA_UI[lang] || MAMA_UI.en;
  const currentScene = SCENE_TIPS.find((s) => s.id === selectedScene) || SCENE_TIPS[0];

  return (
    <section>
      <div className="mama-cheer-card" style={{ marginBottom: 10 }}>
      <PublicSosGuide lang={lang} />
        <div className="mama-cheer-top">
          <span>{t.cheerTitle}</span>
          <button
            type="button"
            className="mini-refresh-btn"
            onClick={() => setCheerIdx((prev) => (prev + 1) % t.cheers.length)}
          >
            🔄
          </button>
        </div>
        <p className="mama-cheer-text">{t.cheers[cheerIdx % t.cheers.length]}</p>
      </div>

      <Reset27TimerCard
        lang={lang}
        title={t.calmTitle}
        desc={t.calmDesc}
        startLabel={t.calmBtn}
      />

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
          <h3 className="section-heading" style={{ marginTop: 12 }}>{t.sceneHeading}</h3>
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
import React, { useState, useEffect } from 'react';
import { playTone } from './sound';
import { speakText } from './voice';
import type { LangCode } from './i18n';

interface CareToolsProps {
  lang: LangCode;
  muted: boolean;
}

const SOS_CARDS: { emoji: string; label: Record<LangCode, string>; speech: Record<LangCode, string>; bg: string }[] = [
  { emoji: '🚽', label: { ja:'トイレ', en:'Toilet', es:'Baño', pt:'Banheiro', vi:'Vệ sinh', zh:'厕所', ko:'화장실', tl:'CR', th:'ห้องน้ำ' }, speech: { ja:'トイレに いきたいです', en:'I need the toilet', es:'Quiero ir al baño', pt:'Quero ir ao banheiro', vi:'Con muốn đi vệ sinh', zh:'我想去厕所', ko:'화장실에 가고 싶어요', tl:'Gusto kong mag-CR', th:'หนูอยากเข้าห้องน้ำค่ะ' }, bg: '#e0f2fe' },
  { emoji: '🤕', label: { ja:'いたい', en:'It hurts', es:'Me duele', pt:'Está doendo', vi:'Con bị đau', zh:'我好疼', ko:'아파요', tl:'Masakit', th:'เจ็บปวด' }, speech: { ja:'いたい ところが あります', en:'Something hurts', es:'Me duele algo', pt:'Algo está doendo', vi:'Con đang bị đau', zh:'我有地方疼', ko:'아픈 곳이 있어요', tl:'May masakit sa akin', th:'หนูเจ็บตรงนี้ค่ะ' }, bg: '#fee2e2' },
  { emoji: '🛑', label: { ja:'いやだ・やめて', en:'Stop / No', es:'Para / No', pt:'Para / Não', vi:'Không thích', zh:'不要这样', ko:'싫어요', tl:'Ayoko / Tigil', th:'ไม่เอา / หยุด' }, speech: { ja:'いやです。やめてください', en:'No, please stop', es:'No, por favor para', pt:'Não, por favor pare', vi:'Không thích, xin dừng lại', zh:'我不喜欢，请停下来', ko:'싫어요, 멈춰주세요', tl:'Ayoko, itigil mo', th:'ไม่เอาค่ะ กรุณาหยุดนะคะ' }, bg: '#ffedd5' },
  { emoji: '😮‍💨', label: { ja:'きゅうけい', en:'Break', es:'Descanso', pt:'Pausa', vi:'Nghỉ ngơi', zh:'休息一下', ko:'휴식', tl:'Pahinga', th:'ขอพัก' }, speech: { ja:'すこし きゅうけい したいです', en:'I need a short break', es:'Necesito un descanso', pt:'Preciso de uma pausa', vi:'Con muốn nghỉ một chút', zh:'我想休息一会儿', ko:'잠시 쉬고 싶어요', tl:'Kailangan ko ng pahinga', th:'หนูขอพักสักครู่นะคะ' }, bg: '#fef3c7' },
  { emoji: '🔊', label: { ja:'おとが うるさい', en:'Too loud', es:'Muy ruidoso', pt:'Muito barulho', vi:'Ồn quá', zh:'声音太吵', ko:'시끄러워요', tl:'Maingay', th:'เสียงดังเกินไป' }, speech: { ja:'おとが おおきくて つらいです', en:'It is too loud for me', es:'Hay demasiado ruido', pt:'Está muito barulhento', vi:'Tiếng ồn làm con khó chịu', zh:'声音太大我受不了', ko:'소리가 너무 커서 힘들어요', tl:'Masyadong maingay', th:'เสียงดังเกินไป หนูไม่ไหวค่ะ' }, bg: '#f3e8ff' },
  { emoji: '🆘', label: { ja:'たすけて', en:'Help me', es:'Ayúdame', pt:'Me ajuda', vi:'Giúp con với', zh:'帮帮我', ko:'도와주세요', tl:'Tulungan mo ako', th:'ช่วยด้วยค่ะ' }, speech: { ja:'こまっています。たすけてください', en:'I need help please', es:'Necesito ayuda por favor', pt:'Preciso de ajuda por favor', vi:'Con đang gặp khó, giúp con với', zh:'我遇到困难了，请帮帮我', ko:'곤란해요, 도와주세요', tl:'Kailangan ko ng tulong', th:'หนูลำบากอยู่ ช่วยหนูด้วยค่ะ' }, bg: '#ffe4e6' },
  { emoji: '🥤', label: { ja:'のどかわいた', en:'Thirsty', es:'Tengo sed', pt:'Com sede', vi:'Khát nước', zh:'口渴了', ko:'목말라요', tl:'Uhaw', th:'หิวน้ำ' }, speech: { ja:'おみずが のみたいです', en:'I want some water', es:'Quiero tomar agua', pt:'Quero beber água', vi:'Con muốn uống nước', zh:'我想喝水', ko:'물이 마시고 싶어요', tl:'Gusto kong uminom ng tubig', th:'หนูอยากดื่มน้ำค่ะ' }, bg: '#ecfeff' },
  { emoji: '🍙', label: { ja:'おなかすいた', en:'Hungry', es:'Tengo hambre', pt:'Com fome', vi:'Đói bụng', zh:'肚子饿', ko:'배고파요', tl:'Gutom', th:'หิวข้าว' }, speech: { ja:'おなかが すきました', en:'I am hungry', es:'Tengo hambre', pt:'Estou com fome', vi:'Con đói bụng rồi', zh:'我肚子饿了', ko:'배가 고파요', tl:'Gutom na ako', th:'หนูหิวข้าวแล้วค่ะ' }, bg: '#fef9c3' },
  { emoji: '😨', label: { ja:'こわい', en:'Scared', es:'Tengo miedo', pt:'Com medo', vi:'Sợ hãi', zh:'好害怕', ko:'무서워요', tl:'Natatakot', th:'กลัว' }, speech: { ja:'こわいです。そばに いてください', en:'I am scared, stay with me', es:'Tengo miedo, quédate conmigo', pt:'Estou com medo, fique comigo', vi:'Con sợ lắm, ở bên con nhé', zh:'我很害怕，请陪在我身边', ko:'무서워요, 옆에 있어주세요', tl:'Natatakot ako, samahan mo ako', th:'หนูกลัวค่ะ อยู่ข้างๆ หนูนะคะ' }, bg: '#e0e7ff' },
  { emoji: '⏳', label: { ja:'まって', en:'Wait', es:'Espera', pt:'Espera', vi:'Đợi chút', zh:'等一下', ko:'기다려주세요', tl:'Sandali', th:'รอก่อน' }, speech: { ja:'まだ じゅんびちゅうです。まってください', en:'Please wait a moment', es:'Espera un momento por favor', pt:'Espere um momento por favor', vi:'Xin đợi con một chút nhé', zh:'我还没准备好，请等一下', ko:'아직 준비 중이에요, 기다려주세요', tl:'Maghintay sandali', th:'หนูกำลังเตรียมตัว รอก่อนนะคะ' }, bg: '#f1f5f9' },
  { emoji: '🤗', label: { ja:'だっこ・ぎゅっ', en:'Hug me', es:'Abrázame', pt:'Me abraça', vi:'Ôm con', zh:'抱抱我', ko:'안아주세요', tl:'Yakapin mo ako', th:'กอดหน่อย' }, speech: { ja:'あんしん したいので ぎゅっとしてください', en:'Please give me a hug', es:'Dame un abrazo por favor', pt:'Me dá um abraço por favor', vi:'Ôm con một cái cho yên tâm nhé', zh:'请抱抱我让我安心', ko:'안심하고 싶어요, 안아주세요', tl:'Yakapin mo ako para kumalma', th:'กอดหนูหน่อยนะคะ หนูอยากอุ่นใจ' }, bg: '#fce7f3' },
  { emoji: '🙏', label: { ja:'ありがとう', en:'Thank you', es:'Gracias', pt:'Obrigado', vi:'Cảm ơn', zh:'谢谢你', ko:'고마워요', tl:'Salamat', th:'ขอบคุณ' }, speech: { ja:'やさしく してくれて ありがとう', en:'Thank you for being kind', es:'Gracias por ayudarme', pt:'Obrigado por ajudar', vi:'Cảm ơn đã giúp đỡ con', zh:'谢谢你这么温柔地帮我', ko:'친절하게 해줘서 고마워요', tl:'Salamat sa tulong mo', th:'ขอบคุณที่ใจดีกับหนูนะคะ' }, bg: '#dcfce7' },
];

export const CareTools: React.FC<CareToolsProps> = ({ lang, muted }) => {
  const [subTab, setSubTab] = useState<'sos' | 'timer' | 'helpcard' | 'guide'>('sos');
  const [spokenBanner, setSpokenBanner] = useState<string>('');

  // 視覚タイマー用ステート
  const [totalSec, setTotalSec] = useState(180);
  const [leftSec, setLeftSec] = useState(180);
  const [running, setRunning] = useState(false);

  // ヘルプカード（お守り情報）
  const [childNote, setChildNote] = useState(() => localStorage.getItem('hugkids_help_note') || '');
  const [emergencyTel, setEmergencyTel] = useState(() => localStorage.getItem('hugkids_help_tel') || '');

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeftSec((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playTone('chime', muted);
          speakText(lang === 'ja' ? 'おしまいの じかんです！ つぎに すすもうね' : 'Time is up! Let us move to the next step!', muted, lang);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, muted, lang]);

  const startTimer = (mins: number) => {
    const s = mins * 60;
    setTotalSec(s);
    setLeftSec(s);
    setRunning(true);
    playTone('tap', muted);
    speakText(lang === 'ja' ? `あと ${mins}ふん で おしまいだよ` : `${mins} minutes left!`, muted, lang);
  };

  const handleSosTap = (card: typeof SOS_CARDS[number]) => {
    const msg = card.speech[lang] || card.speech.ja;
    setSpokenBanner(`${card.emoji} ${msg}`);
    playTone('tap', muted);
    speakText(msg, muted, lang);
  };

  const saveHelpCard = (note: string, tel: string) => {
    setChildNote(note);
    setEmergencyTel(tel);
    localStorage.setItem('hugkids_help_note', note);
    localStorage.setItem('hugkids_help_tel', tel);
  };

  const pct = totalSec > 0 ? Math.max(0, Math.min(100, (leftSec / totalSec) * 100)) : 0;
  const mm = String(Math.floor(leftSec / 60)).padStart(2, '0');
  const ss = String(leftSec % 60).padStart(2, '0');

  return (
    <div style={{ padding: '10px', maxWidth: '520px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '10px' }}>
        {[
          { id: 'sos' as const, label: lang === 'ja' ? '🗣️ SOS代弁カード' : '🗣️ SOS Voice Cards', bg: '#e11d48' },
          { id: 'timer' as const, label: lang === 'ja' ? '⏰ おしまいタイマー' : '⏰ Visual Timer', bg: '#d97706' },
          { id: 'helpcard' as const, label: lang === 'ja' ? '🪪 お守りヘルプカード' : '🪪 Help ID Card', bg: '#0284c7' },
          { id: 'guide' as const, label: lang === 'ja' ? '❓ 30秒つかいかた' : '❓ 30s Guide', bg: '#4f46e5' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            style={{
              padding: '9px 6px', borderRadius: '12px', border: 'none', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer',
              background: subTab === t.id ? t.bg : '#e2e8f0',
              color: subTab === t.id ? '#fff' : '#334155',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'sos' && (
        <div style={{ background: '#fff', borderRadius: '20px', padding: '12px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#be123c', textAlign: 'center', marginBottom: '8px' }}>
            {lang === 'ja' ? '👆 言葉が出ないときは 絵をタップしてね（声で伝えるよ）' : '👆 Tap a picture to speak for you'}
          </div>
          {spokenBanner && (
            <div style={{ background: '#ffe4e6', border: '2px solid #f43f5e', borderRadius: '14px', padding: '10px', textAlign: 'center', fontWeight: 900, fontSize: '1.05rem', color: '#881337', marginBottom: '10px' }}>
              🔊 {spokenBanner}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {SOS_CARDS.map((c, i) => (
              <button
                key={i}
                onClick={() => handleSosTap(c)}
                style={{
                  background: c.bg, border: '2px solid rgba(0,0,0,0.08)', borderRadius: '16px', padding: '10px 4px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px', cursor: 'pointer', minHeight: '76px',
                }}
              >
                <span style={{ fontSize: '1.9rem', lineHeight: 1 }}>{c.emoji}</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 900, color: '#1e293b', textAlign: 'center', lineHeight: 1.2 }}>{c.label[lang] || c.label.ja}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {subTab === 'timer' && (
        <div style={{ background: '#fff', borderRadius: '20px', padding: '16px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)', textAlign: 'center' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#b45309', marginBottom: '10px' }}>
            {lang === 'ja' ? '🌈 いろが なくなったら おしまいだよ！' : '🌈 When the color bar finishes, time is up!'}
          </div>
          <div style={{ width: '100%', height: '38px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden', marginBottom: '10px', border: '2px solid #cbd5e1' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: pct > 30 ? 'linear-gradient(90deg, #10b981, #34d399)' : 'linear-gradient(90deg, #ef4444, #f59e0b)', transition: 'width 0.5s linear' }} />
          </div>
          <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#1e293b', marginBottom: '12px' }}>
            {leftSec === 0 ? (lang === 'ja' ? '🎉 おしまい！' : '🎉 Finished!') : `${mm}:${ss}`}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '10px' }}>
            {[1, 3, 5, 10].map((m) => (
              <button key={m} onClick={() => startTimer(m)} style={{ padding: '10px 4px', borderRadius: '12px', border: '2px solid #f59e0b', background: '#fffbeb', fontWeight: 900, color: '#92400e', cursor: 'pointer' }}>
                {m}{lang === 'ja' ? 'ふん' : 'm'}
              </button>
            ))}
          </div>
          <button onClick={() => setRunning(!running)} style={{ padding: '10px 24px', borderRadius: '14px', border: 'none', background: running ? '#64748b' : '#16a34a', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>
            {running ? (lang === 'ja' ? '⏸ いちじていし' : '⏸ Pause') : (lang === 'ja' ? '▶️ スタート' : '▶️ Start')}
          </button>
        </div>
      )}

      {subTab === 'helpcard' && (
        <div style={{ background: '#fff', borderRadius: '20px', padding: '14px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)' }}>
          <div style={{ background: '#e0f2fe', border: '2px solid #0284c7', borderRadius: '14px', padding: '12px', marginBottom: '10px' }}>
            <div style={{ fontWeight: 900, fontSize: '1rem', color: '#0369a1', marginBottom: '4px' }}>
              🪪 {lang === 'ja' ? '【周囲の方へのお願い】デジタルヘルプカード' : 'Digital Help Card for Helpers'}
            </div>
            <p style={{ fontSize: '0.84rem', color: '#0f172a', margin: 0, lineHeight: 1.5 }}>
              {lang === 'ja'
                ? 'この子は発達特性があり、パニックや強い不安で言葉が出にくくなることがあります。叱らずに静かな場所で少し見守っていただけると助かります。'
                : 'This child has developmental differences and may struggle to speak when overwhelmed. Please stay calm and give them a quiet space.'}
            </p>
          </div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginBottom: '4px' }}>
            {lang === 'ja' ? '✏️ 苦手なこと・落ち着く方法（自由メモ）' : '✏️ Triggers & Calming Tips'}
          </label>
          <textarea
            rows={2}
            value={childNote}
            onChange={(e) => saveHelpCard(e.target.value, emergencyTel)}
            placeholder={lang === 'ja' ? '例：大きな音が苦手です。好きなタオルを持つと落ち着きます。' : 'e.g., Sensitive to loud sounds. Holding a soft towel helps.'}
            style={{ width: '100%', borderRadius: '10px', border: '1px solid #cbd5e1', padding: '8px', fontSize: '0.85rem', marginBottom: '8px', boxSizing: 'border-box' }}
          />
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginBottom: '4px' }}>
            {lang === 'ja' ? '📞 保護者の緊急連絡先' : '📞 Emergency Contact Phone'}
          </label>
          <input
            type="tel"
            value={emergencyTel}
            onChange={(e) => saveHelpCard(childNote, e.target.value)}
            placeholder="090-XXXX-XXXX"
            style={{ width: '100%', borderRadius: '10px', border: '1px solid #cbd5e1', padding: '8px', fontSize: '0.9rem', boxSizing: 'border-box' }}
          />
        </div>
      )}

      {subTab === 'guide' && (
        <div style={{ background: '#fff', borderRadius: '20px', padding: '14px', boxShadow: '0 4px 14px rgba(0,0,0,0.08)', fontSize: '0.86rem', lineHeight: 1.55, color: '#1e293b' }}>
          <div style={{ fontWeight: 900, fontSize: '1rem', color: '#4338ca', marginBottom: '8px' }}>
            ❓ {lang === 'ja' ? 'はじめての30秒つかいかたガイド' : '30-Second Quick Guide'}
          </div>
          <div style={{ background: '#eef2ff', padding: '8px 10px', borderRadius: '10px', marginBottom: '6px' }}>
            <strong>① {lang === 'ja' ? '1日3分・楽しくことば遊び' : '3 Mins/Day Word Play'}</strong><br />
            {lang === 'ja' ? '忘却曲線が「忘れかけた言葉」を自動で出します。間違えても怒らず「声に出してみよう！」ボタンを押すだけでOK。' : 'Spaced repetition automatically reviews words before they are forgotten.'}
          </div>
          <div style={{ background: '#fff1f2', padding: '8px 10px', borderRadius: '10px', marginBottom: '6px' }}>
            <strong>② {lang === 'ja' ? 'パニック・切り替え時はSOS＆タイマー' : 'SOS Cards & Visual Timer'}</strong><br />
            {lang === 'ja' ? '言葉が出ないときは「SOS代弁カード」をタップ。遊びの終わりは「おしまいタイマー」で見通しを作ります。' : 'Use SOS voice cards when overwhelmed, and the visual timer before transitions.'}
          </div>
          <div style={{ background: '#ecfdf5', padding: '8px 10px', borderRadius: '10px' }}>
            <strong>③ {lang === 'ja' ? 'お母さんが限界のときは「ママ相談室」へ' : 'Parent Support & Public Aid'}</strong><br />
            {lang === 'ja' ? '無料低額診療・特別児童扶養手当・24時間無料相談など、役所でそのまま見せられるSOSメモも入っています。' : 'Includes public financial/medical aid guides and 24/7 free hotlines.'}
          </div>
        </div>
      )}
    </div>
  );
};

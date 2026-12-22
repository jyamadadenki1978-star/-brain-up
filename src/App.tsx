import { useState, useEffect, useRef } from 'react';
import './App.css';
import { playTone } from './sound';
import { StatsTab, type GameMode } from './StatsTab';
import { BossBattle } from './BossBattle';
import { ALL_BUDDIES } from './BuddyGacha';
import { RoutineBoard } from './RoutineBoard';
import { LogicTidyGame } from './LogicTidyGame';
import { MedicalTrainGame } from './MedicalTrainGame';
import { LANGUAGES, UI_DICT, type LangCode } from './i18n';
import { speakText, listenChildVoice } from './voice';
import { FAVORITE_THEMES, analyzeBehavior } from './aiObserver';
import { AngerAndSocialDojo } from './AngerAndSocialDojo';
import { ButterflyTraceGame, AuditoryMemoryGame, DeskTidyGame } from './NewTherapyGames';
import { VisualSearchGame, InnerClockGame, LeftRightMirrorGame } from './ExtraCognitiveGames';
import { SafetyAndUniversalHub, type UniversalSettings } from './SafetyAndUniversalHub';


type Tab = 'game' | 'tasks' | 'gacha' | 'mama';
type ExtendedGameMode = GameMode | 'logic' | 'medical' | 'social' | 'butterfly' | 'auditory' | 'desktidy' | 'visualsearch' | 'innerclock' | 'mirror';
type SgSignalType = 'go' | 'stop' | 'stop';
type TimerSubMode = 'visual' | 'breathe';
type QuestSubMode = 'routine' | 'quest' | 'decompose' | 'timer';
type CardRule = 'color' | 'shape';

interface SortCard { color: 'red' | 'blue'; shape: 'star' | 'circle'; }
interface SubTask { id: string; text: string; done: boolean; }

const PRESET_DECOMPOSITIONS: Record<string, string[]> = {
  片付け: ['1分だけタイマーをセットする', '床に落ちているゴミを3つだけゴミ箱に入れる', '机の上のコップやお皿をキッチンへ運ぶ', '脱ぎっぱなしの服を1枚だけカゴに入れる', '今日はここまで！自分を思いきり褒める'],
  おかたづけ: ['おもちゃを3つだけ おもちゃ箱に入れる', 'ゴミを1つだけ ゴミ箱にポイする', '絵本やノートを1さつ 机の上にそろえる', 'できたらバンザイ！⭐をゲット！'],
  宿題: ['ふでばこと プリントを 机に出す', 'えんぴつを持って 名前だけ書く', '最初の1問だけ やってみる', 'できたら ひと休みしてOK！'],
  しゅくだい: ['ふでばこと プリントを 机に出す', 'えんぴつを持って 名前だけ書く', '最初の1問だけ やってみる', 'できたら ひと休みしてOK！'],
  おきがえ: ['着る服を 1まい 目の前に置く', 'ズボン（またはスカート）をはく', '上の服を着て ボタンをとめる', 'へんしん完了！かっこいい！'],
};

function generateSteps(input: string): string[] {
  const trimmed = input.trim();
  for (const [key, steps] of Object.entries(PRESET_DECOMPOSITIONS)) {
    if (trimmed.includes(key)) return steps;
  }
  return [`「${trimmed}」の道具を 1つだけ 目の前に出す`, '最初の 2分だけ 手をつけてみる', '1つできたら 深呼吸する', 'つづきをやるか 休憩するか えらぶ'];
}

const NUM_COLORS = ['num-c1', 'num-c2', 'num-c3', 'num-c4', 'num-c5', 'num-c6', 'num-c7', 'num-c8', 'num-c9'];
const randomCard = (): SortCard => ({ color: Math.random() < 0.5 ? 'red' : 'blue', shape: Math.random() < 0.5 ? 'star' : 'circle' });
const MOOD_EMOJIS = ['😠', '😢', '😫', '🤯'];
const getTodayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function App() {
  const [lang, setLang] = useState<LangCode>(() => (localStorage.getItem('br_lang') as LangCode) || 'ja');
  const [activeTab, setActiveTab] = useState<Tab>('game');
  const [gameMode, setGameMode] = useState<ExtendedGameMode>('digits');
  const [questSubMode, setQuestSubMode] = useState<QuestSubMode>('routine');
  const [muted, setMuted] = useState<boolean>(false);

  const [stars, setStars] = useState<number>(() => Number(localStorage.getItem('wm_stars')) || 5);
  const [unlockedBuddies, setUnlockedBuddies] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('br_buddies') || '["owl"]'); } catch { return ['owl']; }
  });
  const [selectedBuddyId, setSelectedBuddyId] = useState<string>(() => localStorage.getItem('br_sel_buddy') || 'owl');
  const [selectedHat, setSelectedHat] = useState<string>(() => localStorage.getItem('br_sel_hat') || '');
  const [favTheme, setFavTheme] = useState<string>(() => localStorage.getItem('hk_fav_theme') || 'auto');
  const [customPhoto, setCustomPhoto] = useState<string>(() => localStorage.getItem('hk_custom_photo') || '');
  const [showDojo, setShowDojo] = useState<boolean>(false);
  const [uSettings, setUSettings] = useState<UniversalSettings>(() => {
    try {
      return JSON.parse(localStorage.getItem('hk_usettings') || '{"noTextMode":false,"bgTint":"default","sfxOff":false,"region":"jp"}');
    } catch {
      return { noTextMode: false, bgTint: 'default', sfxOff: false, region: 'jp' };
    }
  });
  const effectiveMuted = muted || uSettings.sfxOff;
  const activeThemeObj = FAVORITE_THEMES.find((th) => th.id === favTheme) || FAVORITE_THEMES[0];
  const aiInsight = analyzeBehavior(lang);
  const bgMap: Record<string, string> = { default: '', ivory: '#fefce8', mint: '#f0fdf4', lavender: '#faf5ff' };


  const [bossHp, setBossHp] = useState<number>(() => Number(localStorage.getItem('br_boss_hp')) || 3);
  const [bossDefeated, setBossDefeated] = useState<number>(() => Number(localStorage.getItem('br_boss_def')) || 0);

  const [playDates, setPlayDates] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('br_play_dates') || '[]'); } catch { return []; }
  });
  const [totalPlays, setTotalPlays] = useState<number>(() => Number(localStorage.getItem('br_total_plays')) || 0);
  const [combo, setCombo] = useState<number>(0);
  const [failStreak, setFailStreak] = useState<number>(0);
  const [autoSwitchNotice, setAutoSwitchNotice] = useState<string | null>(null);

  const [digitLevel, setDigitLevel] = useState<number>(() => Number(localStorage.getItem('wm_level')) || 2);
  const [digitBest, setDigitBest] = useState<number>(() => Number(localStorage.getItem('wm_best')) || 0);
  const [panelLevel, setPanelLevel] = useState<number>(() => Number(localStorage.getItem('pm_level')) || 2);
  const [panelBest, setPanelBest] = useState<number>(() => Number(localStorage.getItem('pm_best')) || 0);

  const [phase, setPhase] = useState<'idle' | 'showing' | 'input' | 'result'>('idle');
  const [sequence, setSequence] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [litCell, setLitCell] = useState<number | null>(null);
  const [lastResult, setLastResult] = useState<{ ok: boolean; msg: string } | null>(null);

  const [sgLevel, setSgLevel] = useState<number>(() => Number(localStorage.getItem('sg_level')) || 1);
  const [sgBestLevel, setSgBestLevel] = useState<number>(() => Number(localStorage.getItem('sg_best_lv')) || 1);
  const [sgPhase, setSgPhase] = useState<'idle' | 'waiting' | 'signal' | 'roundEnd'>('idle');
  const [sgSignal, setSgSignal] = useState<SgSignalType>('go');
  const [sgScore, setSgScore] = useState<number>(0);
  const [sgRound, setSgRound] = useState<number>(0);
  const [sgFeedback, setSgFeedback] = useState<string>('');
  const sgDeckRef = useRef<SgSignalType[]>([]);
  const sgScoreRef = useRef<number>(0);
  const sgLevelRef = useRef<number>(sgLevel);
  const signalStartRef = useRef<number>(0);
  const sgTimerRef = useRef<number | null>(null);

  const [cardBest, setCardBest] = useState<number>(() => Number(localStorage.getItem('cd_best')) || 0);
  const [cardPhase, setCardPhase] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [cardRule, setCardRule] = useState<CardRule>('color');
  const [currentCard, setCurrentCard] = useState<SortCard>({ color: 'red', shape: 'star' });
  const [cardScore, setCardScore] = useState<number>(0);
  const [cardTimeLeft, setCardTimeLeft] = useState<number>(30);
  const [ruleBanner, setRuleBanner] = useState<string | null>(null);
  const [cardFlash, setCardFlash] = useState<'ok' | 'ng' | null>(null);
  const cardStreakRef = useRef<number>(0);
  const nextRuleShiftRef = useRef<number>(3);
  const cardScoreRef = useRef<number>(0);

  const [timerSubMode, setTimerSubMode] = useState<TimerSubMode>('visual');
  const [totalSeconds, setTotalSeconds] = useState<number>(180);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(180);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerFinished, setTimerFinished] = useState<boolean>(false);

  const [breathActive, setBreathActive] = useState<boolean>(false);
  const [breathTick, setBreathTick] = useState<number>(0);
  const [flyingBalloon, setFlyingBalloon] = useState<{ emoji: string; label: string } | null>(null);
  const [listeningVoice, setListeningVoice] = useState<boolean>(false);
  const [voiceHeardText, setVoiceHeardText] = useState<string | null>(null);

  const damageBoss = () => {
    setBossHp((hp) => {
      if (hp <= 1) {
        setBossDefeated((d) => d + 1);
        setStars((s) => s + 2);
        return 3;
      }
      return hp - 1;
    });
  };

  const recordActivity = () => {
    const today = getTodayKey();
    setPlayDates((prev) => (prev.includes(today) ? prev : [...prev, today]));
    setTotalPlays((p) => p + 1);
  };

  useEffect(() => { sgLevelRef.current = sgLevel; }, [sgLevel]);

  useEffect(() => {
    localStorage.setItem('br_lang', lang);
    localStorage.setItem('wm_level', String(digitLevel));
    localStorage.setItem('wm_best', String(digitBest));
    localStorage.setItem('pm_level', String(panelLevel));
    localStorage.setItem('pm_best', String(panelBest));
    localStorage.setItem('sg_level', String(sgLevel));
    localStorage.setItem('sg_best_lv', String(sgBestLevel));
    localStorage.setItem('cd_best', String(cardBest));
    localStorage.setItem('wm_stars', String(stars));
    localStorage.setItem('br_buddies', JSON.stringify(unlockedBuddies));
    localStorage.setItem('br_sel_buddy', selectedBuddyId);
    localStorage.setItem('br_sel_hat', selectedHat);
    localStorage.setItem('br_boss_hp', String(bossHp));
    localStorage.setItem('br_boss_def', String(bossDefeated));
    localStorage.setItem('br_play_dates', JSON.stringify(playDates));
    localStorage.setItem('br_total_plays', String(totalPlays));
  }, [lang, digitLevel, digitBest, panelLevel, panelBest, sgLevel, sgBestLevel, cardBest, stars, unlockedBuddies, selectedBuddyId, selectedHat, bossHp, bossDefeated, playDates, totalPlays]);

  useEffect(() => () => { if (sgTimerRef.current) window.clearTimeout(sgTimerRef.current); }, []);

  useEffect(() => {
    if (cardPhase !== 'playing') return;
    const id = window.setInterval(() => {
      setCardTimeLeft((prev) => {
        if (prev <= 1) {
          setCardPhase('ended');
          recordActivity();
          const finalSc = cardScoreRef.current;
          setCardBest((b) => Math.max(b, finalSc));
          if (finalSc >= 5) damageBoss();
          const earned = finalSc >= 15 ? 3 : finalSc >= 8 ? 2 : finalSc >= 1 ? 1 : 0;
          if (earned > 0) { playTone('win', effectiveMuted); setStars((s) => s + earned); }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [cardPhase, muted]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerFinished(true);
          recordActivity();
          playTone('chime', effectiveMuted);
          setStars((s) => s + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, muted]);

  useEffect(() => {
    if (!breathActive) return;
    const id = window.setInterval(() => setBreathTick((prev) => (prev + 1) % 12), 1000);
    return () => window.clearInterval(id);
  }, [breathActive]);

  const clearSgTimer = () => { if (sgTimerRef.current) { window.clearTimeout(sgTimerRef.current); sgTimerRef.current = null; } };

  const switchGameMode = (mode: ExtendedGameMode, isAuto = false) => {
    clearSgTimer();
    if (isAuto) playTone('switch', effectiveMuted);
    else { playTone('tap', effectiveMuted); setAutoSwitchNotice(null); }
    setGameMode(mode);
    setPhase('idle');
    setSequence([]);
    setUserInput([]);
    setLitCell(null);
    setLastResult(null);
    setSgPhase('idle');
    setCardPhase('idle');
    setFailStreak(0);
  };

  const startCardGame = () => {
    playTone('tap', effectiveMuted);
    setAutoSwitchNotice(null);
    cardScoreRef.current = 0;
    cardStreakRef.current = 0;
    nextRuleShiftRef.current = 3 + Math.floor(Math.random() * 2);
    setCardScore(0);
    setCardTimeLeft(30);
    setCardRule('color');
    setCurrentCard(randomCard());
    setRuleBanner(null);
    setCardFlash(null);
    setCardPhase('playing');
  };

  const handleCardAnswer = (choice: 'left' | 'right') => {
    if (cardPhase !== 'playing') return;
    const isCorrect =
      cardRule === 'color'
        ? (choice === 'left' && currentCard.color === 'red') || (choice === 'right' && currentCard.color === 'blue')
        : (choice === 'left' && currentCard.shape === 'star') || (choice === 'right' && currentCard.shape === 'circle');

    if (isCorrect) {
      playTone('step', effectiveMuted);
      const nextSc = cardScoreRef.current + 1;
      cardScoreRef.current = nextSc;
      setCardScore(nextSc);
      setCardFlash('ok');
      cardStreakRef.current += 1;
      if (cardStreakRef.current >= nextRuleShiftRef.current) {
        const nextRule: CardRule = cardRule === 'color' ? 'shape' : 'color';
        setCardRule(nextRule);
        cardStreakRef.current = 0;
        nextRuleShiftRef.current = 3 + Math.floor(Math.random() * 3);
        playTone('switch', effectiveMuted);
        setRuleBanner(nextRule === 'color' ? '🔄 🎨 COLOR!' : '🔄 🔷 SHAPE!');
        setTimeout(() => setRuleBanner(null), 1500);
      }
    } else {
      playTone('lose', effectiveMuted);
      setCardFlash('ng');
      cardStreakRef.current = 0;
    }
    setTimeout(() => setCardFlash(null), 180);
    setCurrentCard(randomCard());
  };

  const startMemoryRound = () => {
    playTone('tap', effectiveMuted);
    setAutoSwitchNotice(null);
    setUserInput([]);
    setLastResult(null);

    if (gameMode === 'digits') {
      const nums = Array.from({ length: digitLevel }, () => Math.floor(Math.random() * 9) + 1);
      setSequence(nums);
      setPhase('showing');
      setTimeout(() => setPhase('input'), Math.max(1200, digitLevel * 550));
    } else if (gameMode === 'panels') {
      const totalCells = panelLevel <= 2 ? 4 : 9;
      const cells: number[] = [];
      while (cells.length < panelLevel) {
        const c = Math.floor(Math.random() * totalCells);
        if (cells[cells.length - 1] !== c) cells.push(c);
      }
      setSequence(cells);
      setPhase('showing');
      cells.forEach((cellIdx, stepIdx) => {
        setTimeout(() => { setLitCell(cellIdx); playTone('flash', muted, cellIdx); }, stepIdx * 1100 + 400);
        setTimeout(() => setLitCell(null), stepIdx * 1100 + 950);
      });
      setTimeout(() => { setLitCell(null); setPhase('input'); }, cells.length * 1100 + 550);
    }
  };

  const replayMemorySequence = () => {
    if (sequence.length === 0) return;
    playTone('tap', effectiveMuted);
    setUserInput([]);
    setPhase('showing');
    if (gameMode === 'digits') {
      const showMs = Math.max(1400, sequence.length * 750);
      setTimeout(() => setPhase('input'), showMs);
    } else {
      let step = 0;
      const playStep = () => {
        if (step >= sequence.length) {
          setLitCell(null);
          setPhase('input');
          return;
        }
        setLitCell(sequence[step]);
        playTone('tap', effectiveMuted);
        setTimeout(() => {
          setLitCell(null);
          step++;
          setTimeout(playStep, 260);
        }, 550);
      };
      setTimeout(playStep, 300);
    }
  };

  const handleMemoryBackspace = () => {
    if (phase !== 'input' || userInput.length === 0) return;
    playTone('tap', effectiveMuted);
    setUserInput(prev => prev.slice(0, -1));
  };

  const handleMemorySelect = (val: number) => {
    if (phase !== 'input') return;
    if (gameMode === 'panels') playTone('flash', effectiveMuted, val);
    else playTone('tap', effectiveMuted);

    const next = [...userInput, val];
    setUserInput(next);
    const currentLevel = gameMode === 'digits' ? digitLevel : panelLevel;

    if (next.length === sequence.length) {
      recordActivity();
      let matchCount = 0;
      for (let i = 0; i < sequence.length; i++) {
        if (next[i] === sequence[i]) matchCount++;
        else break;
      }
      if (matchCount === sequence.length) {
        playTone('win', effectiveMuted);
        damageBoss();
        const nextCombo = combo + 1;
        const maxCap = gameMode === 'digits' ? 6 : 5;
        const shouldStepUp = nextCombo % 3 === 0;
        const nextLevel = shouldStepUp ? Math.min(maxCap, currentLevel + 1) : currentLevel;
        const gainedStars = 1 + (nextCombo >= 3 ? 1 : 0);
        if (gameMode === 'digits') { setDigitLevel(nextLevel); setDigitBest((p) => Math.max(p, digitLevel)); }
        else { setPanelLevel(nextLevel); setPanelBest((p) => Math.max(p, panelLevel)); }
        setCombo(nextCombo);
        setFailStreak(0);
        setStars((p) => p + gainedStars);
        setLastResult({ ok: true, msg: `🎉 ⭐+${gainedStars}` });
        setPhase('result');
      } else {
        playTone('lose', effectiveMuted);
        const prevLevel = Math.max(1, currentLevel - 1);
        if (gameMode === 'digits') setDigitLevel(prevLevel);
        else setPanelLevel(prevLevel);
        setCombo(0);
        const nextFails = failStreak + 1;
        setFailStreak(nextFails);
        if (nextFails >= 2) {
          const nextGame: ExtendedGameMode = gameMode === 'digits' ? 'panels' : 'logic';
          setAutoSwitchNotice('🔄 Mode Change!');
          switchGameMode(nextGame, true);
          return;
        }
        const ansText = gameMode === 'digits' ? sequence.join(' → ') : sequence.map((n) => `${n + 1}ばん`).join(' → ');
        const myText = gameMode === 'digits' ? next.join(' → ') : next.map((n: number) => `${n + 1}ばん`).join(' → ');
        setLastResult({
          ok: false,
          msg: lang === 'ja'
            ? `ざんねん！ せいかい：【 ${ansText} 】 ／ あなた：【 ${myText} 】`
            : `Answer: [ ${ansText} ] / Yours: [ ${myText} ]`
        });
        setPhase('result');
      }
    }
  };

  const startStopGoGame = () => {
    playTone('tap', effectiveMuted);
    setAutoSwitchNotice(null);
    const lv = sgLevelRef.current;
    const deck: SgSignalType[] = lv >= 5 ? ['go', 'go', 'go', 'stop', 'stop'] : ['go', 'go', 'go', 'stop', 'stop'];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    sgDeckRef.current = deck;
    sgScoreRef.current = 0;
    setSgScore(0);
    setSgRound(1);
    setSgFeedback('');
    queueNextSgSignal(1);
  };

  const queueNextSgSignal = (roundNum: number) => {
    clearSgTimer();
    setSgPhase('waiting');
    setSgFeedback('⏳ ...');
    const lv = sgLevelRef.current;
    const waitMs = Math.max(550, 950 - lv * 35) + Math.floor(Math.random() * 1100);
    sgTimerRef.current = window.setTimeout(() => {
      const sig: SgSignalType = sgDeckRef.current[roundNum - 1] ?? 'go';
      setSgSignal(sig);
      setSgPhase('signal');
      signalStartRef.current = Date.now();
      playTone('flash', muted, sig === 'go' ? 5 : sig === 'stop' ? 2 : 0);
      const limitMs = Math.max(750, 1750 - lv * 100);
      sgTimerRef.current = window.setTimeout(() => {
        if (sig === 'stop') handleSgSuccess(roundNum, null);
        else handleSgMiss(roundNum, '⏰ !');
      }, limitMs);
    }, waitMs);
  };

  const handleSgTap = () => {
    if (sgPhase === 'waiting') { clearSgTimer(); handleSgMiss(sgRound, '⚡ !'); return; }
    if (sgPhase !== 'signal') return;
    clearSgTimer();
    const elapsed = Date.now() - signalStartRef.current;
    if (sgSignal === 'go') handleSgSuccess(sgRound, elapsed);
    else handleSgMiss(sgRound, '🛑 !');
  };

  const finishStopGoSet = (finalScore: number, lastMsgPrefix: string) => {
    recordActivity();
    const currentLv = sgLevelRef.current;
    let nextLv = currentLv;
    if (finalScore >= 4) {
      nextLv = Math.min(10, currentLv + 1);
      setSgBestLevel((p) => Math.max(p, nextLv));
      damageBoss();
    } else if (finalScore <= 2) {
      nextLv = Math.max(1, currentLv - 1);
    }
    setSgLevel(nextLv);
    const bonus = finalScore >= 4 ? 2 : finalScore >= 3 ? 1 : 0;
    if (bonus > 0) { playTone('win', effectiveMuted); setStars((s) => s + bonus); }
    setSgFeedback(`${lastMsgPrefix} [${finalScore}/5] Lv.${nextLv} ${bonus > 0 ? `⭐+${bonus}` : ''}`);
    setSgPhase('roundEnd');
  };

  const handleSgSuccess = (roundNum: number, reactionMs: number | null) => {
    playTone('step', effectiveMuted);
    const nextScore = sgScoreRef.current + 1;
    sgScoreRef.current = nextScore;
    setSgScore(nextScore);
    const msg = reactionMs !== null ? `⭕ ${(reactionMs / 1000).toFixed(2)}s` : '⭕ OK!';
    if (roundNum >= 5) finishStopGoSet(nextScore, '🎉');
    else { setSgFeedback(msg); sgTimerRef.current = window.setTimeout(() => { setSgRound(roundNum + 1); queueNextSgSignal(roundNum + 1); }, 900); }
  };

  const handleSgMiss = (roundNum: number, reason: string) => {
    playTone('lose', effectiveMuted);
    if (roundNum >= 5) finishStopGoSet(sgScoreRef.current, reason);
    else { setSgFeedback(reason); sgTimerRef.current = window.setTimeout(() => { setSgRound(roundNum + 1); queueNextSgSignal(roundNum + 1); }, 1100); }
  };

  const [taskInput, setTaskInput] = useState('');
  const [goalTitle, setGoalTitle] = useState<string>(() => localStorage.getItem('ss_goal') || '');
  const [steps, setSteps] = useState<SubTask[]>(() => {
    try { return JSON.parse(localStorage.getItem('ss_steps') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('ss_goal', goalTitle);
    localStorage.setItem('ss_steps', JSON.stringify(steps));
  }, [goalTitle, steps]);

  const startQuest = (title: string) => {
    if (!title.trim()) return;
    playTone('tap', effectiveMuted);
    const list = generateSteps(title);
    setGoalTitle(title.trim());
    setSteps(list.map((text, idx) => ({ id: `${Date.now()}-${idx}`, text, done: false })));
    setTaskInput('');
    speakText(list[0], muted, lang);
  };

  const toggleStep = (id: string) => {
    setSteps((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          if (!s.done) { playTone('step', effectiveMuted); recordActivity(); setStars((st) => st + 1); }
          return { ...s, done: !s.done };
        }
        return s;
      })
    );
  };

  const handleVoiceQuest = () => {
    playTone('tap', effectiveMuted);
    setListeningVoice(true);
    setVoiceHeardText('🎤 ...');
    listenChildVoice(
      (cleaned) => {
        setListeningVoice(false);
        if (cleaned) { setVoiceHeardText(`✨ "${cleaned}"`); startQuest(cleaned); }
        else setVoiceHeardText('!');
      },
      () => { setListeningVoice(false); setVoiceHeardText('!'); },
      lang
    );
  };

  const completedCount = steps.filter((s) => s.done).length;
  const taskPercent = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  const ratio = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const deg = Math.round(ratio * 360);
  const ringColor = ratio > 0.5 ? '#10b981' : ratio > 0.2 ? '#f59e0b' : '#ef4444';
  const minsText = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const secsText = String(remainingSeconds % 60).padStart(2, '0');

  const t = UI_DICT[lang];
  const breathInfo = !breathActive
    ? { label: t.breathGuide[0], scale: 1 }
    : breathTick < 4
    ? { label: `${t.breathGuide[1]} (${4 - breathTick})`, scale: 1.28 }
    : breathTick < 6
    ? { label: `${t.breathGuide[2]} (${6 - breathTick})`, scale: 1.28 }
    : { label: `${t.breathGuide[3]} (${12 - breathTick})`, scale: 0.92 };

  const activeBuddyObj = ALL_BUDDIES.find((b) => b.id === selectedBuddyId) || ALL_BUDDIES[0];
  const currentLevel = gameMode === 'digits' ? digitLevel : panelLevel;
  const getThemeWelcomeMsg = () => {
    if (lang !== 'ja' || favTheme === 'auto') return t.welcome;
    const themeName = activeThemeObj.labels?.[lang] || activeThemeObj.labels?.ja || '';
    return `${activeThemeObj.emoji} ${themeName}モードに へんしん！いっしょに たのしく チャレンジしよう！`;
  };
  const currentBest = gameMode === 'digits' ? digitBest : panelBest;

  return (
    <div className="app-container" style={{ backgroundColor: bgMap[uSettings.bgTint] || undefined }}>
      <header className="app-header">
        <div className="lang-bar">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              className={lang === item.code ? 'lang-btn active-lang' : 'lang-btn'}
              onClick={() => { playTone('tap', effectiveMuted); setLang(item.code); }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="top-bar">
          <div className="star-counter">⭐ {stars}</div>
          <h1 className="app-title">🤗 HugKids</h1>
          <button className="sound-btn" onClick={() => setMuted(!muted)}>{muted ? '🔇' : '🔊'}</button>
        </div>

        <div className="buddy-box">
          <div className="buddy-avatar">
            {selectedHat && <span className="buddy-hat">{selectedHat}</span>}
            <span>{favTheme === 'auto' ? activeBuddyObj.emoji : activeThemeObj.emoji}</span>
          </div>
          <div className="buddy-bubble" onClick={() => speakText(getThemeWelcomeMsg(), effectiveMuted, lang)}>
            <span>{getThemeWelcomeMsg()}</span>
            <span className="speak-hint">🔊</span>
          </div>
        </div>
      </header>

      {/* 0.1秒で押せる特大イライラ爆発＆クールダウン道場ボタン */}
      <div style={{ padding: '8px 12px 0' }}>
        <button
          onClick={() => { playTone('tap', effectiveMuted); setShowDojo((v) => !v); }}
          style={{
            width: '100%', padding: '14px 12px', borderRadius: 18, border: '3px solid #ea580c',
            background: 'linear-gradient(135deg, #ffedd5, #fed7aa)', color: '#9a3412',
            fontWeight: 900, fontSize: 17, cursor: 'pointer', boxShadow: '0 4px 10px rgba(234,88,12,0.2)'
          }}
        >
          💥 {uSettings.noTextMode ? '🪨➔🌬️➔🌈' : (lang === 'ja' ? 'イライラ爆発＆クールダウン道場（今すぐ押す）' : 'Cool-Down & Anger Dojo (Tap Now)')}
        </button>
      </div>

      {showDojo && (
        <div style={{ padding: '10px 12px 0' }}>
          <AngerAndSocialDojo
            initialTab="smash"
            lang={lang}
            muted={effectiveMuted}
            noTextMode={uSettings.noTextMode}
            onAddStars={(n) => setStars((s) => s + n)}
            onClose={() => setShowDojo(false)}
          />
        </div>
      )}

      {/* AI先回り助言バナー */}
      {aiInsight.fatigueLevel !== 'low' && (
        <div style={{ margin: '8px 12px 0', padding: '10px 12px', borderRadius: 14, background: '#fef3c7', border: '2px solid #f59e0b', fontSize: 13, fontWeight: 800, color: '#92400e' }}>
          {aiInsight.parentAdvice}
        </div>
      )}

      {/* 大好き16テーマ選択バー */}
      <div style={{ padding: '8px 12px 0' }}>
                {lang === 'ja' && (
          <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textAlign: 'center', marginTop: 6 }}>
            🎨 すきな テーマを えらぶと、おうえんキャラと セリフが へんしん するよ！
          </div>
        )}
<div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 6 }}>
          {FAVORITE_THEMES.map((th) => (
            <button
              key={th.id}
              onClick={() => {
                setFavTheme(th.id);
                localStorage.setItem('hk_fav_theme', th.id);
                playTone('tap', effectiveMuted);
              }}
              style={{
                flexShrink: 0, padding: '6px 10px', borderRadius: 14,
                border: favTheme === th.id ? `3px solid ${th.accent}` : '1px solid #cbd5e1',
                background: favTheme === th.id ? '#fff' : '#f8fafc',
                fontWeight: 800, fontSize: 12, cursor: 'pointer'
              }}
            >
              <span style={{ fontSize: 18 }}>{th.emoji}</span>{' '}
              {!uSettings.noTextMode && (th.labels[lang] || th.labels.ja)}
            </button>
          ))}
        </div>
        {favTheme === 'photo' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, background: '#ecfdf5', padding: 8, borderRadius: 12 }}>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  const res = String(reader.result || '');
                  setCustomPhoto(res);
                  try { localStorage.setItem('hk_custom_photo', res); } catch {}
                };
                reader.readAsDataURL(file);
              }}
              style={{ fontSize: 12 }}
            />
            {customPhoto && <img src={customPhoto} alt="favorite" style={{ width: 42, height: 42, borderRadius: 10, objectFit: 'cover' }} />}
          </div>
        )}
      </div>

      <nav className="tab-bar">
        <button className={activeTab === 'game' ? 'tab active tab-pink' : 'tab'} onClick={() => { playTone('tap', effectiveMuted); setActiveTab('game'); }}>{t.tabs[0]}</button>
        <button className={activeTab === 'tasks' ? 'tab active tab-mint' : 'tab'} onClick={() => { playTone('tap', effectiveMuted); setActiveTab('tasks'); }}>{t.tabs[1]}</button>
        <button className={activeTab === 'gacha' ? 'tab active tab-sunny' : 'tab'} onClick={() => { playTone('tap', effectiveMuted); setActiveTab('gacha'); }}>{t.tabs[2]}</button>
        <button className={activeTab === 'mama' ? 'tab active tab-indigo' : 'tab'} onClick={() => { playTone('tap', effectiveMuted); setActiveTab('mama'); }}>{t.tabs[3]}</button>
      </nav>

      <main className="game-frame">
        {activeTab === 'game' && (
          <section>
            <BossBattle bossHp={bossHp} maxHp={3} defeatedCount={bossDefeated} />

            <div className="mode-grid">
              <button className={gameMode === 'digits' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('digits')}>{t.modes[0]}</button>
              <button className={gameMode === 'panels' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('panels')}>{t.modes[1]}</button>
              <button className={gameMode === 'stopgo' ? 'mode-btn active-sg' : 'mode-btn'} onClick={() => switchGameMode('stopgo')}>{t.modes[2]}</button>
              <button className={gameMode === 'cards' ? 'mode-btn active-card-mode' : 'mode-btn'} onClick={() => switchGameMode('cards')}>{t.modes[3]}</button>
              <button className={gameMode === 'logic' ? 'mode-btn active-logic-mode full-span' : 'mode-btn '} onClick={() => switchGameMode('logic')}>{t.modes[4]}</button>
              <button className={gameMode === 'medical' ? 'mode-btn active-sg' : 'mode-btn'} onClick={() => switchGameMode('medical')}>{t.modes[5]}</button>
              <button className={gameMode === 'social' ? 'mode-btn active-sg' : 'mode-btn'} onClick={() => switchGameMode('social')}>{lang === 'ja' ? '🛡️ おともだち練習' : '🛡️ Social Quiz'}</button>
              <button className={gameMode === 'butterfly' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('butterfly')}>{lang === 'ja' ? '🐛 ちょうちょ線なぞり' : '🐛 Trace Path'}</button>
              <button className={gameMode === 'auditory' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('auditory')}>{lang === 'ja' ? '👂 みみできく記憶' : '👂 Listen Memory'}</button>
              <button className={gameMode === 'desktidy' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('desktidy')}>{lang === 'ja' ? '✏️ つくえおかたづけ' : '✏️ Desk Tidy'}</button>
              <button className={gameMode === 'visualsearch' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('visualsearch')}>{lang === 'ja' ? '👀 どれがちがうかな' : '👀 Odd One Out'}</button>
              <button className={gameMode === 'innerclock' ? 'mode-btn active-mode' : 'mode-btn'} onClick={() => switchGameMode('innerclock')}>{lang === 'ja' ? '⏱️ こころのとけい' : '⏱️ Inner Clock'}</button>
              <button className={gameMode === 'mirror' ? 'mode-btn active-mode full-span' : 'mode-btn full-span'} onClick={() => switchGameMode('mirror')}>{lang === 'ja' ? '🪞 どっちのて？(たいそう左右)' : '🪞 Left or Right?'}</button>
            </div>

            {autoSwitchNotice && <div className="switch-banner pop-in">{autoSwitchNotice}</div>}

            {gameMode === 'medical' && (
              <MedicalTrainGame lang={lang} muted={effectiveMuted} onSuccess={() => { recordActivity(); damageBoss(); setStars((s) => s + 1); }} />
            )}

            {gameMode === 'social' && (
              <AngerAndSocialDojo
                initialTab="social"
                lang={lang}
                muted={effectiveMuted}
                noTextMode={uSettings.noTextMode}
                onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }}
              />
            )}

            {gameMode === 'logic' && (
              <LogicTidyGame
                lang={lang}
                muted={effectiveMuted}
                onSuccess={() => { recordActivity(); damageBoss(); setStars((s) => s + 1); }}
              />
            )}

            {gameMode === 'butterfly' && (
              <ButterflyTraceGame lang={lang} muted={effectiveMuted} onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }} />
            )}

            {gameMode === 'auditory' && (
              <AuditoryMemoryGame lang={lang} muted={effectiveMuted} onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }} />
            )}

            {gameMode === 'desktidy' && (
              <DeskTidyGame lang={lang} muted={effectiveMuted} onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }} />
            )}

            {gameMode === 'visualsearch' && (
              <VisualSearchGame lang={lang} muted={effectiveMuted} onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }} />
            )}

            {gameMode === 'innerclock' && (
              <InnerClockGame lang={lang} muted={effectiveMuted} onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }} />
            )}

            {gameMode === 'mirror' && (
              <LeftRightMirrorGame lang={lang} muted={effectiveMuted} onAddStars={(n) => { recordActivity(); damageBoss(); setStars((s) => s + n); }} />
            )}

            {(gameMode === 'digits' || gameMode === 'panels') && (
              <>
                <div className="stats-row">
                  <span className="pill pill-lv">🎯 Lv.<strong>{currentLevel}</strong></span>
                  <span className="pill pill-best">👑 <strong>{currentBest}</strong></span>
                  {combo > 0 && <span className="pill combo-pill">🔥 {combo}</span>}
                </div>

                {phase === 'idle' && gameMode === 'digits' && (
                  <div className="digit-picker-bar" style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 10, flexWrap: 'wrap' }}>
                    {[2, 3, 4, 5].map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => { setDigitLevel(lv); setCombo(0); }}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 999,
                          border: digitLevel === lv ? '2px solid #2563eb' : '1px solid #cbd5e1',
                          background: digitLevel === lv ? '#dbeafe' : '#ffffff',
                          color: digitLevel === lv ? '#1e40af' : '#475569',
                          fontWeight: 700,
                          fontSize: 13,
                          cursor: 'pointer',
                        }}
                      >
                        {lv}けた
                      </button>
                    ))}
                  </div>
                )}
                {phase === 'idle' && (
                  <div className="center-box">
                    <div className="kid-guide-badge">👇 {lang === 'ja' ? 'したの ボタンを おして スタート！' : 'Tap START below!'}</div>
                    <button className="bouncy-btn btn-pink pulse-guide" onClick={startMemoryRound}>{t.startBtn}</button>
                  </div>
                )}

                {phase === 'showing' && gameMode === 'digits' && (
                  <div className="center-box">
                    <div className="kid-guide-badge watch">👀 {lang === 'ja' ? 'すうじを おぼえてね！' : 'Remember the numbers!'}</div>
                    <div className="flash-board pop-in">
                      {sequence.map((num, idx) => <span key={idx} className={`flash-ball ${digitLevel >= 3 ? 'c-blue' : NUM_COLORS[(num - 1) % 9]}`}>{num}</span>)}
                    </div>
                  </div>
                )}

                {phase === 'showing' && gameMode === 'panels' && (
                  <div className="center-box">
                    <div className="kid-guide-badge watch">👀 {lang === 'ja' ? 'ゆっくり みてね！ ひかった ばしょを おぼえよう' : 'Watch carefully!'}</div>
                    <div className="panel-grid" style={{ gridTemplateColumns: panelLevel <= 2 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)' }}>
                      {Array.from({ length: panelLevel <= 2 ? 4 : 9 }).map((_, idx) => (
                        <div key={idx} className={litCell === idx ? `panel-cell lit ${NUM_COLORS[idx]}` : 'panel-cell'}>{litCell === idx ? '🌟' : ''}</div>
                      ))}
                    </div>
                  </div>
                )}

                {phase === 'input' && gameMode === 'digits' && (
                  <div className="center-box">
                    <div className="kid-guide-badge tap">👆 {lang === 'ja' ? `おなじ じゅんばんに おしてね！（あと ${sequence.length - userInput.length}こ）` : `Tap in order! (${sequence.length - userInput.length} left)`}</div>
                    <div className="input-preview">
                      {Array.from({ length: sequence.length }).map((_, i) => <span key={i} className={userInput[i] ? 'slot filled pop-in' : 'slot'}>{userInput[i] ?? '？'}</span>)}
                    </div>
                    <div className="numpad">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, idx) => <button key={n} className={`candy-btn ${digitLevel >= 3 ? 'c-blue' : NUM_COLORS[idx]}`} onClick={() => handleMemorySelect(n)}>{n}</button>)}
                    </div>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 10 }}>
                      <button
                        type="button"
                        onClick={replayMemorySequence}
                        style={{ padding: '8px 16px', borderRadius: 999, border: '2px solid #38bdf8', background: '#e0f2fe', color: '#0369a1', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}
                      >
                        🔁 {lang === 'ja' ? 'もう1かい みる' : 'Watch Again'}
                      </button>
                      {userInput.length > 0 && (
                        <button
                          type="button"
                          onClick={handleMemoryBackspace}
                          style={{ padding: '8px 16px', borderRadius: 999, border: '2px solid #94a3b8', background: '#f8fafc', color: '#334155', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
                        >
                          ⌫ {lang === 'ja' ? '1つ けす' : 'Backspace'}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {phase === 'input' && gameMode === 'panels' && (
                  <div className="center-box">
                    <div className="kid-guide-badge tap">👆 {lang === 'ja' ? `ひかった ばしょを おしてね！（あと ${sequence.length - userInput.length}こ）` : `Tap the panels! (${sequence.length - userInput.length} left)`}</div>
                    <div className="panel-grid" style={{ gridTemplateColumns: panelLevel <= 2 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)' }}>
                      {Array.from({ length: panelLevel <= 2 ? 4 : 9 }).map((_, idx) => {
                        const orderIdx = userInput.indexOf(idx);
                        return <button key={idx} className={orderIdx !== -1 ? 'panel-cell tapped' : 'panel-cell interactive'} onClick={() => handleMemorySelect(idx)}>{orderIdx !== -1 ? `⭐${orderIdx + 1}` : ''}</button>;
                      })}
                    </div>
                  </div>
                )}

                {phase === 'result' && lastResult && (
                  <div className="center-box pop-in">
                    <p className={lastResult.ok ? 'result-ok' : 'result-ng'}>{lastResult.msg}</p>
                    <button className="bouncy-btn btn-pink" onClick={startMemoryRound}>{t.nextBtn}</button>
                  </div>
                )}
              </>
            )}

            {gameMode === 'stopgo' && (
              <div className="center-box">
                <div className="stats-row">
                  <span className="pill pill-lv">🎯 <strong>Lv.{sgLevel}</strong></span>
                  <span className="pill pill-best">👑 <strong>Lv.{sgBestLevel}</strong></span>
                  {sgPhase !== 'idle' && <span className="pill combo-pill">🚦 {sgRound}/5 ({sgScore})</span>}
                </div>

                {sgPhase === 'idle' && (
                  <>
                    <div className="sg-rules">
                      <div className="rule-badge go-rule">🔵 GO = Tap!</div>
                      <div className="rule-badge stop-rule">🛑 {lang === 'ja' ? 'あか（STOP）＝ おさないで がまん！' : 'STOP = Hold!'}</div>
                      {sgLevel >= 5 && <div className="rule-badge feint-rule">🔴 {lang === 'ja' ? 'あか（STOP）＝ おさないで がまん！' : 'STOP = Hold!'}</div>}
                    </div>
                    <button className="bouncy-btn btn-pink" onClick={startStopGoGame}>{t.startBtn}</button>
                  </>
                )}

                {(sgPhase === 'waiting' || sgPhase === 'signal') && (
                  <>
                    <p className="sg-feedback">{sgFeedback}</p>
                    <button
                      className={sgPhase === 'waiting' ? 'sg-pad sg-wait' : sgSignal === 'go' ? 'sg-pad sg-go pop-in' : sgSignal === 'stop' ? 'sg-pad sg-feint pop-in' : 'sg-pad sg-stop pop-in'}
                      onClick={handleSgTap}
                    >
                      {sgPhase === 'waiting' ? <span>⏳ ...</span> : sgSignal === 'go' ? <span>🔵 GO!</span> : sgSignal === 'stop' ? <span>🟡 !</span> : <span>🛑 STOP!</span>}
                    </button>
                  </>
                )}

                {sgPhase === 'roundEnd' && (
                  <div className="pop-in">
                    <p className="result-ok">{sgFeedback}</p>
                    <button className="bouncy-btn btn-pink" onClick={startStopGoGame}>{t.nextBtn}</button>
                  </div>
                )}
              </div>
            )}

            {gameMode === 'cards' && (
              <div className="center-box">
                <div className="stats-row">
                  <span className="pill pill-lv">⏱️ <strong>{cardTimeLeft}s</strong></span>
                  <span className="pill pill-best">👑 <strong>{cardBest}</strong></span>
                  {cardPhase === 'playing' && <span className="pill combo-pill">🃏 <strong>{cardScore}</strong></span>}
                </div>

                {cardPhase === 'idle' && (
                  <button className="bouncy-btn btn-purple" onClick={startCardGame}>{t.startBtn}</button>
                )}

                {cardPhase === 'playing' && (
                  <>
                    {ruleBanner ? (
                      <div className="rule-shift-alert pop-in">{ruleBanner}</div>
                    ) : (
                      <div className={cardRule === 'color' ? 'rule-indicator rule-color' : 'rule-indicator rule-shape'}>
                        {cardRule === 'color' ? '🎨 🔴 / 🔵' : '🔷 ★ / ●'}
                      </div>
                    )}
                    <div className={`sort-card ${cardFlash === 'ok' ? 'card-flash-ok' : cardFlash === 'ng' ? 'card-flash-ng' : ''}`}>
                      <span className={currentCard.color === 'red' ? 'card-symbol sym-red' : 'card-symbol sym-blue'}>
                        {currentCard.shape === 'star' ? '★' : '●'}
                      </span>
                    </div>
                    <div className="sort-btn-row">
                      {cardRule === 'color' ? (
                        <>
                          <button className="sort-btn sort-red" onClick={() => handleCardAnswer('left')}>🔴</button>
                          <button className="sort-btn sort-blue" onClick={() => handleCardAnswer('right')}>🔵</button>
                        </>
                      ) : (
                        <>
                          <button className="sort-btn sort-star" onClick={() => handleCardAnswer('left')}>★</button>
                          <button className="sort-btn sort-circle" onClick={() => handleCardAnswer('right')}>●</button>
                        </>
                      )}
                    </div>
                  </>
                )}

                {cardPhase === 'ended' && (
                  <div className="pop-in">
                    <p className="result-ok">🎉 {cardScore}!</p>
                    <button className="bouncy-btn btn-purple" onClick={startCardGame}>{t.nextBtn}</button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {activeTab === 'tasks' && (
          <section>
            <div className="routine-tabs">
              <button className={questSubMode === 'routine' ? 'rt-tab active-rt-morning' : 'rt-tab'} onClick={() => { playTone('tap', effectiveMuted); setQuestSubMode('routine'); }}>
                {t.subRoutine}
              </button>
                            <button className={questSubMode === 'decompose' ? 'rt-tab active-rt-night' : 'rt-tab'} onClick={() => { playTone('tap', effectiveMuted); setQuestSubMode('decompose'); }}>
                {t.subQuest}
              </button>
            </div>

            {questSubMode === 'routine' && (
              <RoutineBoard lang={lang} muted={effectiveMuted} onRewardStars={(c) => { recordActivity(); setStars((s) => s + c); }} />
            )}

            
            {questSubMode === 'decompose' && (
              <>
                {lang === 'ja' && (
                  <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, padding: '8px 10px', marginBottom: 8, fontSize: 12, color: '#166534', fontWeight: 700, lineHeight: 1.5 }}>
                    💡 使い方：下の「おかたづけ・しゅくだい・おきがえ」を押すか、声・文字でやることを入れて「GO」を押すと、お子さま用のやることリストが自動でできます！
                  </div>
                )}
                <button className="voice-mic-btn" onClick={handleVoiceQuest} disabled={listeningVoice}>
                  {listeningVoice ? '🎤 ...' : '🎤 こえで やることを ついかする'}
                </button>
                {voiceHeardText && <p className="voice-status">{voiceHeardText}</p>}

                <div className="quick-quest-row">
                  <button className="quick-quest-btn" onClick={() => startQuest('おかたづけ')}>🧸 おかたづけ</button>
                  <button className="quick-quest-btn" onClick={() => startQuest('しゅくだい')}>✏️ しゅくだい</button>
                  <button className="quick-quest-btn" onClick={() => startQuest('おきがえ')}>👕 おきがえ</button>
                </div>

                <div className="input-row">
                  <input type="text" value={taskInput} onChange={(e) => setTaskInput(e.target.value)} placeholder="例：はみがき を書いて GO を押す" onKeyDown={(e) => e.key === 'Enter' && startQuest(taskInput)} />
                  <button className="bouncy-btn btn-mint small-btn" onClick={() => startQuest(taskInput)}>GO</button>
                </div>

                {goalTitle && (
                  <div className="steps-box">
                    <div className="quest-header">
                      <h3>🚩 {goalTitle}</h3>
                      <span className="quest-count">{completedCount} / {steps.length}</span>
                    </div>
                    <div className="quest-bar-bg">
                      <div className="quest-bar-fill" style={{ width: `${taskPercent}%` }} />
                    </div>
                    {taskPercent === 100 && <div className="clear-banner pop-in">🎊 ⭐ 🎊</div>}
                    <ul className="step-list">
                      {steps.map((step) => (
                        <li key={step.id} className={step.done ? 'step-item done' : 'step-item'} onClick={() => toggleStep(step.id)}>
                          <span className="check-star">{step.done ? '⭐' : '○'}</span>
                          <span>{step.text}</span>
                          <button className="mini-speak-btn" onClick={(e) => { e.stopPropagation(); speakText(step.text, muted, lang); }}>🔊</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {activeTab === 'tasks' && questSubMode === 'timer' && (
          <section style={{ marginTop: 10 }}>
            <div className="mode-switch">
              <button className={timerSubMode === 'visual' ? 'mode-btn active-sunny-sub' : 'mode-btn'} onClick={() => { playTone('tap', effectiveMuted); setTimerSubMode('visual'); }}>{t.timerVisual}</button>
              <button className={timerSubMode === 'breathe' ? 'mode-btn active-calm-sub' : 'mode-btn'} onClick={() => { playTone('tap', effectiveMuted); setTimerSubMode('breathe'); }}>{t.timerBreathe}</button>
            </div>

            {timerSubMode === 'visual' && (
              <div className="center-box">
                <div className="preset-row">
                  {[1, 3, 5, 15].map((m) => (
                    <button key={m} className={totalSeconds === m * 60 ? 'preset-btn active-preset' : 'preset-btn'} onClick={() => { playTone('tap', effectiveMuted); setTimerRunning(false); setTimerFinished(false); setTotalSeconds(m * 60); setRemainingSeconds(m * 60); }}>
                      {m}m
                    </button>
                  ))}
                </div>
                <div className="visual-clock" style={{ background: `conic-gradient(${ringColor} ${deg}deg, #e2e8f0 ${deg}deg)` }}>
                  <div className="visual-clock-inner">
                    <span className="clock-time">{minsText}:{secsText}</span>
                    <span className="clock-label">{timerFinished ? '🎉' : timerRunning ? '⏱️' : '⏳'}</span>
                  </div>
                </div>
                <div className="timer-controls">
                  <button className="bouncy-btn btn-sunny" onClick={() => { playTone('tap', effectiveMuted); if (remainingSeconds === 0) { setRemainingSeconds(totalSeconds); setTimerFinished(false); } setTimerRunning((p) => !p); }}>
                    {timerRunning ? t.pauseBtn : t.startBtn}
                  </button>
                  <button className="bouncy-btn btn-gray small-btn" onClick={() => { playTone('tap', effectiveMuted); setTimerRunning(false); setTimerFinished(false); setRemainingSeconds(totalSeconds); }}>{t.resetBtn}</button>
                </div>
              </div>
            )}

            {timerSubMode === 'breathe' && (
              <div className="center-box">
                <p className="breath-title">{breathInfo.label}</p>
                <div className="bubble-stage">
                  <div className="breath-bubble" style={{ transform: `scale(${breathInfo.scale})` }}>🫧</div>
                </div>
                <button className={breathActive ? 'bouncy-btn btn-gray small-btn' : 'bouncy-btn btn-calm'} onClick={() => { playTone('tap', effectiveMuted); setBreathTick(0); setBreathActive(!breathActive); }}>
                  {breathActive ? t.pauseBtn : t.startBtn}
                </button>

                <div className="worry-box">
                  <div className="mood-grid">
                    {MOOD_EMOJIS.map((em, idx) => (
                      <button key={idx} className="mood-btn" onClick={() => { playTone('whoosh', effectiveMuted); setFlyingBalloon({ emoji: em, label: t.moods[idx] }); setTimeout(() => setFlyingBalloon(null), 1600); }}>
                        <span className="mood-emoji">{em}</span>
                        <span className="mood-text">{t.moods[idx]}</span>
                      </button>
                    ))}
                  </div>
                  {flyingBalloon && <div className="balloon-sky"><div className="flying-balloon">🎈{flyingBalloon.emoji} {flyingBalloon.label} 👋</div></div>}
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab === 'gacha' && (
          <StatsTab
            forcedView="child"
            lang={lang}
            digitBest={digitBest}
            panelBest={panelBest}
            sgBestLevel={sgBestLevel}
            cardBest={cardBest}
            playDates={playDates}
            totalPlays={totalPlays}
            stars={stars}
            unlockedIds={unlockedBuddies}
            selectedBuddyId={selectedBuddyId}
            selectedHat={selectedHat}
            muted={effectiveMuted}
            onSpendStars={(cost) => setStars((s) => Math.max(0, s - cost))}
            onUnlockBuddy={(id) => setUnlockedBuddies((prev) => (prev.includes(id) ? prev : [...prev, id]))}
            onSelectBuddy={(id) => setSelectedBuddyId(id)}
            onSelectHat={(hat) => setSelectedHat(hat)}
            onJumpToGame={(mode) => { switchGameMode(mode); setActiveTab('game'); }}
          />
        )}

        {activeTab === 'mama' && (
          <StatsTab
            forcedView="mama"
            lang={lang}
            digitBest={digitBest}
            panelBest={panelBest}
            sgBestLevel={sgBestLevel}
            cardBest={cardBest}
            playDates={playDates}
            totalPlays={totalPlays}
            stars={stars}
            unlockedIds={unlockedBuddies}
            selectedBuddyId={selectedBuddyId}
            selectedHat={selectedHat}
            muted={effectiveMuted}
            onSpendStars={(cost) => setStars((s) => Math.max(0, s - cost))}
            onUnlockBuddy={(id) => setUnlockedBuddies((prev) => (prev.includes(id) ? prev : [...prev, id]))}
            onSelectBuddy={(id) => setSelectedBuddyId(id)}
            onSelectHat={(hat) => setSelectedHat(hat)}
            onJumpToGame={(mode) => { switchGameMode(mode); setActiveTab('game'); }}
          />
        )}
        <SafetyAndUniversalHub
          lang={lang}
          settings={uSettings}
          onChangeSettings={(next) => {
            setUSettings(next);
            localStorage.setItem('hk_usettings', JSON.stringify(next));
          }}
        />
      </main>
    </div>
  );
}

export default App;

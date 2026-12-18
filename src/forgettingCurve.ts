export interface WordMemory {
  streak: number;      // 連続正解数 (0=苦手, 1=1日後, 2=3日後, 3=7日後, 4=14日後, 5以上=定着マスター)
  nextReview: number;  // 次回復習すべき時刻 (ms)
  wrongCount: number;  // 累計ミス回数
  lastSeen: number;    // 最後に解いた時刻
}

const STORAGE_KEY = 'hugkids_vocab_memory_v1';
const INTERVALS_MS = [
  0,                         // streak 0: 今すぐ/数問後に再復習
  1000 * 60 * 60 * 24 * 1,   // streak 1: 1日後 (エビングハウス忘却曲線 第1段階)
  1000 * 60 * 60 * 24 * 3,   // streak 2: 3日後 (第2段階)
  1000 * 60 * 60 * 24 * 7,   // streak 3: 7日後 (第3段階)
  1000 * 60 * 60 * 24 * 14,  // streak 4: 14日後 (第4段階)
  1000 * 60 * 60 * 24 * 30,  // streak 5: 30日後 (長期記憶定着)
];

export function loadAllMemory(): Record<string, WordMemory> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveAllMemory(data: Record<string, WordMemory>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export function recordWordResult(wordId: string, isCorrect: boolean): WordMemory {
  const all = loadAllMemory();
  const prev = all[wordId] || { streak: 0, nextReview: 0, wrongCount: 0, lastSeen: 0 };
  const now = Date.now();

  let next: WordMemory;
  if (isCorrect) {
    const newStreak = prev.streak + 1;
    const idx = Math.min(newStreak, INTERVALS_MS.length - 1);
    next = {
      streak: newStreak,
      nextReview: now + INTERVALS_MS[idx],
      wrongCount: prev.wrongCount,
      lastSeen: now,
    };
  } else {
    next = {
      streak: 0,
      nextReview: now + 1000 * 45, // 間違えた言葉は45秒後（約3問後）にすぐ再登場
      wrongCount: prev.wrongCount + 1,
      lastSeen: now,
    };
  }

  all[wordId] = next;
  saveAllMemory(all);
  return next;
}

export function pickSmartWordIndex(
  items: { w: { ja: string } }[],
  recentIds: string[]
): { index: number; reason: 'review' | 'weak' | 'new' } {
  const all = loadAllMemory();
  const now = Date.now();

  // 1. 忘却曲線で「今まさに復習すべき期限が来た言葉」を最優先
  const dueIndices: number[] = [];
  const weakIndices: number[] = [];
  const newIndices: number[] = [];

  items.forEach((item, idx) => {
    const id = item.w.ja;
    if (recentIds.includes(id) && items.length > 4) return;
    const mem = all[id];
    if (!mem) {
      newIndices.push(idx);
    } else if (mem.streak === 0 || mem.wrongCount > 0 && mem.streak < 2) {
      weakIndices.push(idx);
    } else if (mem.nextReview <= now) {
      dueIndices.push(idx);
    }
  });

  if (dueIndices.length > 0) {
    return { index: dueIndices[Math.floor(Math.random() * dueIndices.length)], reason: 'review' };
  }
  if (weakIndices.length > 0 && Math.random() < 0.65) {
    return { index: weakIndices[Math.floor(Math.random() * weakIndices.length)], reason: 'weak' };
  }
  if (newIndices.length > 0) {
    return { index: newIndices[Math.floor(Math.random() * newIndices.length)], reason: 'new' };
  }

  // すべて学習済みの場合は、最も長く触れていない言葉を選ぶ
  let oldestIdx = 0;
  let oldestTime = Infinity;
  items.forEach((item, idx) => {
    if (recentIds.includes(item.w.ja) && items.length > 4) return;
    const t = all[item.w.ja]?.lastSeen ?? 0;
    if (t < oldestTime) {
      oldestTime = t;
      oldestIdx = idx;
    }
  });
  return { index: oldestIdx, reason: 'review' };
}

export function getMasteredCount(items: { w: { ja: string } }[]): { mastered: number; learning: number } {
  const all = loadAllMemory();
  let mastered = 0;
  let learning = 0;
  items.forEach((item) => {
    const mem = all[item.w.ja];
    if (mem) {
      if (mem.streak >= 3) mastered++;
      else learning++;
    }
  });
  return { mastered, learning };
}

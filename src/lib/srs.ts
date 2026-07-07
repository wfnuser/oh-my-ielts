/**
 * Spaced Repetition System — optimized for 2-week IELTS sprint
 *
 * Modified Leitner with 5 levels:
 *   Level 0: New / forgotten → review every session
 *   Level 1: Seen once correctly → review next session
 *   Level 2: Review after 1 day
 *   Level 3: Review after 3 days
 *   Level 4: Mastered (won't appear unless manually reset)
 *
 * "会了" → level up
 * "没会" → back to level 0
 * "已掌握" → jump to level 5
 */

import * as store from './store';

export interface CardState {
  wordIndex: number;
  level: number;        // 0-5
  lastReview: number;   // timestamp
  nextReview: number;   // timestamp
  reviewCount: number;
  correctCount: number;
}

export interface SessionStats {
  date: string;          // YYYY-MM-DD
  newWords: number;
  reviewed: number;
  correct: number;
  incorrect: number;
  mastered: number;
  timeSpentMs: number;
}

export interface AppState {
  cards: Record<number, CardState>;  // wordIndex -> CardState
  sessions: SessionStats[];
  currentSession: SessionStats | null;
  lastAction: Action | null;         // for undo
  version: number;
}

export type Action = {
  type: 'know' | 'dont_know' | 'master';
  wordIndex: number;
  prevState: CardState | null;       // null if card was new
};

const INTERVALS_MS: Record<number, number> = {
  0: 0,                          // review immediately
  1: 0,                          // review next session
  2: 1 * 24 * 60 * 60 * 1000,   // 1 day
  3: 3 * 24 * 60 * 60 * 1000,   // 3 days
  4: Infinity,                    // mastered
};

const DEFAULT_NEW_PER_SESSION = 300;

const STORAGE_KEY = 'ielts-flashcard-state';

function storageKey(deckId?: string): string {
  return deckId ? `${STORAGE_KEY}-${deckId}` : STORAGE_KEY;
}

export function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadState(deckId?: string): AppState {
  try {
    const raw = store.get(storageKey(deckId));
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('[srs] Failed to load saved state', err);
  }
  return { cards: {}, sessions: [], currentSession: null, lastAction: null, version: 1 };
}

export function saveState(state: AppState, deckId?: string): void {
  store.set(storageKey(deckId), JSON.stringify(state));
}

export function getOrCreateCard(state: AppState, wordIndex: number): CardState {
  if (state.cards[wordIndex]) return state.cards[wordIndex];
  return {
    wordIndex,
    level: 0,
    lastReview: 0,
    nextReview: 0,
    reviewCount: 0,
    correctCount: 0,
  };
}

export function markKnow(state: AppState, wordIndex: number): AppState {
  const now = Date.now();
  const prev = state.cards[wordIndex] || null;
  const card = getOrCreateCard(state, wordIndex);

  const newLevel = Math.min(card.level + 1, 4);
  const interval = INTERVALS_MS[newLevel] || 0;

  const updated: CardState = {
    ...card,
    level: newLevel,
    lastReview: now,
    nextReview: now + interval,
    reviewCount: card.reviewCount + 1,
    correctCount: card.correctCount + 1,
  };

  const session = ensureSession(state);
  session.reviewed++;
  session.correct++;
  if (!prev) session.newWords++;

  return {
    ...state,
    cards: { ...state.cards, [wordIndex]: updated },
    currentSession: session,
    lastAction: { type: 'know', wordIndex, prevState: prev ? { ...prev } : null },
  };
}

export function markDontKnow(state: AppState, wordIndex: number): AppState {
  const now = Date.now();
  const prev = state.cards[wordIndex] || null;
  const card = getOrCreateCard(state, wordIndex);

  const updated: CardState = {
    ...card,
    level: 0,
    lastReview: now,
    nextReview: now,
    reviewCount: card.reviewCount + 1,
  };

  const session = ensureSession(state);
  session.reviewed++;
  session.incorrect++;
  if (!prev) session.newWords++;

  return {
    ...state,
    cards: { ...state.cards, [wordIndex]: updated },
    currentSession: session,
    lastAction: { type: 'dont_know', wordIndex, prevState: prev ? { ...prev } : null },
  };
}

export function markMaster(state: AppState, wordIndex: number): AppState {
  const now = Date.now();
  const prev = state.cards[wordIndex] || null;
  const card = getOrCreateCard(state, wordIndex);

  const updated: CardState = {
    ...card,
    level: 4,
    lastReview: now,
    nextReview: Infinity,
    reviewCount: card.reviewCount + 1,
    correctCount: card.correctCount + 1,
  };

  const session = ensureSession(state);
  session.mastered++;

  return {
    ...state,
    cards: { ...state.cards, [wordIndex]: updated },
    currentSession: session,
    lastAction: { type: 'master', wordIndex, prevState: prev ? { ...prev } : null },
  };
}

export function undo(state: AppState): AppState {
  if (!state.lastAction) return state;

  const { wordIndex, prevState } = state.lastAction;
  const newCards = { ...state.cards };

  if (prevState) {
    newCards[wordIndex] = prevState;
  } else {
    delete newCards[wordIndex];
  }

  // Roughly revert session stats
  const session = state.currentSession ? { ...state.currentSession } : null;
  if (session) {
    const action = state.lastAction;
    session.reviewed = Math.max(0, session.reviewed - 1);
    if (action.type === 'know') {
      session.correct = Math.max(0, session.correct - 1);
    } else if (action.type === 'dont_know') {
      session.incorrect = Math.max(0, session.incorrect - 1);
    } else if (action.type === 'master') {
      session.mastered = Math.max(0, session.mastered - 1);
    }
    if (!prevState) session.newWords = Math.max(0, session.newWords - 1);
  }

  return {
    ...state,
    cards: newCards,
    currentSession: session,
    lastAction: null,
  };
}

function ensureSession(state: AppState): SessionStats {
  const today = getToday();
  if (state.currentSession && state.currentSession.date === today) {
    return { ...state.currentSession };
  }
  // Archive previous session
  const sessions = state.currentSession
    ? [...state.sessions, state.currentSession]
    : [...state.sessions];
  state.sessions = sessions;
  return {
    date: today,
    newWords: 0,
    reviewed: 0,
    correct: 0,
    incorrect: 0,
    mastered: 0,
    timeSpentMs: 0,
  };
}

// Seeded shuffle so the same user gets a consistent random order across sessions
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const result = [...arr];
  let s = seed;
  for (let i = result.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = ((s >>> 0) % (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Build a shuffled order of all word indices (deterministic per user via persisted seed)
let _shuffledIndices: number[] | null = null;
function getShuffledIndices(totalWords: number): number[] {
  if (_shuffledIndices && _shuffledIndices.length === totalWords) return _shuffledIndices;
  const SEED_KEY = 'ielts-flashcard-seed';
  let seed = Number(store.get(SEED_KEY));
  if (!seed) {
    seed = Math.floor(Math.random() * 2147483647);
    store.set(SEED_KEY, String(seed));
  }
  const indices = Array.from({ length: totalWords }, (_, i) => i);
  _shuffledIndices = seededShuffle(indices, seed);
  return _shuffledIndices;
}

/**
 * Get the queue of cards to review this session.
 * Priority: due reviews first (shuffled within priority), then new words (shuffled order).
 */
export function getStudyQueue(state: AppState, totalWords: number, newPerSession?: number): number[] {
  const limit = newPerSession ?? Math.max(DEFAULT_NEW_PER_SESSION, totalWords);
  const now = Date.now();
  const queue: number[] = [];
  const dueReviews: number[] = [];

  const todayStr = getToday();
  for (const [idxStr, card] of Object.entries(state.cards)) {
    const idx = Number(idxStr);
    if (idx >= totalWords) continue;
    if (card.level >= 4) continue;
    // A card already answered correctly today (level >= 1) should not repeat the
    // same day — only re-show it on a later day. Cards still at level 0 (marked
    // "没会") keep re-appearing so you can drill them.
    if (card.level >= 1 && card.lastReview &&
        new Date(card.lastReview).toISOString().slice(0, 10) === todayStr) {
      continue;
    }
    if (card.nextReview <= now) {
      dueReviews.push(idx);
    }
  }

  for (let i = dueReviews.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dueReviews[i], dueReviews[j]] = [dueReviews[j], dueReviews[i]];
  }
  queue.push(...dueReviews);

  const today = getToday();
  const sessionNewWords = state.currentSession?.date === today
    ? state.currentSession.newWords
    : 0;
  const newWordsLeft = Math.max(0, limit - sessionNewWords);
  const shuffled = getShuffledIndices(totalWords);

  let added = 0;
  for (const i of shuffled) {
    if (added >= newWordsLeft) break;
    if (!state.cards[i]) {
      queue.push(i);
      added++;
    }
  }

  return queue;
}

export function getStats(state: AppState, totalWords: number) {
  let mastered = 0;
  let learning = 0;
  let unseen = 0;
  const levelCounts = [0, 0, 0, 0, 0]; // levels 0-4

  for (let i = 0; i < totalWords; i++) {
    const card = state.cards[i];
    if (!card) {
      unseen++;
    } else if (card.level >= 4) {
      mastered++;
      levelCounts[4]++;
    } else {
      learning++;
      levelCounts[card.level]++;
    }
  }

  return { mastered, learning, unseen, total: totalWords, levelCounts };
}

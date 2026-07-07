import { useState, useEffect, useCallback, useRef } from 'react';
import { words } from './data/words';
import type { Word } from './data/words';
import { listeningWords } from './data/listening';
import { writingDecks } from './data/writing';
import { speakingDecks } from './data/speaking';
import { task1Decks } from './data/task1';
import type { WritingCard } from './data/writing';
import {
  loadState,
  saveState,
  markKnow,
  markDontKnow,
  markMaster,
  undo,
  getStudyQueue,
  getStats,
} from './lib/srs';
import type { AppState } from './lib/srs';
import * as store from './lib/store';
import './App.css';

let _audio: HTMLAudioElement | null = null;
let _speakToken = 0;

const youdaoUrl = (t: string) =>
  `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(t)}&type=2`;
const googleUrl = (t: string) =>
  `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(t)}`;

const cleanText = (text: string) =>
  text.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();

// Split into pieces no longer than `max` chars at word boundaries.
function splitWords(text: string, max: number): string[] {
  const out: string[] = [];
  let cur = '';
  for (const w of text.split(/\s+/)) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else { out.push(cur); cur = w; }
  }
  if (cur) out.push(cur);
  return out;
}

// Play a list of audio URLs back-to-back; cancelled if a newer request starts.
function playUrls(urls: string[], token: number, onFirstError?: () => void) {
  let i = 0;
  const next = () => {
    if (token !== _speakToken || i >= urls.length) return;
    const first = i === 0;
    const a = new Audio(urls[i++]);
    _audio = a;
    a.onended = next;
    const fail = () => { if (first && onFirstError) onFirstError(); else next(); };
    a.onerror = fail;
    a.play().catch(fail);
  };
  next();
}

// Google TTS reads a whole sentence in one file (needs the page's no-referrer
// meta, else it 404s). Youdao only handles ~14-char chunks, so it's the fallback.
function speakSentence(text: string) {
  const clean = cleanText(text);
  if (!clean) return;
  const token = ++_speakToken;
  if (_audio) { _audio.pause(); _audio = null; }
  const googleParts = splitWords(clean, 180).map(googleUrl);
  playUrls(googleParts, token, () => {
    // Google failed on the first piece — fall back to chunked Youdao.
    if (token === _speakToken) playUrls(splitWords(clean, 14).map(youdaoUrl), token);
  });
}

// Single words: Youdao gives dictionary-quality pronunciation; Google as backup.
function speakWord(text: string) {
  const clean = cleanText(text);
  if (!clean) return;
  const token = ++_speakToken;
  if (_audio) { _audio.pause(); _audio = null; }
  playUrls([youdaoUrl(clean)], token, () => {
    if (token === _speakToken) playUrls([googleUrl(clean)], token);
  });
}

function stripMarkers(text: string): string {
  return text.replace(/\[\[|\]\]|\{\{|\}\}/g, '');
}

function firstLetterHint(text: string): string {
  return stripMarkers(text).split(/\s+/).map(word => {
    if (/^[a-zA-Z]/.test(word)) {
      const trail = word.match(/[^a-zA-Z]+$/)?.[0] || '';
      return word[0] + '____' + trail;
    }
    return word;
  }).join(' ');
}

function renderHighlighted(text: string) {
  const parts = text.split(/(\[\[|\]\]|\{\{|\}\})/);
  const result: React.ReactNode[] = [];
  let clauseDepth = 0;
  let grammarDepth = 0;
  let key = 0;
  for (const part of parts) {
    if (part === '[[') { clauseDepth++; continue; }
    if (part === ']]') { clauseDepth--; continue; }
    if (part === '{{') { grammarDepth++; continue; }
    if (part === '}}') { grammarDepth--; continue; }
    if (part) {
      const cls = grammarDepth > 0 ? 'grammar-hl' : clauseDepth > 0 ? 'clause-hl' : '';
      result.push(
        cls ? <mark key={key++} className={cls}>{part}</mark> : <span key={key++}>{part}</span>
      );
    }
  }
  return result;
}

/* Deck definitions */
type DeckMode = 'vocab' | 'writing';
interface DeckDef {
  id: string;
  name: string;
  icon: string;
  mode: DeckMode;
  count: number;
}

// Merge 小作文 vocab (Task 1 图表表达) + 小作文 templates into one deck, deduped by en.
// Reuse the vocab deck's id so its review progress is preserved (its cards stay first).
const _t1vocab = writingDecks.find(d => d.id === 'task1-expressions');
const _t1seen = new Set((_t1vocab?.cards || []).map(c => c.en.trim().toLowerCase()));
const xiaozuowenDeck = {
  id: 'task1-expressions',
  name: '小作文',
  icon: '📈',
  cards: [
    ...(_t1vocab?.cards || []),
    ...task1Decks[0].cards.filter(c => !_t1seen.has(c.en.trim().toLowerCase())),
  ],
};
const allCardDecks = [
  ...writingDecks.map(d => (d.id === 'task1-expressions' ? xiaozuowenDeck : d)),
  ...speakingDecks,
];

// vocab-mode decks each have their own Word[] array (separate review state per deck).
const vocabDecks: Record<string, Word[]> = {
  vocab: words,
  'listening-350': listeningWords,
};
function getVocabWords(deckId: string): Word[] {
  return vocabDecks[deckId] || words;
}

const DECK_LIST: DeckDef[] = [
  { id: 'vocab', name: 'IELTS 词汇', icon: '📖', mode: 'vocab', count: words.length },
  { id: 'listening-350', name: '听力常见词', icon: '🎧', mode: 'vocab', count: listeningWords.length },
  ...allCardDecks.map(d => ({ id: d.id, name: d.name, icon: d.icon, mode: 'writing' as DeckMode, count: d.cards.length })),
];

function getWritingCards(deckId: string): WritingCard[] {
  return allCardDecks.find(d => d.id === deckId)?.cards || [];
}

function queueKey(deckId: string) { return `ielts-queue-${deckId}`; }
function queuePosKey(deckId: string) { return `ielts-queue-pos-${deckId}`; }
function queueTotalKey(deckId: string) { return `ielts-queue-total-${deckId}`; }

// Return the saved queue only if it was built for the current deck size; otherwise
// [] so the caller rebuilds. Handles decks that grew/shrank (e.g. listening names
// added, writing decks trimmed) — the stale queue would otherwise hide new cards.
function loadValidQueue(deckId: string, total: number): number[] {
  try {
    if (Number(store.get(queueTotalKey(deckId))) !== total) return [];
    const saved = store.get(queueKey(deckId));
    if (!saved) return [];
    const q = JSON.parse(saved);
    if (Array.isArray(q) && q.every((i: number) => typeof i === 'number' && i < total)) return q;
  } catch (err) {
    console.warn('[queue] Failed to load saved queue', err);
  }
  return [];
}

function loadInitialQueueState(deckId: string, total: number, state: AppState): { queue: number[]; pos: number } {
  const savedQueue = loadValidQueue(deckId, total);
  const queue = savedQueue.length > 0 ? savedQueue : getStudyQueue(state, total);
  let pos = 0;
  try {
    pos = Number(store.get(queuePosKey(deckId))) || 0;
  } catch (err) {
    console.warn('[queue] Failed to load saved queue position', err);
  }
  return { queue, pos: pos < queue.length ? pos : 0 };
}

/* Icons */
const SoundIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" />
    <path d="M15.5 9.2a4 4 0 0 1 0 5.6M17.8 7a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
    <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const AgainIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
    <path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V8h-3.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type View = 'study' | 'stats';

export default function App() {
  const [deckId, setDeckId] = useState(() => store.get('ielts-deck') || 'vocab');
  const deckDef = DECK_LIST.find(d => d.id === deckId) || DECK_LIST[0];
  const isWriting = deckDef.mode === 'writing';
  const writingCards = isWriting ? getWritingCards(deckId) : [];
  const totalItems = isWriting ? writingCards.length : getVocabWords(deckId).length;

  const [state, setState] = useState<AppState>(() => loadState(deckId));
  const [initialQueueState] = useState(() => loadInitialQueueState(deckId, totalItems, state));
  const [queue, setQueue] = useState<number[]>(initialQueueState.queue);
  const [queuePos, setQueuePos] = useState(initialQueueState.pos);
  const [flipped, setFlipped] = useState(false);
  const [view, setView] = useState<View>('study');
  const [leaving, setLeaving] = useState<string | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const busy = useRef(false);

  useEffect(() => { saveState(state, deckId); }, [state, deckId]);
  useEffect(() => {
    store.set(queueKey(deckId), JSON.stringify(queue));
    store.set(queueTotalKey(deckId), String(totalItems));
  }, [queue, deckId, totalItems]);
  useEffect(() => { store.set(queuePosKey(deckId), String(queuePos)); }, [queuePos, deckId]);
  useEffect(() => { store.set('ielts-deck', deckId); }, [deckId]);

  const switchDeck = useCallback((newDeckId: string) => {
    if (newDeckId === deckId) return;
    busy.current = false;
    setLeaving(null);
    setFlipped(false);
    setDeckId(newDeckId);

    const newDef = DECK_LIST.find(d => d.id === newDeckId) || DECK_LIST[0];
    const newIsWriting = newDef.mode === 'writing';
    const newTotal = newIsWriting ? getWritingCards(newDeckId).length : getVocabWords(newDeckId).length;
    const newState = loadState(newDeckId);
    setState(newState);

    let q = loadValidQueue(newDeckId, newTotal);
    let pos = 0;
    try {
      pos = Number(store.get(queuePosKey(newDeckId))) || 0;
    } catch (err) {
      console.warn('[queue] Failed to load saved queue position', err);
    }

    if (q.length === 0 || pos >= q.length) {
      q = getStudyQueue(newState, newTotal);
      pos = 0;
    }
    setQueue(q);
    setQueuePos(pos);
    setAnimKey(k => k + 1);
  }, [deckId]);

  const currentWordIndex = queue[queuePos];
  const currentVocab = !isWriting && currentWordIndex != null ? getVocabWords(deckId)[currentWordIndex] : null;
  const currentWriting = isWriting && currentWordIndex != null ? writingCards[currentWordIndex] : null;
  const hasCurrentItem = currentVocab != null || currentWriting != null;
  const stats = getStats(state, totalItems);
  const isFinished = !hasCurrentItem;

  const advanceAndMaybeRefill = useCallback(() => {
    setQueuePos(p => {
      const nextPos = p + 1;
      if (nextPos >= queue.length) {
        const q = getStudyQueue(state, totalItems);
        if (q.length > 0) {
          setQueue(prev => [...prev, ...q]);
        }
      }
      return nextPos;
    });
    setFlipped(false);
    setAnimKey(k => k + 1);
  }, [queue.length, state, totalItems]);

  const handleRate = useCallback((verdict: 'know' | 'dont_know') => {
    if (busy.current || !flipped || currentWordIndex == null) return;
    busy.current = true;
    setLeaving(verdict === 'know' ? 'known' : 'again');
    setState(s => verdict === 'know' ? markKnow(s, currentWordIndex) : markDontKnow(s, currentWordIndex));

    setTimeout(() => {
      advanceAndMaybeRefill();
      setLeaving(null);
      busy.current = false;
    }, 320);
  }, [flipped, currentWordIndex, advanceAndMaybeRefill]);

  const handleMaster = useCallback(() => {
    if (busy.current || !flipped || currentWordIndex == null) return;
    busy.current = true;
    setLeaving('known');
    setState(s => markMaster(s, currentWordIndex));
    setTimeout(() => {
      advanceAndMaybeRefill();
      setLeaving(null);
      busy.current = false;
    }, 320);
  }, [flipped, currentWordIndex, advanceAndMaybeRefill]);

  const handleUndo = useCallback(() => {
    setState(s => {
      if (!s.lastAction) return s;
      const undoneWordIndex = s.lastAction.wordIndex;
      const newState = undo(s);
      setQueue(q => {
        const newQueue = [...q];
        newQueue.splice(queuePos, 0, undoneWordIndex);
        return newQueue;
      });
      setFlipped(false);
      setAnimKey(k => k + 1);
      return newState;
    });
  }, [queuePos]);

  const speakCurrent = useCallback(() => {
    if (currentVocab) speakWord(currentVocab.w);
    else if (currentWriting) speakSentence(stripMarkers(currentWriting.en));
  }, [currentVocab, currentWriting]);

  const handleFlip = useCallback(() => {
    if (busy.current) return;
    setFlipped(f => {
      if (!f) setTimeout(() => speakCurrent(), 50);
      return !f;
    });
  }, [speakCurrent]);

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case ' ':
        case 'Enter':
          e.preventDefault();
          handleFlip();
          break;
        case 'ArrowRight':
        case 'j':
          e.preventDefault();
          handleRate('know');
          break;
        case 'ArrowLeft':
        case 'f':
          e.preventDefault();
          handleRate('dont_know');
          break;
        case 'm':
          e.preventDefault();
          handleMaster();
          break;
        case 'z':
          if (e.metaKey || e.ctrlKey) { e.preventDefault(); handleUndo(); }
          break;
        case 'u':
          e.preventDefault();
          handleUndo();
          break;
        case 's':
          e.preventDefault();
          speakCurrent();
          break;
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleFlip, handleRate, handleMaster, handleUndo, speakCurrent]);

  const masteredPct = stats.total > 0 ? (stats.mastered / stats.total) * 100 : 0;
  const learningPct = stats.total > 0 ? (stats.learning / stats.total) * 100 : 0;
  const card = state.cards[currentWordIndex];
  const cardLevel = card?.level ?? 0;
  const cardReviews = card?.reviewCount ?? 0;

  const posTag = currentVocab?.m.match(/^([a-z]+\.)/)?.[1] || '';

  return (
    <div className="stage">
      <header className="topbar">
        <div className="brand">
          <span className="logo-icon">闪</span>
          <span className="brand-name">IELTS Sprint</span>
        </div>
        <div className="center-meta">
          {view === 'study' && state.currentSession && (
            <div className="counter">
              <span className="cur">{state.currentSession.reviewed}</span>
              <span> 已学</span>
            </div>
          )}
          <div className="tally">
            <span className="t-item green"><i className="dot" />{stats.mastered}</span>
            <span className="t-item coral"><i className="dot" />{stats.learning}</span>
          </div>
        </div>
        <div className="topbar-right">
          <button className={`tab-btn ${view === 'study' ? 'active' : ''}`} onClick={() => setView('study')}>学习</button>
          <button className={`tab-btn ${view === 'stats' ? 'active' : ''}`} onClick={() => setView('stats')}>统计</button>
        </div>
      </header>

      {/* Deck selector */}
      <div className="deck-selector">
        {DECK_LIST.map(d => (
          <button
            key={d.id}
            className={`deck-btn ${d.id === deckId ? 'active' : ''}`}
            onClick={() => switchDeck(d.id)}
          >
            <span className="deck-icon">{d.icon}</span>
            <span className="deck-name">{d.name}</span>
            <span className="deck-count">{d.count}</span>
          </button>
        ))}
      </div>

      <div className="progress-bar">
        <div className="bar-mastered" style={{ width: `${masteredPct}%` }} />
        <div className="bar-learning" style={{ width: `${learningPct}%` }} />
      </div>
      <div className="progress-text">
        <span>{stats.mastered} 已掌握</span>
        <span>{stats.learning} 学习中</span>
        <span>{stats.unseen} 未学</span>
      </div>

      {view === 'stats' ? (
        <main className="main"><StatsView state={state} stats={stats} deckName={deckDef.name} /></main>
      ) : isFinished ? (
        <main className="main">
          <div className="finished">
            <div className="finished-icon">&#10003;</div>
            <h2>今日学习完成!</h2>
            <p>所有待复习的卡片已完成，稍后再来。</p>
            <p className="finished-stats">
              {state.currentSession &&
                `今日: 复习 ${state.currentSession.reviewed} 词, 正确 ${state.currentSession.correct} 词`}
            </p>
            {(stats.unseen > 0 || stats.learning > 0) && (
              <button className="continue-btn" onClick={() => {
                const q = getStudyQueue(state, totalItems);
                if (q.length > 0) {
                  setQueue(q);
                  setQueuePos(0);
                  setFlipped(false);
                  setAnimKey(k => k + 1);
                }
              }}>继续学习</button>
            )}
          </div>
        </main>
      ) : hasCurrentItem ? (
        <>
          <main className="main">
            <div className="study-area">
              <div className={`card-area${leaving ? ` leave-${leaving}` : ''}`}>
                <div className="card-wrap" key={animKey}>
                  <div className={`card-flip${flipped ? ' is-flipped' : ''}`} onClick={handleFlip}>
                    {/* ======= Vocab card ======= */}
                    {currentVocab && (
                      <>
                        <div className="face front">
                          <div className="face-top">
                            {posTag ? <span className="pos-tag">{posTag}</span> : <span />}
                            <button className="sound-btn" title="朗读 (S)" onClick={e => { e.stopPropagation(); speakWord(currentVocab.w); }}>
                              <SoundIcon />
                            </button>
                          </div>
                          <div className="front-center">
                            <div className="word-main">{currentVocab.w}</div>
                            {currentVocab.p && <div className="word-phonetic">/{currentVocab.p}/</div>}
                          </div>
                          <div className="face-foot">
                            <span className="hint-flip">点击翻转 · 空格</span>
                          </div>
                        </div>
                        <div className="face back">
                          <div className="face-top">
                            <div className="back-word">
                              <span className="bw">{currentVocab.w}</span>
                              {currentVocab.p && <span className="bp">/{currentVocab.p}/</span>}
                            </div>
                            <button className="sound-btn" title="朗读 (S)" onClick={e => { e.stopPropagation(); speakWord(currentVocab.w); }}>
                              <SoundIcon />
                            </button>
                          </div>
                          <div className="back-body">
                            <div className="block">
                              <div className="label">释义</div>
                              <p className="meaning-text">{currentVocab.m}</p>
                            </div>
                            {currentVocab.e && (
                              <div className="block">
                                <div className="label">例句</div>
                                <p className="example-text">{currentVocab.e}</p>
                                {currentVocab.ec && <p className="example-cn-text">{currentVocab.ec}</p>}
                              </div>
                            )}
                            {currentVocab.mem && (
                              <div className="block">
                                <div className="label">记忆</div>
                                <p className="memory-text">{currentVocab.mem}</p>
                              </div>
                            )}
                            <div className="card-meta-text">Lv.{cardLevel} · reviewed {cardReviews}x</div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* ======= Writing card ======= */}
                    {currentWriting && (
                      <>
                        <div className="face front writing-front">
                          <div className="face-top">
                            <span className="topic-tag">{currentWriting.topic}</span>
                            <span />
                          </div>
                          <div className="front-center">
                            <div className="writing-cn">{currentWriting.cn}</div>
                            <div className="writing-hint">{firstLetterHint(currentWriting.en)}</div>
                          </div>
                          <div className="face-foot">
                            <span className="hint-flip">点击翻转 · 空格</span>
                          </div>
                        </div>
                        <div className="face back writing-back">
                          <div className="face-top">
                            <span className="topic-tag">{currentWriting.topic}</span>
                            <button className="sound-btn" title="朗读 (S)" onClick={e => { e.stopPropagation(); speakSentence(stripMarkers(currentWriting.en)); }}>
                              <SoundIcon />
                            </button>
                          </div>
                          <div className="back-body">
                            <div className="block">
                              <div className="label">中文</div>
                              <p className="writing-cn-back">{currentWriting.cn}</p>
                            </div>
                            <div className="block">
                              <div className="label">英文搭配</div>
                              <p className="writing-en">{renderHighlighted(currentWriting.en)}</p>
                            </div>
                            {currentWriting.example && (
                              <div className="block">
                                <div className="label">{currentWriting.example.startsWith('⚠') ? '易错提醒' : '例句'}</div>
                                <p className={currentWriting.example.startsWith('⚠') ? 'warning-text' : 'example-text'}>{currentWriting.example}</p>
                              </div>
                            )}
                            <div className="card-meta-text">Lv.{cardLevel} · reviewed {cardReviews}x</div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </main>

          <footer className="actions">
            <button className="rate-btn again" onClick={() => flipped ? handleRate('dont_know') : undefined} style={{ opacity: flipped ? 1 : 0.35, pointerEvents: flipped ? 'auto' : 'none' }}>
              <AgainIcon />
              <span>没会</span>
              <kbd>F</kbd>
            </button>
            <button className="rate-btn known" onClick={() => flipped ? handleRate('know') : undefined} style={{ opacity: flipped ? 1 : 0.35, pointerEvents: flipped ? 'auto' : 'none' }}>
              <CheckIcon />
              <span>会了</span>
              <kbd>J</kbd>
            </button>
          </footer>

          <div className="secondary-actions">
            {flipped && <button className="btn-text" onClick={handleMaster}>已掌握 <kbd>M</kbd></button>}
            {!flipped && state.lastAction && <button className="btn-text" onClick={handleUndo}>撤销 <kbd>U</kbd></button>}
            <button className="btn-text" onClick={speakCurrent}>朗读 <kbd>S</kbd></button>
          </div>
        </>
      ) : null}

    </div>
  );
}

function StatsView({ state, stats, deckName }: { state: AppState; stats: ReturnType<typeof getStats>; deckName: string }) {
  const allSessions = [...state.sessions, ...(state.currentSession ? [state.currentSession] : [])];
  return (
    <div className="stats-view">
      <h3 style={{ textAlign: 'center', marginBottom: 12, color: 'var(--ink-soft)' }}>{deckName}</h3>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.mastered}</div>
          <div className="stat-label">Mastered</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.learning}</div>
          <div className="stat-label">Learning</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.unseen}</div>
          <div className="stat-label">Unseen</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0}%
          </div>
          <div className="stat-label">Progress</div>
        </div>
      </div>
      <div className="level-breakdown">
        <h3>Level Breakdown</h3>
        {stats.levelCounts.map((count, i) => (
          <div key={i} className="level-row">
            <span className="level-name">{i === 4 ? 'Mastered' : `Level ${i}`}</span>
            <div className="level-bar-bg">
              <div className="level-bar-fill" style={{ width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%` }} />
            </div>
            <span className="level-count">{count}</span>
          </div>
        ))}
      </div>
      {allSessions.length > 0 && (
        <div className="session-history">
          <h3>Session History</h3>
          <div className="session-list">
            {[...allSessions].reverse().map((s, i) => (
              <div key={i} className="session-row">
                <span className="session-date">{s.date}</span>
                <span>{s.reviewed} reviewed</span>
                <span className="session-correct">
                  {s.reviewed > 0 ? Math.round((s.correct / s.reviewed) * 100) : 0}% correct
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="reset-section">
        <button className="btn-text btn-danger" onClick={() => {
          if (window.confirm('Reset all progress? This cannot be undone.')) {
            store.clear();
            window.location.reload();
          }
        }}>
          Reset All Progress
        </button>
      </div>
    </div>
  );
}

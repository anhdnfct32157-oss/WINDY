import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WASTE_ITEMS, WasteItem } from '../data/handbookData';
import {
  BIN_COLORS,
  MascotMood,
  MascotSpeech,
  PixelArrow,
  PixelBinSprite,
  PixelIcon,
  WasteCategory,
} from './PixelArt';
import { playClick, playCorrect, playHint, playWin, playWrong } from '../utils/sound';

type GamePhase = 'MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type Difficulty = 'easy' | 'normal' | 'challenge';

interface GamePageProps {
  highScore: number;
  onUpdateHighScore: (score: number) => void;
  onGoToHandbook: () => void;
}

interface MistakeRecord {
  item: WasteItem;
  chosen?: WasteCategory;
  timedOut?: boolean;
}

const MODE_CONFIG: Record<
  Difficulty,
  { label: string; seconds: number; freeHints: number; bg: string; desc: string }
> = {
  easy: {
    label: 'Dễ',
    seconds: 20,
    freeHints: 5,
    bg: '#CFEFB5',
    desc: '20 giây/món · 5 gợi ý miễn phí · Thư giãn luyện tập',
  },
  normal: {
    label: 'Thường',
    seconds: 12,
    freeHints: 3,
    bg: '#BFE0FF',
    desc: '12 giây/món · 3 gợi ý miễn phí · Chuẩn học sinh 11K',
  },
  challenge: {
    label: 'Thử thách',
    seconds: 7,
    freeHints: 3,
    bg: '#FFC9D3',
    desc: '7 giây/món · Ưu tiên các món dễ nhầm · Điểm thưởng cao',
  },
};

const BIN_ORDER: WasteCategory[] = ['organic', 'recyclable', 'residual', 'hazardous'];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRoundDeck(mode: Difficulty): WasteItem[] {
  if (mode === 'challenge') {
    const tricky = shuffleArray(WASTE_ITEMS.filter((i) => i.isTricky));
    const others = shuffleArray(WASTE_ITEMS.filter((i) => !i.isTricky));
    return shuffleArray([...tricky.slice(0, 7), ...others.slice(0, 3)]);
  }
  return shuffleArray(WASTE_ITEMS).slice(0, 10);
}

export const GamePage: React.FC<GamePageProps> = ({
  highScore,
  onUpdateHighScore,
  onGoToHandbook,
}) => {
  const [phase, setPhase] = useState<GamePhase>('MENU');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [deck, setDeck] = useState<WasteItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);

  const [timeLeft, setTimeLeft] = useState(12);
  const [retryUsed, setRetryUsed] = useState(false);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2 | 3>(0);
  const [hintsUsedCount, setHintsUsedCount] = useState(0);
  const [dimmedBins, setDimmedBins] = useState<WasteCategory[]>([]);

  const [turnFeedback, setTurnFeedback] = useState<{
    type: 'correct' | 'retry' | 'fail';
    message: string;
    funFact?: string;
    correctBin?: WasteCategory;
  } | null>(null);
  const [shakeCard, setShakeCard] = useState(false);
  const [showStars, setShowStars] = useState(false);

  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredBin, setHoveredBin] = useState<WasteCategory | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const binRefs = useRef<Record<WasteCategory, HTMLButtonElement | null>>({
    organic: null,
    recyclable: null,
    residual: null,
    hazardous: null,
  });

  const currentItem = deck[currentIndex] || null;
  const modeCfg = MODE_CONFIG[difficulty];

  const finishGame = useCallback(
    (finalScore: number) => {
      onUpdateHighScore(finalScore);
      setPhase('ROUND_SUMMARY');
      playWin();
    },
    [onUpdateHighScore]
  );

  const startNewGame = useCallback((chosenMode: Difficulty) => {
    playClick();
    const newDeck = pickRoundDeck(chosenMode);
    setDifficulty(chosenMode);
    setDeck(newDeck);
    setCurrentIndex(0);
    setScore(0);
    setLives(3);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setMistakes([]);
    setTimeLeft(MODE_CONFIG[chosenMode].seconds);
    setRetryUsed(false);
    setHintLevel(0);
    setHintsUsedCount(0);
    setDimmedBins([]);
    setTurnFeedback(null);
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    setHoveredBin(null);
    setPhase('PLAYING');
  }, []);

  const advanceToNextItem = useCallback(
    (nextLives: number, latestScore: number) => {
      if (nextLives <= 0 || currentIndex + 1 >= deck.length) {
        finishGame(latestScore);
        return;
      }
      setCurrentIndex((prev) => prev + 1);
      setTimeLeft(modeCfg.seconds);
      setRetryUsed(false);
      setHintLevel(0);
      setDimmedBins([]);
      setTurnFeedback(null);
      setShowStars(false);
      setDragOffset({ x: 0, y: 0 });
      setHoveredBin(null);
    },
    [currentIndex, deck.length, finishGame, modeCfg.seconds]
  );

  const handleBinChoice = useCallback(
    (chosenBin: WasteCategory | 'TIMEOUT') => {
      if (phase !== 'PLAYING' || !currentItem) return;
      if (turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail') return;

      const isTimeout = chosenBin === 'TIMEOUT';
      const isCorrect = !isTimeout && chosenBin === currentItem.category;

      if (isCorrect) {
        playCorrect();
        const nextCombo = combo + 1;
        const comboBonus = nextCombo >= 5 ? 10 : nextCombo >= 3 ? 5 : 0;
        const speedBonus = timeLeft >= Math.ceil(modeCfg.seconds * 0.6) ? 3 : 0;
        const modeMultiplier = difficulty === 'challenge' ? 5 : 0;
        const earned = 10 + comboBonus + speedBonus + modeMultiplier;
        const nextScore = score + earned;

        setScore(nextScore);
        setCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        setCorrectCount((c) => c + 1);
        setShowStars(true);
        setTurnFeedback({
          type: 'correct',
          message: `Chính xác! +${earned} điểm${comboBonus > 0 ? ` (Combo x${nextCombo}!)` : ''}`,
          funFact: currentItem.funFact,
          correctBin: currentItem.category,
        });
      } else {
        playWrong();
        setShakeCard(true);
        setTimeout(() => setShakeCard(false), 320);

        const nextLives = Math.max(0, lives - 1);
        setLives(nextLives);
        setCombo(0);

        if (!retryUsed && nextLives > 0) {
          setRetryUsed(true);
          setTimeLeft(modeCfg.seconds);
          const chosenLabel = !isTimeout ? BIN_COLORS[chosenBin].label : 'hết giờ';
          setTurnFeedback({
            type: 'retry',
            message: isTimeout
              ? 'Hết giờ mất rồi! Bé Thùng Xanh tặng bạn thêm 1 lượt thử lại nhé!'
              : `Gần đúng rồi, thử lại nhé! Món này chưa hợp với ${chosenLabel}. Gợi ý nhỏ: ${currentItem.hint}`,
          });
        } else {
          setMistakes((prev) => [
            ...prev,
            {
              item: currentItem,
              chosen: isTimeout ? undefined : chosenBin,
              timedOut: isTimeout,
            },
          ]);
          setTurnFeedback({
            type: 'fail',
            message: `Đáp án đúng là: ${BIN_COLORS[currentItem.category].label}. ${currentItem.explanation}`,
            correctBin: currentItem.category,
          });
        }
      }
    },
    [
      phase,
      currentItem,
      turnFeedback,
      combo,
      timeLeft,
      modeCfg.seconds,
      difficulty,
      score,
      lives,
      retryUsed,
    ]
  );

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    if (turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleBinChoice('TIMEOUT');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, turnFeedback, handleBinChoice]);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          advanceToNextItem(lives, score);
        }
        return;
      }
      if (e.key === '1') handleBinChoice('organic');
      if (e.key === '2') handleBinChoice('recyclable');
      if (e.key === '3') handleBinChoice('residual');
      if (e.key === '4') handleBinChoice('hazardous');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, turnFeedback, handleBinChoice, advanceToNextItem, lives, score]);

  const handleUseHint = () => {
    if (!currentItem || hintLevel >= 3) return;
    if (turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail') return;

    playHint();
    const nextLevel = (hintLevel + 1) as 1 | 2 | 3;
    const nextTotalHints = hintsUsedCount + 1;
    setHintLevel(nextLevel);
    setHintsUsedCount(nextTotalHints);

    let penalty = 0;
    if (nextTotalHints > modeCfg.freeHints) {
      penalty += 5;
    }
    if (nextLevel === 3) {
      penalty += 5;
    }
    if (penalty > 0) {
      setScore((s) => Math.max(0, s - penalty));
    }

    if (nextLevel === 2) {
      const wrongBins = shuffleArray(BIN_ORDER.filter((b) => b !== currentItem.category));
      setDimmedBins(wrongBins.slice(0, 2));
    }
  };

  const detectHoveredBin = (clientX: number, clientY: number): WasteCategory | null => {
    for (const cat of BIN_ORDER) {
      const el = binRefs.current[cat];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left - 8 &&
        clientX <= rect.right + 8 &&
        clientY >= rect.top - 8 &&
        clientY <= rect.bottom + 8
      ) {
        return cat;
      }
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    setDragOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
    setHoveredBin(detectHoveredBin(e.clientX, e.clientY));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const targetBin = detectHoveredBin(e.clientX, e.clientY);
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
    setHoveredBin(null);
    dragStartRef.current = null;
    if (targetBin) {
      handleBinChoice(targetBin);
    }
  };

  const earnedRank = useMemo(() => {
    if (correctCount >= 8) {
      return {
        title: 'Đại Sứ Tiếng Nói Xanh',
        bg: '#DCD0FF',
        mood: 'cheer' as MascotMood,
        desc: 'Đỉnh của chóp! Bạn phân loại rác chuẩn như chuyên gia môi trường luôn!',
      };
    }
    if (correctCount >= 5) {
      return {
        title: 'Chiến Binh Xanh',
        bg: '#BFE0FF',
        mood: 'happy' as MascotMood,
        desc: 'Rất cừ! Bạn đã nắm vững phần lớn các món rác quen thuộc rồi đó.',
      };
    }
    return {
      title: 'Mầm Xanh',
      bg: '#CFEFB5',
      mood: 'happy' as MascotMood,
      desc: 'Khởi đầu đáng khen! Xem lại danh sách ôn tập bên dưới rồi chơi lại một ván nữa nhé.',
    };
  }, [correctCount]);

  const mascotText = useMemo(() => {
    if (turnFeedback) return turnFeedback.message;
    if (hintLevel === 1 && currentItem) return `Gợi ý nhẹ: ${currentItem.hint}`;
    if (hintLevel === 2) return 'Gợi ý rõ hơn: Mình đã làm mờ bớt 2 thùng sai giúp bạn rồi đó!';
    if (hintLevel === 3 && currentItem)
      return `Gợi ý cuối: Hãy bỏ món này vào ${BIN_COLORS[currentItem.category].label} nhé!`;
    if (combo >= 3) return `Tuyệt quá! Đang có chuỗi Combo x${combo} rồi nè!`;
    return 'Kéo món rác thả vào thùng đúng — hoặc bấm trực tiếp vào thùng bên dưới nha!';
  }, [turnFeedback, hintLevel, currentItem, combo]);

  const mascotMood: MascotMood =
    turnFeedback?.type === 'correct'
      ? 'cheer'
      : turnFeedback?.type === 'retry' || turnFeedback?.type === 'fail'
        ? 'sad'
        : hintLevel > 0
          ? 'surprised'
          : 'happy';

  /* =========================================================
     MÀN HÌNH 1: MENU TRÒ CHƠI
     ========================================================= */
  if (phase === 'MENU') {
    return (
      <div className="space-y-6 animate-pixel-pop">
        <div className="pixel-box bg-[#FFC9D3] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <PixelIcon id="gamepad" size={36} />
            <div>
              <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
                Bé Ơi, Bỏ Vào Thùng Nào?
              </h2>
              <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
                Mini-game kéo thả 10 món rác ngẫu nhiên từ ngân hàng {WASTE_ITEMS.length} vật dụng!
              </p>
            </div>
          </div>

          <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] px-4 py-2 flex items-center gap-2.5">
            <PixelIcon id="trophy" size={24} />
            <div>
              <p className="font-body text-xs font-extrabold text-[#556372]">ĐIỂM CAO NHẤT PHIÊN</p>
              <p className="font-pixel text-xl font-bold text-[#3A4552] tabular-nums">{highScore} điểm</p>
            </div>
          </div>
        </div>

        <MascotSpeech
          mood="cheer"
          title="Cách chơi cực đơn giản"
          text="Mỗi ván có 10 món rác xuất hiện ngẫu nhiên. Bạn có 3 trái tim mạng sống, 3 mức gợi ý thông minh và điểm thưởng Combo khi trả lời đúng liên tiếp!"
        />

        {/* Chọn chế độ chơi */}
        <section className="space-y-3">
          <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552]">
            Chọn Chế Độ Chơi
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['easy', 'normal', 'challenge'] as Difficulty[]).map((m) => {
              const cfg = MODE_CONFIG[m];
              const isSelected = difficulty === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    playClick();
                    setDifficulty(m);
                  }}
                  style={{ backgroundColor: cfg.bg }}
                  className={`pixel-btn flex-col items-start text-left p-4 w-full ${
                    isSelected ? 'ring-4 ring-[#3A4552]' : 'opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-pixel text-2xl font-bold text-[#3A4552]">{cfg.label}</span>
                    {isSelected && <PixelIcon id="check" size={22} />}
                  </div>
                  <p className="font-body text-base font-semibold text-[#3A4552] mt-1 leading-relaxed">
                    {cfg.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Nút bắt đầu lớn */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => startNewGame(difficulty)}
            className="pixel-btn bg-[#CFEFB5] px-8 py-4 text-lg sm:text-xl whitespace-nowrap"
          >
            <PixelArrow direction="right" size={18} className="animate-pixel-blink" />
            <span>BẮT ĐẦU CHƠI ({modeCfg.label})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              onGoToHandbook();
            }}
            className="pixel-btn bg-[#FFF8E7] px-5 py-4 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelIcon id="book" size={22} />
            <span>Ôn lại cẩm nang</span>
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================
     MÀN HÌNH 3: TỔNG KẾT GAME CLEAR
     ========================================================= */
  if (phase === 'ROUND_SUMMARY') {
    return (
      <div className="space-y-6 animate-pixel-pop">
        <div
          style={{ backgroundColor: earnedRank.bg }}
          className="pixel-box p-5 sm:p-8 text-center space-y-4"
        >
          <p className="font-body text-base font-extrabold text-[#556372]">
            {lives > 0 ? 'GAME CLEAR · HOÀN THÀNH VÁN CHƠI' : 'HẾT MẠNG · CỐ GẮNG LẦN SAU NHÉ'}
          </p>
          <div className="flex justify-center">
            <div className="bg-[#FFF8E7] border-[3px] border-[#5B6B7A] p-3">
              <PixelIcon id="trophy" size={56} />
            </div>
          </div>
          <h2 className="font-pixel text-3xl sm:text-4xl font-bold text-[#3A4552] leading-snug">
            Huy hiệu: {earnedRank.title}
          </h2>
          <p className="font-body text-base font-semibold text-[#3A4552] max-w-lg mx-auto leading-relaxed">
            {earnedRank.desc}
          </p>

          {/* Chỉ số tổng kết */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3">
              <p className="font-body text-sm font-bold text-[#556372]">TỔNG ĐIỂM</p>
              <p className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] tabular-nums">
                {score}
              </p>
            </div>
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3">
              <p className="font-body text-sm font-bold text-[#556372]">SỐ CÂU ĐÚNG</p>
              <p className="font-pixel text-2xl sm:text-3xl font-bold text-[#2F6836] tabular-nums">
                {correctCount} / {deck.length}
              </p>
            </div>
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3">
              <p className="font-body text-sm font-bold text-[#556372]">COMBO CAO NHẤT</p>
              <p className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] tabular-nums">
                x{maxCombo}
              </p>
            </div>
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3">
              <p className="font-body text-sm font-bold text-[#556372]">KỶ LỤC PHIÊN</p>
              <p className="font-pixel text-2xl sm:text-3xl font-bold text-[#7A2135] tabular-nums">
                {highScore}
              </p>
            </div>
          </div>
        </div>

        {/* Ôn lại các món trả lời sai (nếu có) */}
        {mistakes.length > 0 ? (
          <div className="pixel-box bg-[#FFF8E7] p-5 space-y-3">
            <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552] leading-snug">
              Ôn Lại Các Món Bạn Vừa Nhầm ({mistakes.length} món)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mistakes.map((m, idx) => {
                const correctInfo = BIN_COLORS[m.item.category];
                return (
                  <div
                    key={`${m.item.id}-${idx}`}
                    className="bg-white border-2 border-[#5B6B7A] p-3.5 flex items-start gap-3"
                  >
                    <div
                      style={{ backgroundColor: correctInfo.bg }}
                      className="border-2 border-[#5B6B7A] p-1.5 shrink-0"
                    >
                      <PixelIcon id={m.item.icon} size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-body text-base font-extrabold text-[#3A4552] leading-snug">
                        {m.item.name}
                      </p>
                      <p className="font-body text-sm font-bold text-[#2F6836]">
                        Đáp án đúng: {correctInfo.label}
                      </p>
                      <p className="font-body text-base font-semibold text-[#475569] leading-relaxed">
                        {m.item.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <MascotSpeech
            mood="cheer"
            title="Hoàn hảo 10/10!"
            text="Không sai một món nào luôn! Bạn xứng đáng làm Đại Sứ Tiếng Nói Xanh của lớp 11K!"
            compact
          />
        )}

        {/* Nút sau trận */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => startNewGame(difficulty)}
            className="pixel-btn bg-[#CFEFB5] px-6 py-3 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelArrow direction="replay" size={18} />
            <span>Chơi lại</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setPhase('MENU');
            }}
            className="pixel-btn bg-[#FFE9A8] px-6 py-3 text-base sm:text-lg whitespace-nowrap"
          >
            <span>Đổi chế độ</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              onGoToHandbook();
            }}
            className="pixel-btn bg-[#BFE0FF] px-6 py-3 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelIcon id="book" size={20} />
            <span>Xem lại cẩm nang</span>
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================
     MÀN HÌNH 2: ĐANG CHƠI
     ========================================================= */
  const timerPercent = Math.max(0, Math.round((timeLeft / modeCfg.seconds) * 100));
  const freeHintsLeft = Math.max(0, modeCfg.freeHints - hintsUsedCount);

  return (
    <div className="space-y-4 animate-pixel-pop">
      {/* HUD trên cùng */}
      <div className="pixel-box bg-[#FFF8E7] p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-[#FFE9A8] border-2 border-[#5B6B7A] px-3 py-1.5">
              <span className="font-pixel text-lg font-bold text-[#3A4552] tabular-nums">
                Điểm: {score}
              </span>
            </div>
            {combo >= 2 && (
              <div className="bg-[#FFC9D3] border-2 border-[#5B6B7A] px-3 py-1.5 animate-pixel-pop">
                <span className="font-pixel text-base font-bold text-[#7A2135] tabular-nums">
                  Combo x{combo}
                </span>
              </div>
            )}
          </div>

          <div className="font-pixel text-lg font-bold text-[#3A4552] tabular-nums">
            Món {currentIndex + 1} / {deck.length}
          </div>

          <div className="flex items-center gap-1.5" aria-label={`Còn ${lives} mạng`}>
            {[0, 1, 2].map((i) => (
              <PixelIcon
                key={i}
                id="heart"
                size={24}
                className={i < lives ? 'opacity-100' : 'opacity-20'}
              />
            ))}
          </div>
        </div>

        {/* Thanh đếm ngược pixel */}
        <div className="flex items-center gap-3">
          <span className="font-pixel text-base font-bold text-[#3A4552] w-16 shrink-0 tabular-nums">
            Còn {timeLeft}s
          </span>
          <div className="flex-1 h-4 bg-white border-2 border-[#5B6B7A] overflow-hidden">
            <div
              className="h-full transition-[width] duration-300 ease-linear"
              style={{
                width: `${timerPercent}%`,
                backgroundColor:
                  timerPercent > 50 ? '#CFEFB5' : timerPercent > 25 ? '#FFE9A8' : '#FFC9D3',
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              playClick();
              setPhase('MENU');
            }}
            className="pixel-btn bg-[#FFF8E7] px-3 py-1 text-sm whitespace-nowrap shrink-0"
          >
            Thoát
          </button>
        </div>
      </div>

      {/* Khu vực linh vật & Gợi ý */}
      <div className="flex flex-col sm:flex-row items-stretch gap-3">
        <div className="flex-1">
          <MascotSpeech mood={mascotMood} title="Bé Thùng Xanh:" text={mascotText} compact />
        </div>
        <button
          type="button"
          onClick={handleUseHint}
          disabled={
            hintLevel >= 3 || turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail'
          }
          className="pixel-btn bg-[#FFE9A8] px-4 py-3 text-base whitespace-nowrap shrink-0 self-stretch sm:self-auto"
        >
          <PixelIcon id="lightbulb" size={24} />
          <span>
            GỢI Ý ({hintLevel}/3) {freeHintsLeft > 0 ? `· Free ${freeHintsLeft}` : '· -5đ'}
          </span>
        </button>
      </div>

      {/* Sân khấu món rác */}
      {currentItem && (
        <div className="pixel-box bg-gradient-to-b from-[#FFF8E7] to-[#F4FAFF] p-5 sm:p-6 flex flex-col items-center justify-center relative min-h-[210px]">
          {showStars && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-around" aria-hidden="true">
              <div className="animate-pixel-bob">
                <PixelIcon id="star" size={32} />
              </div>
              <div className="animate-pixel-bob" style={{ animationDelay: '0.2s' }}>
                <PixelIcon id="star" size={26} />
              </div>
              <div className="animate-pixel-bob" style={{ animationDelay: '0.4s' }}>
                <PixelIcon id="star" size={32} />
              </div>
            </div>
          )}

          {/* Thẻ món đồ kéo thả — tên món dùng Nunito rõ nét */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) ${
                isDragging ? 'scale(1.06)' : 'scale(1)'
              }`,
              touchAction: 'none',
            }}
            className={`pixel-box bg-white px-6 py-4 flex flex-col items-center gap-2 cursor-grab active:cursor-grabbing select-none z-20 ${
              shakeCard ? 'animate-pixel-shake' : ''
            }`}
          >
            <PixelIcon id={currentItem.icon} size={68} />
            <h3 className="font-body text-xl sm:text-2xl font-extrabold text-[#3A4552] text-center leading-snug">
              {currentItem.name}
            </h3>
            <p className="font-body text-sm sm:text-base font-semibold text-[#556372] text-center">
              {currentItem.groupTag} · Kéo vào thùng hoặc chạm chọn thùng
            </p>
          </div>

          {/* Khung "Bạn có biết?" & nút chuyển món */}
          {(turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail') && (
            <div className="mt-4 w-full max-w-xl pixel-box bg-[#FFF8E7] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 animate-pixel-pop">
              <div className="space-y-1 text-center sm:text-left">
                {turnFeedback.funFact && (
                  <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">
                    <span className="font-extrabold text-[#2F6836]">Bạn có biết? </span>
                    {turnFeedback.funFact}
                  </p>
                )}
                {turnFeedback.type === 'fail' && (
                  <p className="font-body text-base font-bold text-[#7A2135] leading-relaxed">
                    Ghi nhớ nhé: {currentItem.tip}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  advanceToNextItem(lives, score);
                }}
                className="pixel-btn bg-[#CFEFB5] px-5 py-2.5 text-base whitespace-nowrap shrink-0"
              >
                <span>
                  {currentIndex + 1 >= deck.length || lives <= 0 ? 'Xem tổng kết' : 'Món tiếp theo'}
                </span>
                <PixelArrow direction="right" size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4 Thùng rác mục tiêu */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {BIN_ORDER.map((cat, idx) => {
          const info = BIN_COLORS[cat];
          const isHovered = hoveredBin === cat;
          const isDimmed = dimmedBins.includes(cat);
          const isHintHighlighted = hintLevel === 3 && currentItem?.category === cat;

          return (
            <button
              key={cat}
              ref={(el) => {
                binRefs.current[cat] = el;
              }}
              type="button"
              onClick={() => handleBinChoice(cat)}
              disabled={turnFeedback?.type === 'correct' || turnFeedback?.type === 'fail'}
              style={{ backgroundColor: info.bg }}
              className={`pixel-btn flex-col p-3 sm:p-4 text-center transition-opacity ${
                isHovered ? 'scale-[1.03] ring-4 ring-[#3A4552]' : ''
              } ${isDimmed ? 'opacity-30' : 'opacity-100'} ${
                isHintHighlighted ? 'ring-4 ring-[#3A4552]' : ''
              }`}
            >
              <PixelBinSprite category={cat} isOpen={isHovered || isHintHighlighted} size={64} />
              <div className="font-body text-base sm:text-lg font-extrabold text-[#3A4552] leading-snug">
                {info.label}
              </div>
              <div className="font-body text-sm font-bold text-[#475569]">Phím [{idx + 1}]</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

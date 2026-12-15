import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BinQuestion,
  pickRandomSchoolQuestions,
  SCHOOL_BIN_QUESTIONS,
} from '../data/questions';
import {
  BIN_COLORS,
  MascotMood,
  MascotSpeech,
  PixelArrow,
  PixelBinSprite,
  PixelIcon,
  WasteCategory,
} from './PixelArt';
import { playClick, playCorrect, playWin, playWrong } from '../utils/sound';

type GamePhase = 'MENU' | 'PLAYING' | 'SUMMARY';

interface GamePageProps {
  highScore: number;
  onUpdateHighScore: (score: number) => void;
  onGoToHandbook: () => void;
}

interface MistakeRecord {
  question: BinQuestion;
  chosen: WasteCategory;
}

const BIN_ORDER: WasteCategory[] = ['organic', 'recyclable', 'residual', 'hazardous'];

export const GamePage: React.FC<GamePageProps> = ({
  highScore,
  onUpdateHighScore,
  onGoToHandbook,
}) => {
  const [phase, setPhase] = useState<GamePhase>('MENU');
  const [roundQuestions, setRoundQuestions] = useState<BinQuestion[]>(() =>
    pickRandomSchoolQuestions(10)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedBin, setSelectedBin] = useState<WasteCategory | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [shakeCard, setShakeCard] = useState(false);

  // Kéo thả món đồ vào thùng rác (hỗ trợ cả chuột & chạm cảm ứng)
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

  const questions = roundQuestions;
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const isAnswered = selectedBin !== null;

  const startGame = useCallback(() => {
    playClick();
    setRoundQuestions((prev) =>
      pickRandomSchoolQuestions(
        10,
        prev.map((q) => q.id)
      )
    );
    setCurrentIndex(0);
    setSelectedBin(null);
    setScore(0);
    setCorrectCount(0);
    setCombo(0);
    setMaxCombo(0);
    setMistakes([]);
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    setHoveredBin(null);
    setPhase('PLAYING');
  }, []);

  const handleThrowToBin = useCallback(
    (chosenBin: WasteCategory) => {
      if (phase !== 'PLAYING' || selectedBin !== null || !currentQuestion) return;

      setSelectedBin(chosenBin);
      const isCorrect = chosenBin === currentQuestion.correctBin;

      if (isCorrect) {
        playCorrect();
        const nextCombo = combo + 1;
        const bonus = nextCombo >= 3 ? 5 : 0;
        setScore((prev) => prev + 10 + bonus);
        setCorrectCount((prev) => prev + 1);
        setCombo(nextCombo);
        setMaxCombo((prev) => Math.max(prev, nextCombo));
      } else {
        playWrong();
        setShakeCard(true);
        setTimeout(() => setShakeCard(false), 320);
        setCombo(0);
        setMistakes((prev) => [...prev, { question: currentQuestion, chosen: chosenBin }]);
      }
    },
    [phase, selectedBin, currentQuestion, combo]
  );

  const handleNextQuestion = useCallback(() => {
    playClick();
    if (isLastQuestion) {
      onUpdateHighScore(score);
      setPhase('SUMMARY');
      playWin();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedBin(null);
    setDragOffset({ x: 0, y: 0 });
    setHoveredBin(null);
  }, [isLastQuestion, onUpdateHighScore, score]);

  // Phím tắt 1-4 chọn thùng & Enter sang câu tiếp theo
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isAnswered) {
        if (e.key === '1') handleThrowToBin('organic');
        if (e.key === '2') handleThrowToBin('recyclable');
        if (e.key === '3') handleThrowToBin('residual');
        if (e.key === '4') handleThrowToBin('hazardous');
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, isAnswered, handleThrowToBin, handleNextQuestion]);

  // Pointer Events kéo thả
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
    if (isAnswered) return;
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
      handleThrowToBin(targetBin);
    }
  };

  const earnedRank = useMemo(() => {
    if (correctCount >= 8) {
      return {
        title: 'Đại Sứ Tiếng Nói Xanh',
        bg: '#DCD0FF',
        desc: 'Xuất sắc! Bạn bỏ rác đúng thùng cho các đồ vật ở trường cực kỳ chuẩn xác!',
      };
    }
    if (correctCount >= 5) {
      return {
        title: 'Chiến Binh Xanh',
        bg: '#BFE0FF',
        desc: 'Rất cừ! Bạn đã phân loại đúng phần lớn đồ dùng học tập và căn-tin rồi đó.',
      };
    }
    return {
      title: 'Mầm Xanh',
      bg: '#CFEFB5',
      desc: 'Khởi đầu đáng khen! Xem lại giải thích bên dưới rồi chơi lại một ván nữa nhé.',
    };
  }, [correctCount]);

  const mascotFeedback = useMemo(() => {
    if (!isAnswered) {
      return {
        mood: (combo >= 3 ? 'cheer' : 'happy') as MascotMood,
        text:
          combo >= 3
            ? `Tuyệt quá, đang có chuỗi ${combo} lần đúng liên tiếp! Kéo món đồ vào thùng hoặc chạm chọn thùng bên dưới nhé!`
            : 'Kéo món đồ thả vào 1 trong 4 thùng rác — hoặc bấm trực tiếp vào thùng bạn chọn nha!',
      };
    }
    if (selectedBin === currentQuestion.correctBin) {
      return {
        mood: 'cheer' as MascotMood,
        text: `ĐÚNG RỒI! Bỏ vào ${BIN_COLORS[currentQuestion.correctBin].label} là chuẩn không cần chỉnh!`,
      };
    }
    return {
      mood: 'sad' as MascotMood,
      text: `SAI MẤT RỒI! Món này không bỏ vào ${BIN_COLORS[selectedBin].label} mà thuộc về ${BIN_COLORS[currentQuestion.correctBin].label} nhé!`,
    };
  }, [isAnswered, selectedBin, currentQuestion, combo]);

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
                Bỏ Rác Đúng Thùng Trường Học
              </h2>
              <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
                10 món đồ quen thuộc quanh lớp học & căn-tin — vứt đúng hiện xanh ✓, vứt sai hiện đỏ ✗!
              </p>
            </div>
          </div>

          <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] px-4 py-2 flex items-center gap-2.5">
            <PixelIcon id="trophy" size={24} />
            <div>
              <p className="font-body text-xs font-extrabold text-[#556372]">ĐIỂM CAO NHẤT PHIÊN</p>
              <p className="font-pixel text-xl font-bold text-[#3A4552] tabular-nums">
                {highScore} điểm
              </p>
            </div>
          </div>
        </div>

        <MascotSpeech
          mood="cheer"
          title="Cách chơi cực vui"
          text="Mỗi lượt hiện 1 món đồ ở trường (bút, vở, tẩy, thước, hộp cơm, bóng đèn, pin...). Bạn kéo thả hoặc bấm chọn 1 trong 4 thùng rác. Thùng đúng sẽ hiện xanh ✓, nếu vứt nhầm thùng đó hiện đỏ ✗ để bạn nhận ra ngay!"
        />

        <div className="pixel-box bg-[#FFF8E7] p-5 space-y-3">
          <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552]">
            Thể Lệ Nhanh
          </h3>
          <ul className="font-body text-base font-semibold text-[#3A4552] space-y-2 list-disc pl-5 leading-relaxed">
            <li>Mỗi ván rút ngẫu nhiên {questions.length} món khác nhau từ ngân hàng {SCHOOL_BIN_QUESTIONS.length} đồ vật trường học.</li>
            <li>Mỗi lần vứt đúng thùng được +10 điểm (đúng liên tiếp 3 món trở lên được cộng thêm +5 điểm Combo).</li>
            <li>Dưới các thùng rác luôn hiện 1 câu giải thích ngắn để bạn nhớ lâu.</li>
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={startGame}
            className="pixel-btn bg-[#CFEFB5] px-8 py-4 text-lg sm:text-xl whitespace-nowrap"
          >
            <PixelArrow direction="right" size={18} className="animate-pixel-blink" />
            <span>BẮT ĐẦU CHƠI</span>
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
     MÀN HÌNH 3: KẾT QUẢ TỔNG KẾT
     ========================================================= */
  if (phase === 'SUMMARY') {
    return (
      <div className="space-y-6 animate-pixel-pop">
        <div
          style={{ backgroundColor: earnedRank.bg }}
          className="pixel-box p-5 sm:p-8 text-center space-y-4"
        >
          <p className="font-body text-base font-extrabold text-[#556372]">
            HOÀN THÀNH 10 MÓN ĐỒ TRƯỜNG HỌC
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

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3">
              <p className="font-body text-sm font-bold text-[#556372]">TỔNG ĐIỂM</p>
              <p className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] tabular-nums">
                {score}
              </p>
            </div>
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3">
              <p className="font-body text-sm font-bold text-[#556372]">VỨT ĐÚNG</p>
              <p className="font-pixel text-2xl sm:text-3xl font-bold text-[#2F6836] tabular-nums">
                {correctCount} / {questions.length}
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

        {mistakes.length > 0 ? (
          <div className="pixel-box bg-[#FFF8E7] p-5 space-y-3">
            <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552] leading-snug">
              Xem Lại Các Món Bạn Vừa Bỏ Nhầm ({mistakes.length} món)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mistakes.map((m) => {
                const rightBin = BIN_COLORS[m.question.correctBin];
                return (
                  <div
                    key={m.question.id}
                    className="bg-white border-2 border-[#5B6B7A] p-4 flex items-start gap-3"
                  >
                    <div
                      style={{ backgroundColor: rightBin.bg }}
                      className="border-2 border-[#5B6B7A] p-2 shrink-0"
                    >
                      <PixelIcon id={m.question.icon} size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-body text-base font-extrabold text-[#3A4552] leading-snug">
                        {m.question.itemName}
                      </p>
                      <p className="font-body text-base font-bold text-[#2F6836]">
                        ✓ Thùng đúng: {rightBin.label}
                      </p>
                      <p className="font-body text-base font-semibold text-[#475569] leading-relaxed">
                        {m.question.explanation}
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
            text="Không bỏ nhầm món nào luôn! Bạn xứng đáng làm Đại Sứ Tiếng Nói Xanh của lớp 11K!"
            compact
          />
        )}

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={startGame}
            className="pixel-btn bg-[#CFEFB5] px-6 py-3.5 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelArrow direction="replay" size={18} />
            <span>Chơi lại</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              onGoToHandbook();
            }}
            className="pixel-btn bg-[#BFE0FF] px-6 py-3.5 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelIcon id="book" size={20} />
            <span>Xem lại cẩm nang</span>
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================
     MÀN HÌNH 2: ĐANG CHƠI — KÉO THẢ HOẶC CHỌN THÙNG RÁC
     ========================================================= */
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="space-y-5 animate-pixel-pop">
      {/* HUD trên cùng */}
      <div className="pixel-box bg-[#FFF8E7] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-[#FFE9A8] border-2 border-[#5B6B7A] px-3.5 py-1.5">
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

          <div className="font-pixel text-lg sm:text-xl font-bold text-[#3A4552] tabular-nums">
            Món {currentIndex + 1} / {questions.length}
          </div>

          <button
            type="button"
            onClick={() => {
              playClick();
              setPhase('MENU');
            }}
            className="pixel-btn bg-[#FFF8E7] px-3.5 py-1.5 text-sm sm:text-base whitespace-nowrap shrink-0"
          >
            Thoát
          </button>
        </div>

        <div className="w-full h-4 bg-white border-2 border-[#5B6B7A] overflow-hidden">
          <div
            className="h-full bg-[#BFEBD7] transition-[width] duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Linh vật phản hồi */}
      <MascotSpeech
        mood={mascotFeedback.mood}
        title="Bé Thùng Xanh:"
        text={mascotFeedback.text}
        compact
      />

      {/* Sân khấu món đồ trường học (kéo thả được hoặc chạm thùng) */}
      <div className="pixel-box bg-gradient-to-b from-[#FFF8E7] to-[#F4FAFF] p-5 sm:p-6 flex flex-col items-center justify-center gap-3 text-center">
        <p className="font-body text-base sm:text-lg font-bold text-[#3A4552] max-w-xl leading-relaxed">
          {currentQuestion.prompt}
        </p>

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) ${
              isDragging ? 'scale(1.06)' : 'scale(1)'
            }`,
            touchAction: isAnswered ? 'auto' : 'none',
            backgroundColor: isAnswered
              ? selectedBin === currentQuestion.correctBin
                ? '#DCFCE7'
                : '#FEE2E2'
              : '#FFFFFF',
            borderColor: isAnswered
              ? selectedBin === currentQuestion.correctBin
                ? '#15803D'
                : '#B91C1C'
              : undefined,
            boxShadow: isAnswered
              ? selectedBin === currentQuestion.correctBin
                ? '4px 4px 0 #15803D'
                : '4px 4px 0 #991B1B'
              : undefined,
          }}
          className={`pixel-box px-6 py-4 flex flex-col items-center gap-2 select-none z-20 ${
            isAnswered ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          } ${shakeCard ? 'animate-pixel-shake' : ''}`}
        >
          <PixelIcon id={currentQuestion.icon} size={68} />
          <h3 className="font-body text-xl sm:text-2xl font-extrabold text-[#3A4552] leading-snug">
            {currentQuestion.itemName}
          </h3>
          {isAnswered ? (
            <p
              className={`font-body text-base font-extrabold ${
                selectedBin === currentQuestion.correctBin ? 'text-[#14532D]' : 'text-[#991B1B]'
              }`}
            >
              {selectedBin === currentQuestion.correctBin
                ? '✓ VỨT ĐÚNG THÙNG RỒI!'
                : '✗ VỨT NHẦM THÙNG RỒI!'}
            </p>
          ) : (
            <p className="font-body text-sm sm:text-base font-semibold text-[#556372]">
              Kéo vào thùng hoặc bấm chọn thùng bên dưới
            </p>
          )}
        </div>
      </div>

      {/* 4 THÙNG RÁC MỤC TIÊU: ĐÚNG HIỆN XANH ✓ · SAI HIỆN ĐỎ ✗ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {BIN_ORDER.map((cat, idx) => {
          const info = BIN_COLORS[cat];
          const isHovered = !isAnswered && hoveredBin === cat;
          const isCorrectBin = cat === currentQuestion.correctBin;
          const isSelectedWrong = isAnswered && selectedBin === cat && !isCorrectBin;

          let cardBg = info.bg;
          let cardBorderColor: string | undefined;
          let cardShadow: string | undefined;
          let cardTextColor = '#3A4552';
          let cardSubTextColor = 'rgba(58, 69, 82, 0.8)';
          let cardOpacity = 1;
          let binFeedbackState: 'default' | 'correct' | 'wrong' = 'default';
          let statusBadge: { text: string; bg: string; color: string; border: string } | null = null;

          if (isAnswered) {
            if (isCorrectBin) {
              cardBg = '#4ADE80'; // Xanh lá sáng rõ ràng cho thùng đúng
              cardBorderColor = '#14532D';
              cardShadow = '4px 4px 0 #14532D, inset 0 3px 0 rgba(255,255,255,0.5)';
              cardTextColor = '#052E16';
              cardSubTextColor = '#14532D';
              cardOpacity = 1;
              binFeedbackState = 'correct';
              statusBadge = {
                text: '✓ ĐÚNG',
                bg: '#14532D',
                color: '#FFFFFF',
                border: '#052E16',
              };
            } else if (isSelectedWrong) {
              cardBg = '#DC2626'; // Đỏ tươi rõ ràng cho thùng chọn sai
              cardBorderColor = '#7F1D1D';
              cardShadow = '4px 4px 0 #7F1D1D, inset 0 3px 0 rgba(255,255,255,0.28)';
              cardTextColor = '#FFFFFF';
              cardSubTextColor = '#FEE2E2';
              cardOpacity = 1;
              binFeedbackState = 'wrong';
              statusBadge = {
                text: '✗ SAI',
                bg: '#7F1D1D',
                color: '#FFFFFF',
                border: '#450A0A',
              };
            } else {
              cardOpacity = 0.35;
            }
          }

          return (
            <button
              key={cat}
              ref={(el) => {
                binRefs.current[cat] = el;
              }}
              type="button"
              disabled={isAnswered}
              onClick={() => handleThrowToBin(cat)}
              style={{
                backgroundColor: cardBg,
                borderColor: cardBorderColor,
                boxShadow: cardShadow,
                opacity: cardOpacity,
              }}
              className={`pixel-btn flex-col p-4 min-h-[176px] text-center relative ${
                isHovered ? 'scale-[1.03] ring-4 ring-[#3A4552]' : ''
              } ${isAnswered ? 'cursor-default' : ''} ${
                isAnswered && isCorrectBin ? 'scale-[1.02] ring-4 ring-[#15803D]' : ''
              } ${isSelectedWrong ? 'animate-pixel-shake ring-4 ring-[#7F1D1D]' : ''}`}
            >
              {statusBadge && (
                <div
                  style={{
                    backgroundColor: statusBadge.bg,
                    color: statusBadge.color,
                    borderColor: statusBadge.border,
                  }}
                  className="border-2 px-3.5 py-1 font-body text-base sm:text-lg font-extrabold"
                >
                  {statusBadge.text}
                </div>
              )}

              <PixelBinSprite
                category={cat}
                isOpen={isHovered || (isAnswered && isCorrectBin)}
                feedbackState={binFeedbackState}
                size={68}
              />
              <div
                style={{ color: cardTextColor }}
                className="font-body text-base sm:text-lg font-extrabold leading-snug"
              >
                {info.label}
              </div>
              <div style={{ color: cardSubTextColor }} className="font-body text-sm font-bold">
                Phím [{idx + 1}]
              </div>
            </button>
          );
        })}
      </div>

      {/* Giải thích ngắn + nút Câu tiếp theo / Xem kết quả */}
      {isAnswered && (
        <div className="pixel-box bg-[#FFF8E7] p-4 sm:p-5 space-y-4 animate-pixel-pop">
          <div
            style={{
              backgroundColor:
                selectedBin === currentQuestion.correctBin ? '#DCFCE7' : '#FEE2E2',
              borderColor:
                selectedBin === currentQuestion.correctBin ? '#15803D' : '#B91C1C',
            }}
            className="border-[3px] p-4 flex items-start gap-3"
          >
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-1.5 shrink-0">
              <PixelIcon id="lightbulb" size={26} />
            </div>
            <p className="font-body text-base sm:text-lg font-bold text-[#3A4552] leading-relaxed">
              Giải thích: {currentQuestion.explanation}
            </p>
          </div>

          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={handleNextQuestion}
              className="pixel-btn bg-[#CFEFB5] hover:bg-[#BCE79B] w-full sm:w-auto px-7 py-4 text-lg sm:text-xl whitespace-nowrap"
            >
              <span>{isLastQuestion ? 'Xem kết quả' : 'Câu tiếp theo'}</span>
              <PixelArrow direction="right" size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

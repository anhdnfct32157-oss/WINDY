/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BackCoverPage } from './components/BackCoverPage';
import { ContentPage } from './components/ContentPage';
import { CoverPage } from './components/CoverPage';
import { GamePage } from './components/GamePage';
import { BackgroundDecor, PixelArrow, PixelIcon } from './components/PixelArt';
import { HandbookChapterId, TocPage } from './components/TocPage';
import { playFlip, setSoundEnabled } from './utils/sound';

type BookPageId = 1 | 2 | 3 | 4 | 5;

const BOOK_TABS: Array<{ id: BookPageId; label: string }> = [
  { id: 1, label: 'Bìa' },
  { id: 2, label: 'Mục lục' },
  { id: 3, label: 'Nội dung' },
  { id: 4, label: 'Trò chơi' },
  { id: 5, label: 'Bìa sau' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<BookPageId>(1);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [activeChapter, setActiveChapter] = useState<HandbookChapterId>(1);
  const [soundOn, setSoundOn] = useState(false);

  // Lưu điểm cao nhất trong phiên chơi bằng biến state JS (KHÔNG dùng localStorage/sessionStorage)
  const [sessionHighScore, setSessionHighScore] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);

  const goToPage = useCallback(
    (targetPage: BookPageId) => {
      if (targetPage === currentPage) return;
      setFlipDirection(targetPage > currentPage ? 'next' : 'prev');
      setCurrentPage(targetPage);
      playFlip();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage]
  );

  const handleJumpToChapter = useCallback(
    (chapter: HandbookChapterId) => {
      setActiveChapter(chapter);
      goToPage(3);
    },
    [goToPage]
  );

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleUpdateHighScore = useCallback((score: number) => {
    setSessionHighScore((prev) => Math.max(prev, score));
  }, []);

  const handleToggleChallenge = useCallback((id: string) => {
    setCompletedChallenges((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  // Hỗ trợ phím mũi tên trái/phải lật trang (trừ khi đang gõ ô tìm kiếm hoặc đang ở trang Game)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (currentPage === 4) return;
      if (e.key === 'ArrowRight' && currentPage < 5) {
        goToPage((currentPage + 1) as BookPageId);
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        goToPage((currentPage - 1) as BookPageId);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, goToPage]);

  return (
    <div className="min-h-screen flex flex-col relative font-body text-base selection:bg-[#FFE9A8] selection:text-[#3A4552]">
      <BackgroundDecor />

      {/* =========================================================
          THANH TAB SÁCH PIXEL CỐ ĐỊNH PHÍA TRÊN
         ========================================================= */}
      <header className="sticky top-0 z-40 bg-[#FFF8E7]/95 backdrop-blur-xs border-b-[3px] border-[#5B6B7A]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Tên sách ngắn dùng font pixel */}
          <button
            type="button"
            onClick={() => goToPage(1)}
            className="font-pixel text-xl sm:text-2xl font-bold text-[#2F6836] hover:text-[#3A4552] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tiếng Nói Xanh
          </button>

          {/* 5 Tab sách dùng Nunito qua .pixel-btn */}
          <nav
            aria-label="Điều hướng trang cẩm nang"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5"
          >
            {BOOK_TABS.map((tab) => {
              const isActive = currentPage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => goToPage(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`pixel-btn px-3 sm:px-3.5 py-1.5 text-sm sm:text-base whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#CFEFB5] -translate-y-0.5'
                      : 'bg-white hover:bg-[#FFE9A8]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Nút bật/tắt âm thanh 8-bit (mặc định TẮT) */}
          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            className={`pixel-btn px-3 py-1.5 text-sm sm:text-base whitespace-nowrap shrink-0 ${
              soundOn ? 'bg-[#BFE0FF]' : 'bg-[#FFF8E7]'
            }`}
          >
            <PixelIcon id={soundOn ? 'soundOn' : 'soundOff'} size={18} />
            <span>{soundOn ? 'Âm: Bật' : 'Âm: Tắt'}</span>
          </button>
        </div>
      </header>

      {/* =========================================================
          KHUNG TRANG SÁCH CHÍNH (CÓ HIỆU ỨNG LẬT TRANG PIXEL)
         ========================================================= */}
      <main className="flex-1 relative z-10 w-full max-w-5xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
        <div
          key={currentPage}
          className={`bg-pixel-paper pixel-box p-4 sm:p-6 md:p-8 ${
            flipDirection === 'next' ? 'animate-page-next' : 'animate-page-prev'
          }`}
        >
          {currentPage === 1 && (
            <CoverPage
              onOpenBook={() => goToPage(2)}
              onPlayGame={() => goToPage(4)}
            />
          )}

          {currentPage === 2 && (
            <TocPage
              onJumpToChapter={handleJumpToChapter}
              onJumpToPage={goToPage}
            />
          )}

          {currentPage === 3 && (
            <ContentPage
              activeChapter={activeChapter}
              onChangeChapter={(ch) => {
                setActiveChapter(ch);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              completedChallenges={completedChallenges}
              onToggleChallenge={handleToggleChallenge}
              onGoToGame={() => goToPage(4)}
            />
          )}

          {currentPage === 4 && (
            <GamePage
              highScore={sessionHighScore}
              onUpdateHighScore={handleUpdateHighScore}
              onGoToHandbook={() => goToPage(3)}
            />
          )}

          {currentPage === 5 && (
            <BackCoverPage
              onBackToCover={() => goToPage(1)}
              onPlayAgain={() => goToPage(4)}
            />
          )}

          {/* Thanh lật trang dưới cùng trong mỗi trang sách */}
          <div className="mt-8 pt-5 border-t-[3px] border-dashed border-[#5B6B7A]/40 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => goToPage((currentPage - 1) as BookPageId)}
              className="pixel-btn bg-[#FFF8E7] px-4 py-2 text-base whitespace-nowrap"
            >
              <PixelArrow direction="left" size={16} />
              <span>Trang trước</span>
            </button>

            <div className="font-pixel text-base sm:text-lg font-bold text-[#3A4552] bg-[#FFE9A8] border-2 border-[#5B6B7A] px-4 py-1.5 tabular-nums">
              Trang {currentPage} / 5
            </div>

            <button
              type="button"
              disabled={currentPage === 5}
              onClick={() => goToPage((currentPage + 1) as BookPageId)}
              className="pixel-btn bg-[#CFEFB5] px-4 py-2 text-base whitespace-nowrap"
            >
              <span>Trang sau</span>
              <PixelArrow direction="right" size={16} />
            </button>
          </div>
        </div>
      </main>

      {/* =========================================================
          DẢI CỎ PIXEL CHÂN TRANG
         ========================================================= */}
      <footer className="relative z-10 border-t-[3px] border-[#5B6B7A] bg-[#CFEFB5] py-3.5 px-4 text-center">
        <p className="font-body text-base font-bold text-[#3A4552] leading-relaxed">
          Dự án “Tiếng nói xanh” · Nhóm 3 · Lớp 11K · Trường THPT FPT Cần Thơ · Project X3
        </p>
      </footer>
    </div>
  );
}

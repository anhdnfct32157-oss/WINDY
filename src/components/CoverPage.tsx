import React from 'react';
import { PROJECT_CONFIG } from '../data/handbookData';
import { CoverPixelScene, MascotSpeech, PixelArrow, PixelIcon } from './PixelArt';
import { playClick } from '../utils/sound';

interface CoverPageProps {
  onOpenBook: () => void;
  onPlayGame: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onOpenBook, onPlayGame }) => {
  return (
    <div className="space-y-6">
      {/* Bìa sách pixel lớn */}
      <div className="pixel-box bg-[#FFF8E7] p-5 sm:p-8 relative">
        {/* Gáy sách pixel bên trái trên màn hình lớn */}
        <div
          className="hidden sm:block absolute left-2 top-3 bottom-3 w-3 bg-[#BFEBD7] border-2 border-[#5B6B7A]"
          aria-hidden="true"
        />

        <div className="sm:pl-5 space-y-5">
          {/* Thông tin trường & lớp dạng văn bản rõ nét */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base font-body font-bold text-[#556372] border-b-2 border-dashed border-[#5B6B7A]/35 pb-3 leading-relaxed">
            <span>
              {PROJECT_CONFIG.school} · {PROJECT_CONFIG.className} · {PROJECT_CONFIG.groupName}
            </span>
            <span>
              {PROJECT_CONFIG.subject} · {PROJECT_CONFIG.schoolYear}
            </span>
          </div>

          {/* Tiêu đề & Tên dự án dùng font pixel cho chữ ngắn trên bìa */}
          <div className="text-center space-y-2.5 py-1">
            <p className="font-pixel text-base sm:text-lg font-bold text-[#2F6836] leading-snug">
              DỰ ÁN TRUYỀN THÔNG {PROJECT_CONFIG.projectName}
            </p>
            <h1 className="font-pixel text-3xl sm:text-5xl font-bold text-[#3A4552] leading-snug [text-wrap:balance]">
              {PROJECT_CONFIG.handbookTitle}
            </h1>
            <p className="font-body text-base sm:text-lg font-bold text-[#475569] max-w-xl mx-auto leading-relaxed">
              “{PROJECT_CONFIG.slogan}”
            </p>
          </div>

          {/* Cảnh pixel art: đồi cỏ, cây, mây, Trái Đất, 4 thùng rác, linh vật */}
          <CoverPixelScene />

          {/* Lời chào của linh vật */}
          <MascotSpeech
            mood="cheer"
            title="Bé Thùng Xanh chào bạn!"
            text="Chào mừng bạn đến với cuốn cẩm nang pixel của lớp 11K! Chỉ cần vài phút lật trang và chơi game, bạn sẽ thành “cao thủ” phân loại rác ngay."
            compact
          />

          {/* Hai nút hành động chính dùng font Nunito rõ ràng */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenBook();
              }}
              className="pixel-btn bg-[#CFEFB5] hover:bg-[#BCE79B] px-7 py-3.5 text-lg whitespace-nowrap"
            >
              <PixelArrow direction="right" size={18} className="animate-pixel-blink" />
              <span>MỞ CẨM NANG</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                onPlayGame();
              }}
              className="pixel-btn bg-[#FFE9A8] hover:bg-[#FDE08B] px-6 py-3.5 text-base sm:text-lg whitespace-nowrap"
            >
              <PixelIcon id="gamepad" size={24} />
              <span>CHƠI NGAY</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

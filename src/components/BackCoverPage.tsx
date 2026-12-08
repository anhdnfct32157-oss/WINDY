import React from 'react';
import { PROJECT_CONFIG } from '../data/handbookData';
import { BackCoverPixelScene, MascotSpeech, PixelArrow, PixelIcon } from './PixelArt';
import { playClick } from '../utils/sound';

interface BackCoverPageProps {
  onBackToCover: () => void;
  onPlayAgain: () => void;
}

export const BackCoverPage: React.FC<BackCoverPageProps> = ({ onBackToCover, onPlayAgain }) => {
  return (
    <div className="space-y-6">
      {/* Cảnh pixel hoàng hôn / cây lớn / Trái Đất */}
      <div className="pixel-box bg-[#FFF8E7] p-5 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <p className="font-body text-base font-extrabold text-[#7A2135] leading-relaxed">
            CẢM ƠN BẠN ĐÃ ĐỌC HẾT CUỐN CẨM NANG
          </p>
          <h2 className="font-pixel text-3xl sm:text-4xl font-bold text-[#3A4552] leading-snug">
            Cùng Nhau Sống Xanh
          </h2>
          <p className="font-body text-base font-semibold text-[#475569] max-w-xl mx-auto leading-relaxed">
            Một hành động bỏ rác đúng thùng hôm nay là một hơi thở nhẹ nhõm cho Trái Đất ngày mai.
          </p>
        </div>

        <BackCoverPixelScene />

        <MascotSpeech
          mood="cheer"
          title="Lời nhắn từ Bé Thùng Xanh"
          text="Hẹn gặp bạn ở các thùng rác phân loại tại trường THPT FPT Cần Thơ nhé! Nhớ rủ thêm bạn bè cùng chơi game để nhớ bài thật lâu nha!"
          compact
        />

        {/* Khung Về dự án */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="pixel-box bg-[#CFEFB5] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <PixelIcon id="sprout" size={28} />
              <h3 className="font-pixel text-xl font-bold text-[#3A4552] leading-snug">
                Về Dự Án “{PROJECT_CONFIG.projectName}”
              </h3>
            </div>
            <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">
              {PROJECT_CONFIG.aboutProject}
            </p>
            <p className="font-body text-base font-bold text-[#2F6836] bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3 leading-relaxed">
              Mục tiêu: {PROJECT_CONFIG.goal}
            </p>
            <div className="font-body text-base font-bold text-[#475569] leading-relaxed">
              {PROJECT_CONFIG.groupName} · {PROJECT_CONFIG.className} · {PROJECT_CONFIG.school} ·{' '}
              {PROJECT_CONFIG.subject}
            </div>
          </div>

          {/* Thành viên & GVHD */}
          <div className="pixel-box bg-[#BFE0FF] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <PixelIcon id="medal" size={28} />
              <h3 className="font-pixel text-xl font-bold text-[#3A4552] leading-snug">
                Thành Viên Thực Hiện
              </h3>
            </div>
            <ul className="space-y-2">
              {PROJECT_CONFIG.members.map((m, idx) => (
                <li
                  key={idx}
                  className="bg-[#FFF8E7] border-2 border-[#5B6B7A] px-3 py-2 flex flex-wrap items-center justify-between gap-1 font-body text-base leading-relaxed"
                >
                  <span className="font-bold text-[#3A4552]">{m.name}</span>
                  {m.role && <span className="text-sm font-semibold text-[#556372]">{m.role}</span>}
                </li>
              ))}
            </ul>
            <p className="font-body text-base font-bold text-[#235181] bg-[#FFF8E7] border-2 border-[#5B6B7A] px-3 py-2 leading-relaxed">
              {PROJECT_CONFIG.advisor}
            </p>
          </div>
        </div>

        {/* Liên hệ & Nguồn tham khảo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="pixel-box bg-[#FFE9A8] p-4 space-y-2">
            <h3 className="font-pixel text-xl font-bold text-[#3A4552] leading-snug">
              Liên Hệ & Kênh Dự Án
            </h3>
            <ul className="space-y-1.5 font-body text-base font-semibold text-[#3A4552] leading-relaxed">
              {PROJECT_CONFIG.contact.map((c, idx) => (
                <li key={idx}>
                  <span className="font-extrabold">{c.label}:</span> {c.value}
                </li>
              ))}
            </ul>
          </div>

          <div className="pixel-box bg-[#DCD0FF] p-4 space-y-2">
            <h3 className="font-pixel text-xl font-bold text-[#3A4552] leading-snug">
              Nguồn Tham Khảo
            </h3>
            <ul className="space-y-1.5 font-body text-base font-semibold text-[#3A4552] list-disc pl-5 leading-relaxed">
              {PROJECT_CONFIG.references.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Nút điều hướng cuối sách */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              playClick();
              onBackToCover();
            }}
            className="pixel-btn bg-[#BFEBD7] px-6 py-3 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelArrow direction="replay" size={18} />
            <span>Về bìa trước</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              onPlayAgain();
            }}
            className="pixel-btn bg-[#FFC9D3] px-6 py-3 text-base sm:text-lg whitespace-nowrap"
          >
            <PixelIcon id="gamepad" size={22} />
            <span>Chơi lại</span>
          </button>
        </div>
      </div>
    </div>
  );
};

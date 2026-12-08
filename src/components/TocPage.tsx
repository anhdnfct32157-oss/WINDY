import React from 'react';
import { WHY_SORT_STATS } from '../data/handbookData';
import { MascotSpeech, PixelArrow, PixelIcon, PixelIconId } from './PixelArt';
import { playClick } from '../utils/sound';

export type HandbookChapterId = 1 | 2 | 3 | 4 | 5;

interface TocPageProps {
  onJumpToChapter: (chapter: HandbookChapterId) => void;
  onJumpToPage: (page: 1 | 2 | 3 | 4 | 5) => void;
}

const MENU_ITEMS: Array<{
  id: string;
  label: string;
  desc: string;
  icon: PixelIconId;
  bg: string;
  action: (props: TocPageProps) => void;
}> = [
  {
    id: 'ch-1',
    label: 'Chương 1 · Bốn nhóm rác cơ bản',
    desc: 'Hữu cơ, Tái chế, Còn lại và Nguy hại — nhận biết và cách xử lý chuẩn.',
    icon: 'sprout',
    bg: '#CFEFB5',
    action: (p) => p.onJumpToChapter(1),
  },
  {
    id: 'ch-2',
    label: 'Chương 2 · Tra cứu nhanh 44+ món đồ',
    desc: 'Gõ tên món đồ quen thuộc ở trường và nhà để xem bỏ thùng nào.',
    icon: 'search',
    bg: '#BFE0FF',
    action: (p) => p.onJumpToChapter(2),
  },
  {
    id: 'ch-3',
    label: 'Chương 3 · Những món dễ nhầm lẫn',
    desc: 'So sánh ly trà sữa, hộp pizza dính dầu, túi nilon, gốm vỡ...',
    icon: 'lightbulb',
    bg: '#FFE9A8',
    action: (p) => p.onJumpToChapter(3),
  },
  {
    id: 'ch-4',
    label: 'Chương 4 · Mẹo sống xanh mỗi ngày',
    desc: '6 thói quen nhỏ siêu dễ áp dụng cho học sinh THPT FPT Cần Thơ.',
    icon: 'leaf',
    bg: '#BFEBD7',
    action: (p) => p.onJumpToChapter(4),
  },
  {
    id: 'ch-5',
    label: 'Chương 5 · Thử thách Tiếng nói xanh',
    desc: 'Tick hoàn thành nhiệm vụ xanh để gom sao pixel và mở khóa huy hiệu!',
    icon: 'star',
    bg: '#DCD0FF',
    action: (p) => p.onJumpToChapter(5),
  },
  {
    id: 'game',
    label: 'Trang 4 · Trò chơi: Bỏ rác đúng thùng',
    desc: 'Kéo thả hoặc chạm chọn thùng rác cho 10 đồ vật quen thuộc ở trường học!',
    icon: 'gamepad',
    bg: '#FFC9D3',
    action: (p) => p.onJumpToPage(4),
  },
  {
    id: 'back',
    label: 'Trang 5 · Bìa sau & Về dự án Nhóm 3',
    desc: 'Thông tin thành viên lớp 11K, lời cảm ơn và nguồn tham khảo.',
    icon: 'heart',
    bg: '#FFF8E7',
    action: (p) => p.onJumpToPage(5),
  },
];

export const TocPage: React.FC<TocPageProps> = (props) => {
  return (
    <div className="space-y-7">
      {/* Tiêu đề trang dùng font pixel */}
      <div className="pixel-box bg-[#BFEBD7] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <PixelIcon id="book" size={34} />
          <div>
            <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
              Mục Lục & Giới Thiệu
            </h2>
            <p className="font-body text-base font-semibold text-[#475569] leading-relaxed">
              Chọn một mục bên dưới như menu game để nhảy tới ngay!
            </p>
          </div>
        </div>
      </div>

      {/* Lời chào hướng dẫn sử dụng của linh vật */}
      <MascotSpeech
        mood="happy"
        title="Hướng dẫn dùng cẩm nang"
        text="Cuốn cẩm nang này giúp bạn tra cứu nhanh món rác bỏ vào thùng nào, phân biệt các món hay bị nhầm ở căn-tin, nhận sao thử thách xanh và luyện phản xạ qua mini-game kéo thả!"
      />

      {/* Menu game mục lục — nút & mô tả dùng Nunito >=16px */}
      <section aria-labelledby="toc-heading" className="space-y-3">
        <h3 id="toc-heading" className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552]">
          Menu Chọn Chương
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick();
                item.action(props);
              }}
              style={{ backgroundColor: item.bg }}
              className="pixel-btn justify-start text-left p-4 w-full hover:brightness-[0.98]"
            >
              <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-2 shrink-0">
                <PixelIcon id={item.icon} size={30} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-body text-base font-extrabold text-[#3A4552] leading-snug">
                  {item.label}
                </div>
                <p className="font-body text-base font-semibold text-[#475569] mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <PixelArrow direction="right" size={16} className="text-[#5B6B7A]" />
            </button>
          ))}
        </div>
      </section>

      {/* Vì sao phải phân loại rác? */}
      <section aria-labelledby="why-sort-heading" className="space-y-3">
        <div className="flex items-center gap-2.5">
          <PixelIcon id="earth" size={28} />
          <h3 id="why-sort-heading" className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552]">
            Vì sao phải phân loại rác?
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {WHY_SORT_STATS.map((stat) => (
            <div
              key={stat.id}
              style={{ backgroundColor: stat.bg }}
              className="pixel-box p-4 flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-1.5">
                  <PixelIcon id={stat.icon} size={28} />
                </div>
                <span className="font-pixel text-xl font-bold text-[#3A4552] tabular-nums">
                  {stat.value}
                </span>
              </div>
              <div>
                <h4 className="font-body text-base font-extrabold text-[#3A4552] leading-snug">
                  {stat.title}
                </h4>
                <p className="font-body text-base font-semibold text-[#475569] mt-1 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

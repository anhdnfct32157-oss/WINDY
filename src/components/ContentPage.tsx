import React, { useMemo, useState } from 'react';
import {
  CONFUSING_PAIRS,
  GREEN_CHALLENGES,
  GREEN_TIPS,
  WASTE_GROUPS,
  WASTE_ITEMS,
} from '../data/handbookData';
import {
  BIN_COLORS,
  MascotSpeech,
  PixelArrow,
  PixelBinSprite,
  PixelIcon,
  WasteCategory,
} from './PixelArt';
import { HandbookChapterId } from './TocPage';
import { playClick, playStar } from '../utils/sound';

interface ContentPageProps {
  activeChapter: HandbookChapterId;
  onChangeChapter: (ch: HandbookChapterId) => void;
  completedChallenges: string[];
  onToggleChallenge: (id: string) => void;
  onGoToGame: () => void;
}

function normalizeVietnamese(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

const CHAPTER_TABS: Array<{ id: HandbookChapterId; label: string; shortLabel: string }> = [
  { id: 1, label: 'Chương 1 · 4 Nhóm rác', shortLabel: 'C1: 4 Nhóm' },
  { id: 2, label: 'Chương 2 · Tra cứu nhanh', shortLabel: 'C2: Tra cứu' },
  { id: 3, label: 'Chương 3 · Món dễ nhầm', shortLabel: 'C3: Dễ nhầm' },
  { id: 4, label: 'Chương 4 · Sống xanh', shortLabel: 'C4: Mẹo xanh' },
  { id: 5, label: 'Chương 5 · Thử thách', shortLabel: 'C5: Thử thách' },
];

export const ContentPage: React.FC<ContentPageProps> = ({
  activeChapter,
  onChangeChapter,
  completedChallenges,
  onToggleChallenge,
  onGoToGame,
}) => {
  const [expandedGroups, setExpandedGroups] = useState<Record<WasteCategory, boolean>>({
    organic: true,
    recyclable: true,
    residual: false,
    hazardous: false,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<WasteCategory | 'all'>('all');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = normalizeVietnamese(searchQuery);
    return WASTE_ITEMS.filter((item) => {
      const matchCat = categoryFilter === 'all' || item.category === categoryFilter;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        normalizeVietnamese(item.name).includes(q) ||
        normalizeVietnamese(item.groupTag).includes(q) ||
        normalizeVietnamese(item.tip).includes(q)
      );
    });
  }, [searchQuery, categoryFilter]);

  const toggleGroup = (id: WasteCategory) => {
    playClick();
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const starCount = completedChallenges.length;
  const totalChallenges = GREEN_CHALLENGES.length;
  const earnedBadge =
    starCount >= 6
      ? { title: 'Đại Sứ Tiếng Nói Xanh', bg: '#DCD0FF', desc: 'Xuất sắc! Bạn đã hoàn thành toàn bộ thử thách xanh!' }
      : starCount >= 4
        ? { title: 'Chiến Binh Xanh 11K', bg: '#BFE0FF', desc: 'Quá đỉnh! Chỉ thêm vài bước nữa là đạt cấp Đại Sứ!' }
        : starCount >= 2
          ? { title: 'Mầm Xanh Tập Sự', bg: '#CFEFB5', desc: 'Khởi đầu tuyệt vời! Tiếp tục tích sao mỗi ngày nhé.' }
          : null;

  return (
    <div className="space-y-6">
      {/* Thanh chuyển 5 chương — chữ nút dùng Nunito */}
      <div className="pixel-box bg-[#FFF8E7] p-3">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Các chương nội dung">
          {CHAPTER_TABS.map((tab) => {
            const isActive = activeChapter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playClick();
                  onChangeChapter(tab.id);
                }}
                className={`pixel-btn px-3.5 py-2 text-sm sm:text-base whitespace-nowrap shrink-0 ${
                  isActive ? 'bg-[#FFE9A8]' : 'bg-[#FFF8E7] hover:bg-[#BFEBD7]/50'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================
          CHƯƠNG 1: BỐN NHÓM RÁC
         ========================================================= */}
      {activeChapter === 1 && (
        <section className="space-y-5 animate-pixel-pop">
          <div className="pixel-box bg-[#CFEFB5] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
                Chương 1 · Bốn Nhóm Rác Cơ Bản
              </h2>
              <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
                Bấm vào từng thẻ màu pastel để mở rộng xem hướng dẫn xử lý chi tiết!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WASTE_GROUPS.map((group) => {
              const isOpen = expandedGroups[group.id];
              return (
                <div
                  key={group.id}
                  style={{ backgroundColor: group.bg }}
                  className="pixel-box p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-1.5">
                          <PixelBinSprite category={group.id} isOpen={isOpen} size={52} />
                        </div>
                        <div>
                          <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#3A4552] leading-snug">
                            {group.name}
                          </h3>
                          <p className="font-body text-base font-bold text-[#475569] leading-snug">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        aria-expanded={isOpen}
                        className="pixel-btn bg-[#FFF8E7] px-3 py-1.5 text-sm sm:text-base whitespace-nowrap shrink-0"
                      >
                        <span>{isOpen ? 'Thu gọn' : 'Mở thẻ'}</span>
                        <PixelArrow direction={isOpen ? 'up' : 'down'} size={14} />
                      </button>
                    </div>

                    {/* Ví dụ nhanh */}
                    <div className="mt-3 bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3.5">
                      <p className="font-body text-sm font-extrabold text-[#556372] mb-1">
                        VÍ DỤ QUEN THUỘC:
                      </p>
                      <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">
                        {group.examples.join(' · ')}
                      </p>
                    </div>

                    {/* Chi tiết khi bấm mở thẻ */}
                    {isOpen && (
                      <div className="mt-3 space-y-2.5 animate-pixel-pop">
                        <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-3.5 space-y-1.5">
                          <p className="font-body text-sm font-extrabold text-[#556372]">
                            CÁCH XỬ LÝ CHUẨN:
                          </p>
                          <ul className="list-disc pl-5 space-y-1.5 font-body text-base font-semibold text-[#3A4552] leading-relaxed">
                            {group.howToHandle.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-[#FFF8E7]/90 border-2 border-dashed border-[#5B6B7A] p-3.5 font-body text-base font-bold text-[#3A4552] leading-relaxed">
                          {group.tip}
                        </div>

                        {group.warning && (
                          <div className="bg-[#FFF8E7] border-2 border-[#3A4552] p-3.5 flex items-start gap-2.5">
                            <PixelIcon id="warning" size={24} />
                            <p className="font-body text-base font-bold text-[#7A2135] leading-relaxed">
                              {group.warning}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================
          CHƯƠNG 2: TRA CỨU NHANH (44+ MÓN ĐỒ)
         ========================================================= */}
      {activeChapter === 2 && (
        <section className="space-y-5 animate-pixel-pop">
          <div className="pixel-box bg-[#BFE0FF] px-5 py-4">
            <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
              Chương 2 · Tra Cứu Nhanh ({WASTE_ITEMS.length} Món Đồ)
            </h2>
            <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
              Gõ tên món bạn đang cầm trên tay (ví dụ: vỏ chuối, hộp sữa, pin, ly nhựa...) để biết bỏ thùng nào ngay!
            </p>
          </div>

          {/* Ô tìm kiếm & bộ lọc */}
          <div className="pixel-box bg-[#FFF8E7] p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 flex items-center">
                <div className="absolute left-3 pointer-events-none">
                  <PixelIcon id="search" size={22} />
                </div>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nhập tên món đồ (VD: vỏ chuối, chai nhựa, pin, hộp pizza...)"
                  aria-label="Tìm kiếm vật dụng để phân loại"
                  className="w-full pl-11 pr-4 py-2.5 bg-white border-[3px] border-[#5B6B7A] font-body text-base font-semibold text-[#3A4552] placeholder:text-[#7D8C99] focus:outline-none focus:bg-[#FFFDF6]"
                />
              </div>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setSearchQuery('');
                  }}
                  className="pixel-btn bg-[#FFC9D3] px-4 py-2 text-base whitespace-nowrap shrink-0"
                >
                  Xóa tìm kiếm
                </button>
              )}
            </div>

            {/* Bộ lọc nhóm */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setCategoryFilter('all');
                }}
                className={`pixel-btn px-3.5 py-1.5 text-sm sm:text-base whitespace-nowrap ${
                  categoryFilter === 'all' ? 'bg-[#DCD0FF]' : 'bg-[#FFF8E7]'
                }`}
              >
                Tất cả ({WASTE_ITEMS.length})
              </button>
              {(['organic', 'recyclable', 'residual', 'hazardous'] as WasteCategory[]).map((cat) => {
                const count = WASTE_ITEMS.filter((i) => i.category === cat).length;
                const info = BIN_COLORS[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playClick();
                      setCategoryFilter(cat);
                    }}
                    style={{
                      backgroundColor: categoryFilter === cat ? info.bg : '#FFF8E7',
                    }}
                    className="pixel-btn px-3.5 py-1.5 text-sm sm:text-base whitespace-nowrap"
                  >
                    <PixelIcon id={info.icon} size={18} />
                    <span>
                      {info.shortLabel} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kết quả tra cứu */}
          {filteredItems.length === 0 ? (
            <div className="pixel-box bg-[#FFF8E7] p-6 text-center space-y-3">
              <MascotSpeech
                mood="surprised"
                title="Không tìm thấy món này!"
                text={`Chưa có món nào khớp với từ khóa “${searchQuery}”. Bạn thử gõ từ ngắn hơn như “nhựa”, “giấy”, “pin”, “ly” hoặc chọn lại bộ lọc Tất cả nhé!`}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredItems.map((item) => {
                const bin = BIN_COLORS[item.category];
                const showFact = expandedItemId === item.id;
                return (
                  <div
                    key={item.id}
                    className="pixel-box bg-[#FFF8E7] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-3">
                        <div
                          style={{ backgroundColor: bin.bg }}
                          className="border-2 border-[#5B6B7A] p-2 shrink-0"
                        >
                          <PixelIcon id={item.icon} size={36} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-body text-lg font-extrabold text-[#3A4552] leading-snug">
                            {item.name}
                          </h3>
                          <p className="font-body text-sm font-semibold text-[#556372] mt-0.5 leading-snug">
                            {item.groupTag}
                            {item.isTricky ? ' · Dễ nhầm' : ''}
                          </p>
                        </div>
                      </div>

                      <div
                        style={{ backgroundColor: bin.bg }}
                        className="border-2 border-[#5B6B7A] px-3 py-1.5 flex items-center gap-2"
                      >
                        <PixelIcon id={bin.icon} size={18} />
                        <span className="font-body text-base font-extrabold text-[#3A4552] leading-snug">
                          Bỏ vào: {bin.label}
                        </span>
                      </div>

                      <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">
                        {item.tip}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setExpandedItemId(showFact ? null : item.id);
                      }}
                      className="pixel-btn bg-[#FFE9A8]/70 px-3 py-2 text-sm sm:text-base justify-between w-full"
                    >
                      <span>{showFact ? 'Ẩn “Bạn có biết?”' : 'Xem “Bạn có biết?”'}</span>
                      <PixelArrow direction={showFact ? 'up' : 'down'} size={14} />
                    </button>

                    {showFact && (
                      <div className="bg-[#FFFDF7] border-2 border-dashed border-[#5B6B7A] p-3 font-body text-base font-semibold text-[#475569] leading-relaxed animate-pixel-pop">
                        {item.funFact}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* =========================================================
          CHƯƠNG 3: NHỮNG MÓN DỄ NHẦM
         ========================================================= */}
      {activeChapter === 3 && (
        <section className="space-y-5 animate-pixel-pop">
          <div className="pixel-box bg-[#FFE9A8] px-5 py-4">
            <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
              Chương 3 · Những Món Cực Dễ Nhầm
            </h2>
            <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
              Đừng để “cú lừa” thị giác đánh bại! Nắm vững 4 cặp so sánh này là bạn thắng chắc chế độ Thử thách.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONFUSING_PAIRS.map((pair) => (
              <div key={pair.id} className="pixel-box bg-[#FFF8E7] p-4 sm:p-5 space-y-3">
                <h3 className="font-body text-lg sm:text-xl font-extrabold text-[#3A4552] leading-snug">
                  {pair.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-[#FFC9D3]/60 border-2 border-[#5B6B7A] p-3.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <PixelIcon id="cross" size={20} />
                      <span className="font-body text-base font-extrabold text-[#7A2135]">Dễ nhầm</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <PixelIcon id={pair.iconA} size={32} />
                      <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">
                        {pair.wrongMyth}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#CFEFB5]/75 border-2 border-[#5B6B7A] p-3.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <PixelIcon id="check" size={20} />
                      <span className="font-body text-base font-extrabold text-[#2F6836]">Cách đúng</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <PixelIcon id={pair.iconB} size={32} />
                      <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">
                        {pair.rightTruth}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#BFE0FF]/60 border-2 border-dashed border-[#5B6B7A] px-3.5 py-2.5 flex items-center gap-2.5 font-body text-base font-bold text-[#235181] leading-relaxed">
                  <PixelIcon id="lightbulb" size={20} />
                  <span>Quy tắc vàng: {pair.rule}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================
          CHƯƠNG 4: MẸO SỐNG XANH MỖI NGÀY
         ========================================================= */}
      {activeChapter === 4 && (
        <section className="space-y-5 animate-pixel-pop">
          <div className="pixel-box bg-[#BFEBD7] px-5 py-4">
            <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
              Chương 4 · Mẹo Sống Xanh Mỗi Ngày
            </h2>
            <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
              Phân loại rác tốt rồi, giảm bớt rác ngay từ đầu còn tuyệt vời hơn nữa!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GREEN_TIPS.map((tip) => (
              <div
                key={tip.id}
                style={{ backgroundColor: tip.bg }}
                className="pixel-box p-4 sm:p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-2">
                    <PixelIcon id={tip.icon} size={32} />
                  </div>
                  <h3 className="font-body text-lg font-extrabold text-[#3A4552] leading-snug">
                    {tip.title}
                  </h3>
                </div>
                <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed bg-[#FFF8E7]/85 border-2 border-[#5B6B7A] p-3.5 flex-1">
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================
          CHƯƠNG 5: THỬ THÁCH TIẾNG NÓI XANH
         ========================================================= */}
      {activeChapter === 5 && (
        <section className="space-y-5 animate-pixel-pop">
          <div className="pixel-box bg-[#DCD0FF] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-[#3A4552] leading-snug">
                Chương 5 · Thử Thách Tiếng Nói Xanh
              </h2>
              <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed mt-1">
                Tick vào những nhiệm vụ bạn đã làm được hôm nay để nhận sao pixel và mở khóa huy hiệu!
              </p>
            </div>
            <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] px-4 py-2 flex items-center gap-2">
              <PixelIcon id="star" size={24} />
              <span className="font-pixel text-xl font-bold text-[#3A4552] tabular-nums">
                {starCount} / {totalChallenges} Sao
              </span>
            </div>
          </div>

          <MascotSpeech
            mood={starCount >= 4 ? 'cheer' : starCount >= 1 ? 'happy' : 'surprised'}
            title="Bảng huy hiệu thử thách"
            text={
              earnedBadge
                ? `Bạn đang sở hữu huy hiệu “${earnedBadge.title}”! ${earnedBadge.desc}`
                : 'Hãy hoàn thành ít nhất 2 nhiệm vụ bên dưới để mở khóa huy hiệu “Mầm Xanh Tập Sự” đầu tiên nhé!'
            }
            compact
          />

          {earnedBadge && (
            <div
              style={{ backgroundColor: earnedBadge.bg }}
              className="pixel-box p-4 flex flex-wrap items-center justify-between gap-4 animate-pixel-pop"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#FFF8E7] border-2 border-[#5B6B7A] p-2">
                  <PixelIcon id="medal" size={38} />
                </div>
                <div>
                  <p className="font-body text-sm font-extrabold text-[#556372]">
                    HUY HIỆU ĐÃ MỞ KHÓA
                  </p>
                  <h3 className="font-pixel text-2xl font-bold text-[#3A4552] leading-snug">
                    {earnedBadge.title}
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: starCount }).map((_, idx) => (
                  <PixelIcon key={idx} id="star" size={22} />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {GREEN_CHALLENGES.map((task) => {
              const checked = completedChallenges.includes(task.id);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => {
                    if (!checked) {
                      playStar();
                    } else {
                      playClick();
                    }
                    onToggleChallenge(task.id);
                  }}
                  aria-pressed={checked}
                  className={`pixel-btn justify-start text-left p-4 w-full ${
                    checked ? 'bg-[#CFEFB5]' : 'bg-[#FFF8E7]'
                  }`}
                >
                  <div
                    className={`w-8 h-8 border-[3px] border-[#5B6B7A] flex items-center justify-center shrink-0 ${
                      checked ? 'bg-[#FFE9A8]' : 'bg-white'
                    }`}
                  >
                    {checked && <PixelIcon id="check" size={22} />}
                  </div>

                  <div className="bg-white border-2 border-[#5B6B7A] p-1.5 shrink-0">
                    <PixelIcon id={task.icon} size={28} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="font-body text-base font-extrabold text-[#3A4552] leading-snug">
                      {task.title}
                    </div>
                    <p className="font-body text-base font-semibold text-[#475569] mt-0.5 leading-relaxed">
                      {task.detail}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <PixelIcon
                      id="star"
                      size={24}
                      className={checked ? 'opacity-100' : 'opacity-25'}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Thanh chuyển chương nhanh phía dưới */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-dashed border-[#5B6B7A]/40">
        <button
          type="button"
          disabled={activeChapter === 1}
          onClick={() => {
            playClick();
            if (activeChapter > 1) onChangeChapter((activeChapter - 1) as HandbookChapterId);
          }}
          className="pixel-btn bg-[#FFF8E7] px-4 py-2 text-base whitespace-nowrap"
        >
          <PixelArrow direction="left" size={16} />
          <span>Chương trước</span>
        </button>

        {activeChapter < 5 ? (
          <button
            type="button"
            onClick={() => {
              playClick();
              onChangeChapter((activeChapter + 1) as HandbookChapterId);
            }}
            className="pixel-btn bg-[#BFEBD7] px-5 py-2 text-base whitespace-nowrap"
          >
            <span>Chương tiếp theo</span>
            <PixelArrow direction="right" size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              playClick();
              onGoToGame();
            }}
            className="pixel-btn bg-[#FFC9D3] px-5 py-2 text-base whitespace-nowrap"
          >
            <PixelIcon id="gamepad" size={20} />
            <span>Thử sức với Trò chơi</span>
            <PixelArrow direction="right" size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

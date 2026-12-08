import { PixelIconId, WasteCategory } from '../components/PixelArt';

/**
 * =========================================================
 * CẤU HÌNH THÔNG TIN DỰ ÁN (NHÓM 3 DỄ DÀNG CHỈNH SỬA TẠI ĐÂY)
 * =========================================================
 */
export const PROJECT_CONFIG = {
  handbookTitle: 'CẨM NANG PHÂN LOẠI RÁC',
  projectName: 'TIẾNG NÓI XANH',
  slogan: 'Tiếng nói xanh – Phân loại đúng, Trái Đất vui!',
  school: 'Trường THPT FPT Cần Thơ',
  className: 'Lớp 11K',
  groupName: 'Nhóm 3',
  subject: 'Môn Project X3',
  schoolYear: 'Năm học 2026–2027',
  aboutProject:
    '“Tiếng nói xanh” là dự án truyền thông học đường do Nhóm 3 (Lớp 11K, THPT FPT Cần Thơ) thực hiện nhằm giúp học sinh hiểu đúng và hình thành thói quen phân loại rác tại nguồn một cách nhẹ nhàng, thú vị mỗi ngày.',
  goal: 'Biến việc phân loại rác từ chuyện “ngại làm” thành phản xạ tự nhiên tại lớp học, căn-tin và gia đình.',
  // Nhóm có thể thay họ tên các thành viên và GVHD ở mảng dưới đây
  members: [
    { name: 'Đoàn Ngọc Anh - Nhóm trưởng' },
    { name: 'Nguyễn Hoàng Ngân' },
    { name: 'Nguyễn Uyên Thanh' },
    { name: 'Nguyễn Thị Kim Đặng' },
    { name: 'Huỳnh Tấn Hiển' },
    { name: 'Huỳnh Võ Ngân Khánh' },
  ] as Array<{ name: string; role?: string }>,
  advisor: 'Giáo viên hướng dẫn: Phạm Thị Diễm Quỳnh',
  contact: [
    { label: 'Fanpage / Kênh dự án', value: '@TiengNoiXanh.11K.FPTCanTho' },
    { label: 'Email liên hệ', value: 'tiengnoixanh.nhom3.11k@example.edu.vn' },
  ],
  references: [
    'Luật Bảo vệ Môi trường 2020 (Quy định phân loại chất thải rắn sinh hoạt tại nguồn).',
    'Hướng dẫn kỹ thuật phân loại chất thải rắn sinh hoạt — Bộ Tài nguyên & Môi trường.',
    'Tài liệu khảo sát thói quen phân loại rác học đường của Nhóm 3 — Lớp 11K.',
  ],
};

/**
 * =========================================================
 * SỐ LIỆU VÌ SAO PHẢI PHÂN LOẠI RÁC (TRANG 2)
 * =========================================================
 */
export const WHY_SORT_STATS: Array<{
  id: string;
  icon: PixelIconId;
  value: string;
  title: string;
  desc: string;
  bg: string;
}> = [
  {
    id: 'plastic-time',
    icon: 'plasticBottle',
    value: '450+ năm',
    title: 'Tuổi thọ chai nhựa',
    desc: 'Một chai nhựa bỏ bừa bãi mất hàng trăm năm mới phân hủy thành vi nhựa.',
    bg: '#BFE0FF',
  },
  {
    id: 'landfill-cut',
    icon: 'sprout',
    value: '50% - 60%',
    title: 'Rác là hữu cơ',
    desc: 'Hơn một nửa rác sinh hoạt là đồ ăn thừa, lá cây — có thể ủ thành phân bón cực tốt.',
    bg: '#CFEFB5',
  },
  {
    id: 'paper-save',
    icon: 'book',
    value: '17 cây xanh',
    title: 'Được cứu sống',
    desc: 'Mỗi tấn giấy vụn được tái chế giúp giữ lại khoảng 17 cây trưởng thành và tiết kiệm nước.',
    bg: '#FFE9A8',
  },
  {
    id: 'battery-risk',
    icon: 'battery',
    value: '1 viên pin',
    title: 'Cảnh báo đất & nước',
    desc: 'Kim loại nặng từ 1 viên pin rò rỉ có thể làm ô nhiễm hàng trăm lít nước ngầm.',
    bg: '#FFC9D3',
  },
];

/**
 * =========================================================
 * CHƯƠNG 1: BỐN NHÓM RÁC CHUẨN
 * =========================================================
 */
export interface WasteGroupInfo {
  id: WasteCategory;
  name: string;
  subtitle: string;
  bg: string;
  badgeBg: string;
  icon: PixelIconId;
  examples: string[];
  howToHandle: string[];
  tip: string;
  warning?: string;
}

export const WASTE_GROUPS: WasteGroupInfo[] = [
  {
    id: 'organic',
    name: '1. Rác hữu cơ',
    subtitle: 'Dễ phân hủy tự nhiên',
    bg: '#CFEFB5',
    badgeBg: '#A6DF7E',
    icon: 'sprout',
    examples: ['Thức ăn thừa, cơm canh', 'Vỏ trái cây, rau củ', 'Bã cà phê, túi lọc trà', 'Lá cây rụng, hoa héo'],
    howToHandle: [
      'Chắt bớt nước thừa trước khi bỏ vào thùng để tránh mùi hôi.',
      'Không bỏ kèm bao nilon hoặc muỗng nhựa vào chung túi rác hữu cơ.',
      'Tại nhà hoặc vườn trường, có thể ủ compost làm phân bón cho cây xanh.',
    ],
    tip: 'Mẹo 11K: Vỏ chuối và bã cà phê sau khi ủ là “vitamin” cực xịn cho bồn hoa sân trường!',
  },
  {
    id: 'recyclable',
    name: '2. Rác tái chế',
    subtitle: 'Có thể tái sinh thành đồ mới',
    bg: '#BFE0FF',
    badgeBg: '#8FC4FA',
    icon: 'plasticBottle',
    examples: ['Chai nhựa, ly nhựa sạch', 'Lon nhôm, hộp thiếc', 'Giấy vở cũ, bìa carton', 'Vỏ hộp sữa, chai thủy tinh nguyên'],
    howToHandle: [
      'Đổ hết nước còn sót lại và tráng sơ nếu có đường hoặc sữa.',
      'Để ráo nước để không làm ẩm mốc giấy và carton xung quanh.',
      'Ép dẹp chai nhựa, lon nhôm, gấp gọn hộp sữa và thùng carton để tiết kiệm chỗ.',
    ],
    tip: 'Mẹo 11K: Xoay nhẹ vỏ chai nhựa rỗng rồi vặn nắp lại — thùng rác chứa được gấp đôi luôn!',
  },
  {
    id: 'residual',
    name: '3. Rác còn lại',
    subtitle: 'Khó tái chế & không phân hủy sinh học',
    bg: '#FFE9A8',
    badgeBg: '#F8D46B',
    icon: 'tissue',
    examples: ['Túi nilon dính dầu mỡ', 'Hộp xốp đựng cơm', 'Khăn giấy đã dùng, tã giấy', 'Đồ gốm sứ vỡ, bút bi hết mực'],
    howToHandle: [
      'Gói gọn các vật sắc nhọn như mảnh sành, thủy tinh vỡ bằng giấy báo trước khi bỏ.',
      'Gấp gọn hộp xốp, vỏ bánh snack để giảm thể tích túi rác.',
      'Hạn chế phát sinh nhóm rác này bằng cách mang hộp cơm và bình nước riêng.',
    ],
    tip: 'Mẹo 11K: Giấy ăn hay hộp pizza thấm dầu mỡ không tái chế được nữa — nhớ cho vào thùng Còn lại nhé!',
  },
  {
    id: 'hazardous',
    name: '4. Rác nguy hại',
    subtitle: 'Chứa chất độc hại, cần thu gom riêng',
    bg: '#FFC9D3',
    badgeBg: '#FFA2B4',
    icon: 'warning',
    examples: ['Pin tiểu, pin đồng hồ, pin sạc', 'Bóng đèn huỳnh quang/compact', 'Thuốc hết hạn, nhiệt kế thủy ngân', 'Bình xịt hóa chất, lọ sơn, linh kiện điện tử'],
    howToHandle: [
      'Tuyệt đối KHÔNG vứt chung vào thùng rác sinh hoạt hằng ngày.',
      'Bọc kín hoặc cho vào hộp khô ráo riêng (dán băng keo 2 đầu pin cũ để tránh chập cháy).',
      'Mang đến điểm thu hồi pin cũ của trường, siêu thị hoặc đơn vị thu gom rác nguy hại.',
    ],
    tip: 'Mẹo 11K: Gom pin hết năng lượng vào một hũ nhựa cũ ở góc lớp rồi cuối tháng mang đi nộp một lượt!',
    warning: 'CẢNH BÁO: Không đập vỡ bóng đèn huỳnh quang hay cạy mở pin vì có chứa thủy ngân và kim loại nặng.',
  },
];

/**
 * =========================================================
 * NGÂN HÀNG 44 VẬT DỤNG QUEN THUỘC VỚI HỌC SINH THPT
 * Nhóm 3 có thể thêm/sửa từng món ngay trong mảng này.
 * Mỗi món gồm: tên, icon pixel, thùng đúng, gợi ý nhẹ, giải thích, "bạn có biết".
 * =========================================================
 */
export interface WasteItem {
  id: string;
  name: string;
  icon: PixelIconId;
  category: WasteCategory;
  groupTag: 'Đồ ăn uống' | 'Đồ học tập' | 'Đồ gia đình' | 'Điện tử & Hóa chất';
  tip: string;
  hint: string;
  explanation: string;
  funFact: string;
  isTricky?: boolean;
}

export const WASTE_ITEMS: WasteItem[] = [
  // === 1. RÁC HỮU CƠ (12 món) ===
  {
    id: 'banana-peel',
    name: 'Vỏ chuối',
    icon: 'banana',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Bỏ thẳng vào thùng hữu cơ hoặc ủ làm phân bón.',
    hint: 'Món này là phần tự nhiên của trái cây, vi sinh vật phân hủy rất nhanh!',
    explanation: 'Vỏ chuối là thực vật tự nhiên, dễ phân hủy sinh học nên thuộc nhóm rác hữu cơ.',
    funFact: 'Vỏ chuối chứa rất nhiều kali giúp cây ra hoa khỏe hơn khi được ủ thành phân compost.',
  },
  {
    id: 'apple-core',
    name: 'Lõi táo ăn dở',
    icon: 'apple',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Thả vào thùng hữu cơ, nhớ bỏ tem dán nhựa nhỏ trên quả (nếu có).',
    hint: 'Đây là phần còn lại của hoa quả tươi sau giờ ra chơi.',
    explanation: 'Lõi táo và hạt táo phân hủy tự nhiên nhanh chóng trong đất.',
    funFact: 'Một lõi táo chỉ mất khoảng 2 tháng để phân hủy ngoài tự nhiên, nhanh hơn chai nhựa tới hàng nghìn lần!',
  },
  {
    id: 'fish-bone',
    name: 'Xương cá & thức ăn thừa',
    icon: 'fishbone',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Chắt ráo nước canh rồi bỏ vào thùng hữu cơ.',
    hint: 'Phần thừa từ bữa ăn trưa có nguồn gốc từ động vật hoặc thực vật.',
    explanation: 'Xương cá và thức ăn thừa thuộc nhóm hữu cơ dễ phân hủy.',
    funFact: 'Chắt bớt nước trước khi bỏ giúp thùng rác không bị rỉ nước và hạn chế mùi khó chịu.',
  },
  {
    id: 'leftover-rice',
    name: 'Cơm thừa',
    icon: 'rice',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Đổ cơm thừa vào thùng hữu cơ, tách riêng khỏi hộp xốp hoặc túi nilon.',
    hint: 'Hạt gạo nấu chín là thực phẩm tự nhiên 100%, không phải bao bì.',
    explanation: 'Cơm thừa là chất hữu cơ dễ phân hủy, không bỏ chung với hộp xốp nhé!',
    funFact: 'Lấy vừa đủ sức ăn ở căn-tin là cách tiết kiệm và giảm rác hữu cơ hiệu quả nhất.',
  },
  {
    id: 'coffee-grounds',
    name: 'Bã cà phê',
    icon: 'coffee',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Có thể phơi khô để khử mùi tủ lạnh rồi bỏ vào thùng hữu cơ.',
    hint: 'Đây là phần xác hạt thực vật còn lại sau khi pha đồ uống.',
    explanation: 'Bã cà phê giàu đạm tự nhiên, rất thân thiện để ủ phân hữu cơ.',
    funFact: 'Nhiều quán cà phê hiện nay tặng bã cà phê miễn phí cho học sinh về trồng cây!',
  },
  {
    id: 'tea-bag',
    name: 'Túi lọc trà giấy',
    icon: 'teabag',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Tháo ghim bấm kim loại (nếu có) trước khi bỏ bã trà vào thùng hữu cơ.',
    hint: 'Bên trong túi lọc là lá trà khô tự nhiên.',
    explanation: 'Lá trà và túi giấy lọc tự nhiên thuộc rác hữu cơ (nếu túi bằng sợi nilon thì tách lá trà ra).',
    funFact: 'Bã trà ẩm đặt dưới gốc cây giúp giữ ẩm cho đất cực tốt.',
  },
  {
    id: 'dry-leaves',
    name: 'Lá cây rụng',
    icon: 'leaves',
    category: 'organic',
    groupTag: 'Đồ gia đình',
    tip: 'Gom vào thùng hữu cơ hoặc gốc cây để tạo lớp mùn tự nhiên.',
    hint: 'Thứ rơi đầy sân trường mỗi mùa gió — hoàn toàn từ cây xanh.',
    explanation: 'Lá cây rụng và cành nhỏ là chất thải thực vật, phân hủy thành mùn đất.',
    funFact: 'Đốt lá cây gây khói bụi mịn PM2.5; ủ lá thành phân xanh an toàn hơn nhiều!',
  },
  {
    id: 'eggshell',
    name: 'Vỏ trứng',
    icon: 'eggshell',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Bóp vụn nhẹ rồi bỏ vào thùng hữu cơ hoặc trộn vào đất trồng cây.',
    hint: 'Món này hay xuất hiện trong bữa sáng bánh mì ốp la và giàu canxi tự nhiên.',
    explanation: 'Vỏ trứng có nguồn gốc hữu cơ tự nhiên và bổ sung canxi khi ủ đất.',
    funFact: 'Rắc vỏ trứng bóp vụn quanh chậu cây còn giúp đuổi ốc sên tự nhiên nữa đấy!',
  },
  {
    id: 'watermelon-rind',
    name: 'Vỏ dưa hấu',
    icon: 'watermelon',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Cắt nhỏ nếu miếng quá to rồi cho vào thùng hữu cơ.',
    hint: 'Phần vỏ xanh mát của trái cây mùa hè.',
    explanation: 'Vỏ dưa hấu chứa nhiều nước và chất xơ thực vật, phân hủy rất nhanh.',
    funFact: 'Vỏ dưa hấu thái nhỏ giúp quá trình ủ phân compost diễn ra nhanh hơn gấp đôi.',
  },
  {
    id: 'stale-bread',
    name: 'Bánh mì thừa',
    icon: 'bread',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Gỡ bỏ túi giấy/nilon bọc ngoài rồi bỏ phần bánh vào thùng hữu cơ.',
    hint: 'Làm từ bột mì tự nhiên, dễ phân hủy (nhớ bỏ túi bọc ngoài ra nhé).',
    explanation: 'Bánh mì làm từ tinh bột thực vật nên thuộc nhóm rác hữu cơ.',
    funFact: 'Không nên ném bánh mì mốc xuống ao hồ vì có thể làm mất cân bằng hệ sinh thái nước.',
  },
  {
    id: 'coconut-shell',
    name: 'Vỏ dừa tươi (xơ dừa)',
    icon: 'coconut',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Đổ hết nước, tách ống hút nhựa ra rồi bỏ vào thùng hữu cơ.',
    hint: 'Đặc sản giải khát quen thuộc ở miền Tây sông nước!',
    explanation: 'Vỏ và xơ dừa là vật liệu thực vật tự nhiên, có thể ủ làm giá thể trồng lan, trồng rau.',
    funFact: 'Xơ dừa Cần Thơ thường được tái sử dụng làm mụn dừa siêu tơi xốp cho nông nghiệp.',
  },
  {
    id: 'corn-cob',
    name: 'Lõi bắp (ngô) luộc',
    icon: 'cornCob',
    category: 'organic',
    groupTag: 'Đồ ăn uống',
    tip: 'Cho vào thùng hữu cơ sau khi gỡ túi bọc.',
    hint: 'Phần lõi còn lại sau khi ăn bắp luộc.',
    explanation: 'Lõi và vỏ bắp là rác thực vật hữu cơ hoàn toàn tự nhiên.',
    funFact: 'Lõi bắp khô còn được nghiên cứu làm vật liệu sinh học hút dầu thân thiện môi trường.',
  },

  // === 2. RÁC TÁI CHẾ (11 món) ===
  {
    id: 'plastic-bottle',
    name: 'Chai nước suối nhựa',
    icon: 'plasticBottle',
    category: 'recyclable',
    groupTag: 'Đồ ăn uống',
    tip: 'Đổ hết nước, bóp dẹp chai và vặn nắp lại trước khi bỏ thùng tái chế.',
    hint: 'Làm bằng nhựa PET trong suốt, có thể tái chế thành sợi vải hoặc chai mới.',
    explanation: 'Chai nhựa sạch là nguồn nguyên liệu tái chế phổ biến và giá trị cao.',
    funFact: 'Tái chế 10 chai nhựa PET có thể tạo ra đủ sợi để dệt 1 chiếc áo thun thể thao!',
  },
  {
    id: 'aluminum-can',
    name: 'Lon nước ngọt nhôm',
    icon: 'can',
    category: 'recyclable',
    groupTag: 'Đồ ăn uống',
    tip: 'Tráng sơ nước thừa, dẫm/bóp nhẹ cho dẹp rồi bỏ thùng tái chế.',
    hint: 'Kim loại nhẹ có thể nấu chảy và tái chế gần như vô hạn lần.',
    explanation: 'Lon nhôm thuộc nhóm rác tái chế kim loại, tiết kiệm rất nhiều năng lượng khi tái chế.',
    funFact: 'Tái chế 1 lon nhôm tiết kiệm lượng điện đủ để bật TV xem liên tục khoảng 3 giờ!',
  },
  {
    id: 'cardboard-box',
    name: 'Thùng giấy carton sạch',
    icon: 'cardboard',
    category: 'recyclable',
    groupTag: 'Đồ gia đình',
    tip: 'Gỡ băng keo nhựa (nếu nhiều), gấp phẳng thùng trước khi bỏ vào thùng tái chế.',
    hint: 'Hộp giao hàng bằng bìa cứng khô ráo, không dính dầu mỡ.',
    explanation: 'Bìa carton khô sạch tái chế thành giấy mới rất dễ dàng.',
    funFact: 'Giấy carton có thể tái chế 5–7 lần trước khi sợi cellulose trở nên quá ngắn.',
  },
  {
    id: 'milk-carton',
    name: 'Vỏ hộp sữa giấy',
    icon: 'milkCarton',
    category: 'recyclable',
    groupTag: 'Đồ ăn uống',
    tip: 'Mở 4 góc tai hộp, súc sạch sữa thừa, ép dẹp rồi bỏ thùng tái chế.',
    hint: 'Món quen thuộc giờ ra chơi — chỉ cần súc sạch và gấp dẹp là tái chế được!',
    explanation: 'Vỏ hộp sữa giấy gồm giấy, nhôm và nhựa mỏng — các nhà máy chuyên dụng tái chế thành tấm lợp, giấy carton.',
    funFact: 'Nếu không súc sạch sữa thừa, hộp sẽ bốc mùi và làm hỏng cả mẻ giấy tái chế bên cạnh.',
    isTricky: true,
  },
  {
    id: 'glass-bottle',
    name: 'Chai thủy tinh nguyên vẹn',
    icon: 'glassBottle',
    category: 'recyclable',
    groupTag: 'Đồ ăn uống',
    tip: 'Rửa sạch bên trong, tránh làm vỡ rồi bỏ vào thùng tái chế.',
    hint: 'Vật liệu trong suốt cứng cáp, nấu chảy tái chế được 100% khi còn nguyên hoặc phân loại đúng.',
    explanation: 'Chai lọ thủy tinh sạch nguyên vẹn là rác tái chế cực bền vững.',
    funFact: 'Thủy tinh có thể tái chế mãi mãi mà không hề bị giảm chất lượng!',
    isTricky: true,
  },
  {
    id: 'old-notebook',
    name: 'Sách vở & giấy nháp cũ',
    icon: 'notebook',
    category: 'recyclable',
    groupTag: 'Đồ học tập',
    tip: 'Gỡ gáy lò xo kim loại/nhựa (nếu có) và giữ giấy khô ráo.',
    hint: 'Cuối học kỳ tủ bàn lớp 11K có rất nhiều món này!',
    explanation: 'Giấy vở, tài liệu ôn tập không còn dùng là rác tái chế hạng nhất.',
    funFact: 'Dùng hết cả 2 mặt giấy nháp trước khi bỏ tái chế giúp giảm một nửa lượng giấy tiêu thụ.',
  },
  {
    id: 'clean-plastic-cup',
    name: 'Ly nhựa trà sữa (đã rửa sạch)',
    icon: 'plasticCup',
    category: 'recyclable',
    groupTag: 'Đồ ăn uống',
    tip: 'Đổ hết đá/trân châu vào hữu cơ, tráng sạch ly rồi mới bỏ vào thùng tái chế.',
    hint: 'Ly nhựa PP/PET sau khi đã làm sạch hoàn toàn, không còn nước ngọt dính bên trong.',
    explanation: 'Ly nhựa sạch khô tái chế được! (Còn nếu vẫn dính đầy trà sữa thì làm bẩn cả thùng tái chế đó).',
    funFact: 'Chỉ mất 10 giây tráng ly tại bồn rửa là bạn đã biến “rác bẩn” thành “tài nguyên tái chế”.',
    isTricky: true,
  },
  {
    id: 'yogurt-cup',
    name: 'Hũ sữa chua nhựa đã tráng sạch',
    icon: 'yogurtCup',
    category: 'recyclable',
    groupTag: 'Đồ ăn uống',
    tip: 'Rửa sạch phần sữa chua bám trên thành hũ và để ráo trước khi bỏ tái chế.',
    hint: 'Hộp nhựa nhỏ tráng miệng — nhớ làm sạch trước khi phân loại nhé.',
    explanation: 'Nhựa PP của hũ sữa chua sạch có thể tái chế thành chậu cây hoặc đồ gia dụng.',
    funFact: 'Bạn còn có thể rửa sạch hũ sữa chua để gieo hạt mầm cho góc xanh lớp học!',
  },
  {
    id: 'metal-spoon',
    name: 'Muỗng / đồ dùng inox hỏng',
    icon: 'metalSpoon',
    category: 'recyclable',
    groupTag: 'Đồ gia đình',
    tip: 'Rửa sạch thức ăn bám trên bề mặt và bỏ vào khu vực tái chế kim loại.',
    hint: 'Làm từ hợp kim thép/nhôm, không rỉ nát như rác hữu cơ.',
    explanation: 'Kim loại như sắt, inox, nhôm đều thu hồi tái chế được.',
    funFact: 'Tái chế kim loại giảm đến 75% lượng khí thải so với khai thác quặng mới.',
  },
  {
    id: 'old-newspaper',
    name: 'Báo cũ & tờ rơi sạch',
    icon: 'newspaper',
    category: 'recyclable',
    groupTag: 'Đồ học tập',
    tip: 'Xếp phẳng, giữ khô và tránh dính dầu mỡ.',
    hint: 'Ấn phẩm giấy in không cán màng nilon.',
    explanation: 'Giấy báo sạch dễ dàng xử lý tách mực để tái chế thành giấy mới.',
    funFact: 'Báo cũ còn rất hữu ích để gói mảnh sành vỡ khi bỏ rác còn lại!',
  },
  {
    id: 'shampoo-bottle',
    name: 'Chai dầu gội / sữa tắm rỗng',
    icon: 'shampooBottle',
    category: 'recyclable',
    groupTag: 'Đồ gia đình',
    tip: 'Dùng hết hoặc súc bọt bên trong, để ráo rồi bỏ thùng tái chế.',
    hint: 'Thường làm từ nhựa HDPE dày dặn (số 2), rất dễ tái chế.',
    explanation: 'Vỏ chai nhựa HDPE sạch là nguồn nhựa tái chế rất được ưa chuộng.',
    funFact: 'Nhựa HDPE tái chế thường biến thành ghế công viên, ống nhựa hoặc hộp đựng đồ.',
  },

  // === 3. RÁC CÒN LẠI (13 món) ===
  {
    id: 'dirty-plastic-bag',
    name: 'Túi nilon dính dầu mỡ',
    icon: 'dirtyBag',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Buộc gọn và bỏ vào thùng rác còn lại vì không thể tái chế sạch được.',
    hint: 'Túi nilon mỏng đã bám bẩn thức ăn hoặc dầu mỡ.',
    explanation: 'Túi nilon bẩn dính dầu mỡ tốn rất nhiều nước/hóa chất để tẩy nên thường không tái chế được.',
    funFact: 'Mang túi vải đi chợ/mua đồ ăn vặt giúp cắt giảm hàng trăm túi nilon mỗi năm.',
    isTricky: true,
  },
  {
    id: 'used-tissue',
    name: 'Khăn giấy đã sử dụng',
    icon: 'tissue',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Bỏ vào thùng rác còn lại (không bỏ vào thùng tái chế giấy nhé!).',
    hint: 'Dù làm từ giấy nhưng đã thấm bẩn/vi khuẩn và sợi giấy quá ngắn.',
    explanation: 'Khăn giấy ướt/giấy ăn đã dùng có sợi giấy rất ngắn và bám bẩn nên không tái chế được.',
    funFact: 'Nhiều bạn hay nhầm khăn giấy vào thùng giấy tái chế — nhớ tách riêng nha!',
    isTricky: true,
  },
  {
    id: 'diaper',
    name: 'Tã giấy / băng vệ sinh',
    icon: 'diaper',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Cuộn gọn, bọc kín trước khi bỏ vào thùng rác còn lại.',
    hint: 'Sản phẩm vệ sinh cá nhân dùng một lần có lớp hạt thấm hút nhựa.',
    explanation: 'Chứa hỗn hợp bông, nhựa siêu thấm và chất thải vệ sinh nên xếp vào rác còn lại.',
    funFact: 'Gói gọn giúp đảm bảo vệ sinh chung cho người thu gom rác.',
  },
  {
    id: 'broken-ceramic',
    name: 'Chén đĩa gốm sứ vỡ',
    icon: 'brokenCeramic',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Gói nhiều lớp giấy báo hoặc bìa carton, ghi chú bên ngoài rồi bỏ thùng còn lại.',
    hint: 'Không phải thủy tinh tái chế — gốm sứ có nhiệt độ nung khác hẳn.',
    explanation: 'Đồ sành sứ vỡ không nấu chảy chung với thủy tinh tái chế được, nên thuộc rác còn lại.',
    funFact: 'Bọc kín đồ sắc nhọn là cách bạn bảo vệ đôi tay của cô chú công nhân vệ sinh!',
    isTricky: true,
  },
  {
    id: 'greasy-pizza-box',
    name: 'Đế hộp bánh pizza dính dầu',
    icon: 'pizzaBox',
    category: 'residual',
    groupTag: 'Đồ ăn uống',
    tip: 'Xé riêng phần nắp sạch (bỏ tái chế), còn phần đế thấm dầu bỏ thùng còn lại.',
    hint: 'Bìa carton nhưng đã ngấm đẫm dầu mỡ và phô mai.',
    explanation: 'Dầu mỡ ngấm vào sợi giấy làm hỏng quá trình nghiền bột giấy tái chế.',
    funFact: 'Mẹo hay: Chỉ cần xé nắp hộp sạch để tái chế, phần đế dính dầu mới cho vào rác còn lại!',
    isTricky: true,
  },
  {
    id: 'styrofoam-box',
    name: 'Hộp xốp đựng cơm',
    icon: 'styrofoam',
    category: 'residual',
    groupTag: 'Đồ ăn uống',
    tip: 'Đổ hết cơm thừa vào thùng hữu cơ, bẻ gọn hộp xốp rồi bỏ thùng còn lại.',
    hint: 'Nhựa xốp EPS siêu nhẹ, bám dầu mỡ và rất khó tái chế tại địa phương.',
    explanation: 'Hộp xốp dính đồ ăn gần như không được thu gom tái chế ở Việt Nam.',
    funFact: 'Dùng hộp cơm cá nhân khi mua đồ ăn mang về giúp tránh hoàn toàn loại rác khó xử lý này.',
    isTricky: true,
  },
  {
    id: 'plastic-straw',
    name: 'Ống hút nhựa dùng 1 lần',
    icon: 'straw',
    category: 'residual',
    groupTag: 'Đồ ăn uống',
    tip: 'Bỏ vào thùng còn lại (vì kích thước quá nhỏ, dễ lọt khỏi máy phân loại tái chế).',
    hint: 'Nhỏ xíu nhưng thường xuyên gây nhầm lẫn với chai nhựa lớn.',
    explanation: 'Ống hút nhựa quá nhỏ và nhẹ nên hệ thống tái chế khó thu hồi.',
    funFact: 'Từ chối ống hút nhựa khi uống tại chỗ là một trong những thói quen xanh dễ làm nhất!',
    isTricky: true,
  },
  {
    id: 'cigarette-butt',
    name: 'Đầu lọc thuốc lá',
    icon: 'cigarette',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Đảm bảo đã tắt lửa hoàn toàn trước khi bỏ vào thùng còn lại.',
    hint: 'Chứa sợi nhựa cellulose acetate chứ không phải bông tự nhiên.',
    explanation: 'Đầu lọc thuốc lá là nhựa tổng hợp khó phân hủy và không thể tái chế.',
    funFact: 'Một đầu lọc thuốc lá rơi xuống đất cần khoảng 10–12 năm mới phân rã thành vi nhựa.',
  },
  {
    id: 'old-sponge',
    name: 'Miếng rửa chén cũ',
    icon: 'sponge',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Vắt ráo nước rồi bỏ vào thùng rác còn lại.',
    hint: 'Làm từ mút xốp polyurethane tổng hợp và sợi cước.',
    explanation: 'Vật liệu hỗn hợp nhựa tổng hợp đã bám bẩn nên thuộc rác còn lại.',
    funFact: 'Thử chuyển sang xơ mướp tự nhiên — rửa sạch bát đĩa mà khi hỏng lại bỏ được vào thùng hữu cơ!',
  },
  {
    id: 'rubber-band',
    name: 'Dây thun / găng tay cao su hỏng',
    icon: 'rubberBand',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Bỏ gọn vào thùng rác còn lại.',
    hint: 'Cao su đã lưu hóa không thể nấu chảy lại như nhựa thông thường.',
    explanation: 'Dây thun và găng tay cao su cũ thuộc nhóm rác còn lại.',
    funFact: 'Bạn có thể giữ lại dây thun lành lặn trong hộp nhỏ để tái sử dụng nhiều lần.',
  },
  {
    id: 'snack-wrapper',
    name: 'Vỏ gói bim bim / snack',
    icon: 'snackWrapper',
    category: 'residual',
    groupTag: 'Đồ ăn uống',
    tip: 'Gấp nhỏ gọn thành hình tam giác rồi bỏ thùng còn lại.',
    hint: 'Bao bì màng ghép vừa có nhựa vừa tráng lớp bạc mỏng bên trong.',
    explanation: 'Màng ghép đa lớp rất khó tách rời để tái chế thông thường.',
    funFact: 'Gấp gọn vỏ snack giúp túi rác của lớp học không bị phồng lên nhanh chóng.',
    isTricky: true,
  },
  {
    id: 'empty-pen',
    name: 'Bút bi hết mực',
    icon: 'pen',
    category: 'residual',
    groupTag: 'Đồ học tập',
    tip: 'Bỏ thùng còn lại — hoặc tốt hơn là chỉ thay ruột mực để dùng tiếp vỏ bút!',
    hint: 'Gồm nhiều chất liệu gắn chặt (nhựa, mực, đầu bi kim loại) rất khó tách.',
    explanation: 'Bút bi hết mực có kích thước nhỏ và lẫn mực bên trong nên thuộc rác còn lại.',
    funFact: 'Thay ngòi bút thay vì vứt cả thân bút giúp học sinh giảm hàng chục chiếc bút nhựa mỗi năm.',
    isTricky: true,
  },
  {
    id: 'medical-mask',
    name: 'Khẩu trang y tế đã dùng',
    icon: 'mask',
    category: 'residual',
    groupTag: 'Đồ gia đình',
    tip: 'Gấp mặt ngoài vào trong, quấn dây đeo gọn gàng rồi bỏ thùng có nắp (rác còn lại).',
    hint: 'Vật dụng bảo vệ sức khỏe làm từ vải không dệt nhựa PP.',
    explanation: 'Khẩu trang đã dùng có nguy cơ chứa vi khuẩn/mầm bệnh nên không tái chế.',
    funFact: 'Cắt hoặc quấn gọn dây đeo giúp hạn chế rác khẩu trang vướng vào chim cá nếu chẳng may bay ra môi trường.',
  },

  // === 4. RÁC NGUY HẠI (8 món) ===
  {
    id: 'used-battery',
    name: 'Pin tiểu / pin cũ đã hết',
    icon: 'battery',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Dán băng keo 2 đầu cực pin, cho vào hộp riêng và mang đến điểm thu hồi pin.',
    hint: 'Nhỏ bé nhưng chứa chì, kẽm, thủy ngân hoặc lithium cực độc!',
    explanation: 'Pin thải chứa kim loại nặng và hóa chất ăn mòn, tuyệt đối không bỏ chung rác thường.',
    funFact: 'Dùng pin sạc lại giúp giảm hàng trăm viên pin dùng một lần trong suốt 3 năm cấp 3.',
    isTricky: true,
  },
  {
    id: 'fluorescent-bulb',
    name: 'Bóng đèn huỳnh quang hỏng',
    icon: 'bulb',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Bọc hộp giấy cứng để tránh vỡ rồi chuyển đến điểm thu gom rác nguy hại.',
    hint: 'Bên trong ống thủy tinh có hơi thủy ngân và bột huỳnh quang.',
    explanation: 'Bóng đèn tuýp/compact chứa thủy ngân độc hại cho hệ thần kinh và môi trường.',
    funFact: 'Thay sang đèn LED vừa tiết kiệm điện vừa bền hơn và an toàn hơn nhiều.',
    isTricky: true,
  },
  {
    id: 'expired-medicine',
    name: 'Thuốc tây hết hạn',
    icon: 'medicine',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Không xả xuống bồn cầu! Đưa đến nhà thuốc/điểm thu gom rác nguy hại.',
    hint: 'Dược phẩm biến chất có thể gây ô nhiễm nguồn nước nếu vứt bừa bãi.',
    explanation: 'Thuốc hết hạn chứa hoạt chất hóa học, có thể ảnh hưởng sinh vật thủy sinh và gây kháng thuốc.',
    funFact: 'Xả thuốc xuống cống làm nước thải sinh hoạt nhiễm kháng sinh cực khó lọc sạch.',
  },
  {
    id: 'spray-can',
    name: 'Bình xịt côn trùng / bình sơn',
    icon: 'sprayCan',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Không đâm thủng hay đốt! Để nơi thoáng mát và giao cho đơn vị thu gom nguy hại.',
    hint: 'Bình nén áp suất có chứa dung môi hóa học dễ cháy nổ.',
    explanation: 'Bình xịt hóa chất còn dư khí nén và chất độc nên thuộc nhóm rác nguy hại.',
    funFact: 'Áp suất trong bình xịt có thể gây nổ nguy hiểm trong xe ép rác nếu bỏ nhầm thùng thường.',
  },
  {
    id: 'mercury-thermometer',
    name: 'Nhiệt kế thủy ngân hỏng',
    icon: 'thermometer',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Cho vào hộp nhựa kín lót giấy mềm, tuyệt đối không chạm tay trực tiếp nếu vỡ.',
    hint: 'Dụng cụ đo nhiệt độ có cột kim loại lỏng màu bạc bên trong.',
    explanation: 'Thủy ngân là chất độc cực mạnh, dễ bay hơi và tích tụ sinh học.',
    funFact: 'Nếu làm vỡ nhiệt kế thủy ngân, tuyệt đối không dùng máy hút bụi mà mở cửa sổ thông thoáng ngay!',
  },
  {
    id: 'broken-electronics',
    name: 'Pin sạc dự phòng / dây cáp hỏng',
    icon: 'brokenPhone',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Mang tới điểm thu hồi rác thải điện tử (E-waste) tại siêu thị điện máy hoặc trường.',
    hint: 'Rác thải điện tử chứa bo mạch, chì và pin lithium.',
    explanation: 'Thiết bị điện tử và pin sạc hỏng dễ cháy nổ và chứa nhiều kim loại nặng.',
    funFact: 'Trong 1 triệu chiếc điện thoại cũ tái chế đúng cách có thể thu hồi hàng chục kg đồng, bạc và vàng!',
  },
  {
    id: 'motor-oil-bottle',
    name: 'Chai đựng dầu nhớt thải',
    icon: 'oilBottle',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Vặn chặt nắp, không rửa ra cống thoát nước, giao cho điểm thu gom dầu thải.',
    hint: 'Nhựa nhưng đã bám đầy dầu nhớt hóa dầu độc hại.',
    explanation: 'Vỏ chai dính dầu nhớt, thuốc trừ sâu hay hóa chất công nghiệp đều là rác nguy hại.',
    funFact: 'Chỉ 1 lít dầu nhớt thải có thể làm loang màng mỏng phủ kín mặt nước rộng hàng nghìn mét vuông.',
    isTricky: true,
  },
  {
    id: 'nail-polish',
    name: 'Lọ sơn móng tay / keo dán hóa chất',
    icon: 'nailPolish',
    category: 'hazardous',
    groupTag: 'Điện tử & Hóa chất',
    tip: 'Đậy nắp kín và bỏ cùng nhóm rác thải nguy hại hộ gia đình.',
    hint: 'Chứa dung môi dễ bay hơi, dễ cháy và không tan trong nước.',
    explanation: 'Sơn móng tay, nước tẩy sơn và keo dán chứa dung môi hữu cơ độc hại.',
    funFact: 'Chọn loại sơn gốc nước ít mùi giúp bảo vệ sức khỏe và giảm hóa chất thải ra môi trường.',
  },
];

/**
 * =========================================================
 * CHƯƠNG 3: NHỮNG MÓN DỄ NHẦM
 * =========================================================
 */
export interface ConfusingPair {
  id: string;
  title: string;
  iconA: PixelIconId;
  wrongMyth: string;
  iconB: PixelIconId;
  rightTruth: string;
  rule: string;
}

export const CONFUSING_PAIRS: ConfusingPair[] = [
  {
    id: 'cup-clean-dirty',
    title: 'Ly nhựa trà sữa: Tái chế hay Còn lại?',
    iconA: 'plasticCup',
    wrongMyth: 'Vứt nguyên ly còn đá & trân châu vào thùng Tái chế.',
    iconB: 'milkCarton',
    rightTruth: 'Đổ trân châu vào Hữu cơ -> Tráng sơ ly -> Bỏ ly vào Tái chế.',
    rule: 'Đồ nhựa chỉ tái chế tốt khi sạch và khô ráo!',
  },
  {
    id: 'bag-clean-greasy',
    title: 'Túi nilon sạch vs. Túi nilon dính dầu mỡ',
    iconA: 'dirtyBag',
    wrongMyth: 'Cứ là túi nilon thì đều vứt hết vào thùng Tái chế.',
    iconB: 'snackWrapper',
    rightTruth: 'Túi dính dầu mỡ hay bao bì màng ghép thuộc thùng Còn lại.',
    rule: 'Dầu mỡ là “kẻ thù” làm hỏng cả mẻ nhựa tái chế.',
  },
  {
    id: 'pizza-box-parts',
    title: 'Hộp giấy đựng đồ ăn (Hộp Pizza)',
    iconA: 'cardboard',
    wrongMyth: 'Bỏ nguyên hộp dính phô mai vào thùng Giấy tái chế.',
    iconB: 'pizzaBox',
    rightTruth: 'Xé nắp hộp sạch bỏ Tái chế; phần đế thấm dầu bỏ Còn lại.',
    rule: 'Giấy sạch -> Tái chế. Giấy ngấm dầu/khăn giấy đã dùng -> Còn lại.',
  },
  {
    id: 'glass-intact-broken',
    title: 'Chai thủy tinh nguyên vs. Gốm sứ vỡ',
    iconA: 'glassBottle',
    wrongMyth: 'Mảnh chén đĩa vỡ vứt chung thùng thủy tinh tái chế.',
    iconB: 'brokenCeramic',
    rightTruth: 'Chai thủy tinh nguyên -> Tái chế; Gốm sứ vỡ gói báo -> Còn lại.',
    rule: 'Gốm sứ có điểm nóng chảy khác thủy tinh nên không tái chế chung được.',
  },
];

/**
 * =========================================================
 * CHƯƠNG 4: MẸO SỐNG XANH MỖI NGÀY
 * =========================================================
 */
export interface GreenTipItem {
  id: string;
  icon: PixelIconId;
  title: string;
  desc: string;
  bg: string;
}

export const GREEN_TIPS: GreenTipItem[] = [
  {
    id: 'tip-bottle',
    icon: 'drop',
    title: 'Mang bình nước cá nhân',
    desc: 'Giảm ngay 1–2 chai nhựa dùng một lần mỗi ngày đi học ở FPT Cần Thơ.',
    bg: '#BFE0FF',
  },
  {
    id: 'tip-tote',
    icon: 'leaf',
    title: 'Thủ sẵn 1 túi vải trong balo',
    desc: 'Siêu nhẹ, gấp gọn — dùng khi mua sách vở hoặc đồ ăn vặt sau giờ tan học.',
    bg: '#CFEFB5',
  },
  {
    id: 'tip-straw',
    icon: 'straw',
    title: 'Nói “Không” với ống hút nhựa',
    desc: 'Uống trực tiếp tại chỗ hoặc dùng ống hút inox/tre cá nhân cực ngầu.',
    bg: '#FFE9A8',
  },
  {
    id: 'tip-paper',
    icon: 'notebook',
    title: 'Tận dụng giấy nháp 2 mặt',
    desc: 'Đóng tập giấy in một mặt để làm giấy giải toán, ôn thi trước khi đem tái chế.',
    bg: '#DCD0FF',
  },
  {
    id: 'tip-battery',
    icon: 'battery',
    title: 'Hộp gom pin cuối lớp',
    desc: 'Cả lớp cùng giữ 1 chiếc hũ thu gom pin cũ để không viên pin nào lọt ra thùng rác thường.',
    bg: '#FFC9D3',
  },
  {
    id: 'tip-sort',
    icon: 'sprout',
    title: 'Tráng sơ vỏ hộp sữa sau giờ ra chơi',
    desc: 'Chỉ tốn 5 giây ở bồn nước là bạn đã giúp hộp sữa sạch sẽ sẵn sàng tái chế!',
    bg: '#BFEBD7',
  },
];

/**
 * =========================================================
 * CHƯƠNG 5: THỬ THÁCH TIẾNG NÓI XANH
 * =========================================================
 */
export interface ChallengeTask {
  id: string;
  title: string;
  detail: string;
  icon: PixelIconId;
}

export const GREEN_CHALLENGES: ChallengeTask[] = [
  {
    id: 'ch-1',
    title: 'Ngày không ống hút nhựa',
    detail: 'Từ chối ống hút và muỗng nhựa dùng 1 lần trong cả ngày hôm nay.',
    icon: 'straw',
  },
  {
    id: 'ch-2',
    title: 'Súc sạch 1 vỏ hộp sữa / ly nhựa',
    detail: 'Đổ hết cặn, tráng sạch và gấp gọn trước khi bỏ vào thùng tái chế.',
    icon: 'milkCarton',
  },
  {
    id: 'ch-3',
    title: 'Mang bình nước đi học đủ 3 ngày',
    detail: 'Nạp nước tại trường thay vì mua nước đóng chai nhựa.',
    icon: 'drop',
  },
  {
    id: 'ch-4',
    title: 'Tách riêng rác hữu cơ ở nhà',
    detail: 'Để riêng vỏ trái cây, rau củ và thức ăn thừa khỏi túi nilon.',
    icon: 'banana',
  },
  {
    id: 'ch-5',
    title: 'Thu gom ít nhất 1 viên pin cũ',
    detail: 'Dán băng keo đầu pin và cất vào hộp thu gom pin an toàn.',
    icon: 'battery',
  },
  {
    id: 'ch-6',
    title: 'Nhắc nhẹ 1 người bạn phân loại đúng',
    detail: 'Chia sẻ cẩm nang Tiếng nói xanh cho bạn cùng lớp 11K hoặc bạn thân!',
    icon: 'heart',
  },
];

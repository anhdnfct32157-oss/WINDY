import { PixelIconId, WasteCategory } from '../components/PixelArt';

export interface BinQuestion {
  id: string;
  icon: PixelIconId;
  itemName: string;
  prompt: string;
  correctBin: WasteCategory;
  explanation: string;
}

/**
 * =========================================================
 * NGÂN HÀNG 22 ĐỒ VẬT QUEN THUỘC Ở TRƯỜNG HỌC
 * Mỗi ván chơi sẽ chọn ngẫu nhiên 10 món và xáo trộn thứ tự
 * để mỗi lần chơi đều là một trải nghiệm mới mẻ!
 * =========================================================
 */
export const SCHOOL_BIN_QUESTIONS: BinQuestion[] = [
  {
    id: 'school-pen',
    icon: 'pen',
    itemName: 'Bút bi hết mực (hỏng hẳn)',
    prompt: 'Cây bút bi trong hộp bút đã hỏng không thay ruột được nữa, bạn bỏ vào thùng nào?',
    correctBin: 'residual',
    explanation: 'Bút bi hỏng gồm nhiều phần nhựa nhỏ và mực bám bên trong nên thuộc thùng Rác còn lại.',
  },
  {
    id: 'school-notebook',
    icon: 'notebook',
    itemName: 'Vở viết cũ (giấy khô sạch)',
    prompt: 'Những trang vở cũ khô sạch sau khi tổng kết năm học cần bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Giấy vở khô sạch không dính dầu mỡ có thể tái chế thành giấy mới.',
  },
  {
    id: 'school-banana',
    icon: 'banana',
    itemName: 'Vỏ chuối ăn giờ ra chơi',
    prompt: 'Ăn xong quả chuối mang theo ở lớp, phần vỏ chuối bỏ vào thùng nào cho đúng?',
    correctBin: 'organic',
    explanation: 'Vỏ trái cây phân hủy tự nhiên rất nhanh và có thể ủ làm phân bón cho cây xanh sân trường.',
  },
  {
    id: 'school-bulb',
    icon: 'bulb',
    itemName: 'Bóng đèn lớp học bị cháy',
    prompt: 'Bóng đèn huỳnh quang trong phòng học vừa bị cháy hỏng, cần xếp vào thùng nào?',
    correctBin: 'hazardous',
    explanation: 'Bóng đèn huỳnh quang chứa hơi thủy ngân độc hại nên phải thu gom riêng vào Rác nguy hại.',
  },
  {
    id: 'school-milk',
    icon: 'milkCarton',
    itemName: 'Vỏ hộp sữa giấy căn-tin',
    prompt: 'Hộp sữa uống ở căn-tin đã được tráng sạch và gấp dẹp sẽ bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Vỏ hộp sữa sạch, khô ráo được đưa tới nhà máy tái chế thành bìa giấy và tấm lợp.',
  },
  {
    id: 'school-styrofoam',
    icon: 'styrofoam',
    itemName: 'Hộp cơm xốp dính dầu mỡ',
    prompt: 'Hộp xốp đựng cơm ở căn-tin đã đổ hết cơm thừa và còn dính dầu mỡ thì bỏ thùng nào?',
    correctBin: 'residual',
    explanation: 'Hộp xốp bám dầu mỡ không tái chế được nên thuộc nhóm Rác còn lại.',
  },
  {
    id: 'school-lunch',
    icon: 'rice',
    itemName: 'Cơm và thức ăn thừa bữa trưa',
    prompt: 'Phần cơm thừa ở khay ăn trưa (đã tách khỏi túi và hộp) bỏ vào thùng nào?',
    correctBin: 'organic',
    explanation: 'Thức ăn thừa là rác hữu cơ dễ phân hủy sinh học.',
  },
  {
    id: 'school-battery',
    icon: 'battery',
    itemName: 'Pin máy tính cầm tay hết điện',
    prompt: 'Viên pin nhỏ trong máy tính bỏ túi vừa hết năng lượng, bạn bỏ vào đâu?',
    correctBin: 'hazardous',
    explanation: 'Pin thải chứa kim loại nặng gây ô nhiễm đất và nước, tuyệt đối phải bỏ vào Rác nguy hại.',
  },
  {
    id: 'school-eraser-ruler',
    icon: 'brokenRuler',
    itemName: 'Tẩy vụn & thước nhựa gãy',
    prompt: 'Cục tẩy cao su dùng mòn và chiếc thước kẻ nhựa bị gãy làm đôi bỏ vào thùng nào?',
    correctBin: 'residual',
    explanation: 'Vụn cao su và mảnh thước nhựa nhỏ khó thu hồi tái chế nên thuộc nhóm Rác còn lại.',
  },
  {
    id: 'school-bottle',
    icon: 'plasticBottle',
    itemName: 'Chai nước suối nhựa sân thể dục',
    prompt: 'Uống hết chai nước suối sau giờ thể dục, bạn bóp dẹp chai rồi bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Chai nhựa PET rỗng và sạch là nguyên liệu tái chế phổ biến nhất.',
  },
  {
    id: 'school-apple',
    icon: 'apple',
    itemName: 'Lõi táo ăn dở giờ ra chơi',
    prompt: 'Ăn xong quả táo mang theo lúc giải lao, phần lõi táo bỏ vào thùng nào?',
    correctBin: 'organic',
    explanation: 'Lõi táo là phần thực vật tự nhiên, phân hủy sinh học nhanh chóng trong đất.',
  },
  {
    id: 'school-straw',
    icon: 'straw',
    itemName: 'Ống hút nhựa ở căn-tin',
    prompt: 'Chiếc ống hút nhựa dùng một lần sau khi uống nước ở căn-tin bỏ vào thùng nào?',
    correctBin: 'residual',
    explanation: 'Ống hút nhựa quá nhỏ và nhẹ nên lọt khỏi dây chuyền tái chế, cần bỏ vào Rác còn lại.',
  },
  {
    id: 'school-can',
    icon: 'can',
    itemName: 'Lon nước ngọt nhôm rỗng',
    prompt: 'Uống hết lon nước ngọt ở căn-tin, bạn dẫm nhẹ cho dẹp rồi bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Lon nhôm sạch có thể nấu chảy tái chế nhiều lần và tiết kiệm rất nhiều điện năng.',
  },
  {
    id: 'school-newspaper',
    icon: 'newspaper',
    itemName: 'Đề cương & giấy nháp cũ',
    prompt: 'Xấp giấy nháp, tờ rơi sạch cuối học kỳ (đã dùng cả hai mặt) bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Giấy in khô sạch không dính bẩn là rác tái chế có giá trị cao.',
  },
  {
    id: 'school-cardboard',
    icon: 'cardboard',
    itemName: 'Thùng giấy carton đựng sách lớp',
    prompt: 'Thùng bìa cứng đựng sách giáo khoa của lớp sau khi gấp phẳng bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Bìa carton khô sạch rất dễ tái chế thành giấy mới và bao bì giấy.',
  },
  {
    id: 'school-tissue',
    icon: 'tissue',
    itemName: 'Khăn giấy lau tay đã sử dụng',
    prompt: 'Tờ khăn giấy bạn vừa dùng để lau tay, lau bàn học xong cần bỏ vào thùng nào?',
    correctBin: 'residual',
    explanation: 'Khăn giấy đã thấm bẩn có sợi giấy rất ngắn nên không tái chế được, thuộc Rác còn lại.',
  },
  {
    id: 'school-mask',
    icon: 'mask',
    itemName: 'Khẩu trang y tế đã dùng ở lớp',
    prompt: 'Chiếc khẩu trang y tế đeo cả buổi học cần gấp gọn và bỏ vào thùng nào?',
    correctBin: 'residual',
    explanation: 'Khẩu trang đã dùng làm từ vải không dệt nhựa và có nguy cơ chứa vi khuẩn nên thuộc Rác còn lại.',
  },
  {
    id: 'school-snack',
    icon: 'snackWrapper',
    itemName: 'Vỏ gói bánh snack căn-tin',
    prompt: 'Vỏ gói bim bim có lớp tráng bạc bên trong sau khi ăn xong bỏ vào thùng nào?',
    correctBin: 'residual',
    explanation: 'Bao bì màng ghép vừa có nhựa vừa tráng bạc rất khó tách rời để tái chế nên bỏ thùng Còn lại.',
  },
  {
    id: 'school-cup',
    icon: 'plasticCup',
    itemName: 'Ly nhựa trà sữa đã tráng sạch',
    prompt: 'Ly nhựa uống nước ở căn-tin sau khi đổ hết đá và tráng sạch sẽ bỏ vào thùng nào?',
    correctBin: 'recyclable',
    explanation: 'Ly nhựa sạch khô không còn đường hay sữa thừa có thể thu gom tái chế.',
  },
  {
    id: 'school-leaves',
    icon: 'leaves',
    itemName: 'Lá cây rụng khi trực nhật sân trường',
    prompt: 'Đống lá cây khô bạn vừa quét gọn dưới sân trường cần bỏ vào thùng nào?',
    correctBin: 'organic',
    explanation: 'Lá cây rụng là chất thải thực vật hữu cơ, ủ thành phân xanh rất tốt cho cây.',
  },
  {
    id: 'school-ceramic',
    icon: 'brokenCeramic',
    itemName: 'Mảnh chén sứ ăn trưa bị vỡ',
    prompt: 'Chén sứ lỡ tay làm vỡ (đã được gói kín nhiều lớp giấy báo cho an toàn) bỏ thùng nào?',
    correctBin: 'residual',
    explanation: 'Gốm sứ vỡ không nấu chảy tái chế chung với thủy tinh được nên bỏ vào Rác còn lại.',
  },
  {
    id: 'school-ewaste',
    icon: 'brokenPhone',
    itemName: 'Chuột máy tính / dây cáp hỏng phòng Tin',
    prompt: 'Dây cáp và thiết bị điện tử nhỏ bị hỏng không sửa được nữa thuộc nhóm nào?',
    correctBin: 'hazardous',
    explanation: 'Linh kiện điện tử hỏng chứa chì, bo mạch và hợp chất độc hại nên thuộc nhóm Rác nguy hại.',
  },
];

export function pickRandomSchoolQuestions(count = 10, previousIds: string[] = []): BinQuestion[] {
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Ưu tiên các câu chưa xuất hiện ở ván ngay trước đó để mỗi lần chơi mới lạ nhất
  const unseen = shuffle(SCHOOL_BIN_QUESTIONS.filter((q) => !previousIds.includes(q.id)));
  const seen = shuffle(SCHOOL_BIN_QUESTIONS.filter((q) => previousIds.includes(q.id)));
  const pool = [...unseen, ...seen].slice(0, count);

  return shuffle(pool);
}

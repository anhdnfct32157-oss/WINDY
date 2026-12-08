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
 * NGÂN HÀNG 10 ĐỒ VẬT TRƯỜNG HỌC ĐỂ PHÂN LOẠI VÀO 4 THÙNG RÁC
 * Phân bố đều và xen kẽ qua 4 nhóm: hữu cơ, tái chế, còn lại, nguy hại.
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
    id: 'school-fruit',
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
    icon: 'rubberBand',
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
];

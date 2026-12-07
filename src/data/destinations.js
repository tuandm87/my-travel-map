export const REGIONS = [
  { id: 'all', label: 'Tất cả điểm đến', color: '#38bdf8' },
  { id: 'north', label: 'Miền Bắc', color: '#10b981' },
  { id: 'central', label: 'Miền Trung & Tây Nguyên', color: '#f59e0b' },
  { id: 'south', label: 'Miền Nam', color: '#ec4899' },
  { id: 'international', label: 'Quốc tế', color: '#8b5cf6' },
];

export const DESTINATIONS = [
  {
    id: 'sapa-laocai',
    name: 'Sa Pa & Lào Cai',
    country: 'Việt Nam',
    region: 'north',
    regionLabel: 'Miền Bắc',
    lat: 22.3364,
    lng: 103.8438,
    category: 'Núi non & Ruộng bậc thang',
    highlights: [
      'Cung đường đèo núi hùng vĩ tại Lào Cai',
      'Khám phá ruộng bậc thang mờ sương và các công viên sinh thái',
      'Chuyến du lịch gia đình giữa khí hậu vùng cao mát lành'
    ],
    badgeColor: '#10b981'
  },
  {
    id: 'halong',
    name: 'Vịnh Hạ Long (Quảng Ninh)',
    country: 'Việt Nam',
    region: 'north',
    regionLabel: 'Miền Bắc',
    lat: 20.9101,
    lng: 107.1839,
    category: 'Di sản Thiên nhiên & Du thuyền',
    highlights: [
      'Du ngoạn trên làn nước xanh ngọc bích giữa hàng nghìn đảo đá vôi',
      'Trải nghiệm hành trình khám phá vịnh cùng gia đình'
    ],
    badgeColor: '#10b981'
  },
  {
    id: 'ninhbinh',
    name: 'Ninh Bình',
    country: 'Việt Nam',
    region: 'north',
    regionLabel: 'Miền Bắc',
    lat: 20.2506,
    lng: 105.9745,
    category: 'Non nước & Di sản',
    highlights: [
      'Khám phá cảnh quan núi đá vôi và sông nước hữu tình vùng cố đô',
      'Kỳ nghỉ cuối tuần thư giãn cùng gia đình'
    ],
    badgeColor: '#10b981'
  },
  {
    id: 'mocchau-sonla',
    name: 'Mộc Châu (Sơn La)',
    country: 'Việt Nam',
    region: 'north',
    regionLabel: 'Miền Bắc',
    lat: 20.8449,
    lng: 104.6427,
    category: 'Cao nguyên & Nghỉ dưỡng',
    highlights: [
      'Hành trình khám phá cao nguyên xanh mát tại Sơn La',
      'Không gian thiên nhiên thoáng đãng phù hợp cho cả gia đình'
    ],
    badgeColor: '#10b981'
  },
  {
    id: 'hue',
    name: 'Cố đô Huế (Thừa Thiên Huế)',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 16.4637,
    lng: 107.5909,
    category: 'Di sản Văn hóa & Lịch sử',
    highlights: [
      'Tham quan Hoàng thành Huế và quần thể di tích cố đô',
      'Trải nghiệm chiều sâu văn hóa và ẩm thực miền Trung'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'danang',
    name: 'Đà Nẵng',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 16.0544,
    lng: 108.2022,
    category: 'Biển & Danh thắng',
    highlights: [
      'Nghỉ dưỡng bãi biển và tham quan các biểu tượng văn hóa tại Đà Nẵng',
      'Trải nghiệm cáp treo ngắm toàn cảnh núi non và biển cả'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'hoian',
    name: 'Phố cổ Hội An (Quảng Nam)',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 15.8801,
    lng: 108.3380,
    category: 'Phố cổ & Văn hóa',
    highlights: [
      'Dạo thuyền buổi tối trên sông Hoài rực rỡ ánh đèn lồng',
      'Khám phá kiến trúc cổ kính và không khí ấm áp bên gia đình'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'quynhon',
    name: 'Quy Nhơn (Bình Định)',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 13.7830,
    lng: 109.2197,
    category: 'Biển đảo & Nghỉ dưỡng',
    highlights: [
      'Kỳ nghỉ biển thanh bình với bờ cát vàng và làn nước trong xanh',
      'Khám phá vẻ đẹp tự nhiên của dải đất duyên hải Nam Trung Bộ'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'phuyen',
    name: 'Phú Yên',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 13.0882,
    lng: 109.0929,
    category: 'Biển & Cảnh quan hoang sơ',
    highlights: [
      'Chiêm ngưỡng khung cảnh núi non hùng vĩ gặp gỡ bãi biển trong vắt',
      'Hành trình khám phá cung đường ven biển đầy nắng gió'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'nhatrang',
    name: 'Nha Trang (Khánh Hòa)',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 12.2388,
    lng: 109.1967,
    category: 'Resort & Vịnh biển',
    highlights: [
      'Nghỉ dưỡng tại các khu resort ven biển đầy nắng ấm',
      'Du ngoạn vịnh biển và tận hưởng kỳ nghỉ gia đình trọn vẹn'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'dalat',
    name: 'Đà Lạt (Lâm Đồng)',
    country: 'Việt Nam',
    region: 'central',
    regionLabel: 'Miền Trung & Tây Nguyên',
    lat: 11.9404,
    lng: 108.4583,
    category: 'Cao nguyên & Thác nước',
    highlights: [
      'Khám phá các thác nước xanh mát và cung đường rừng thông tại Lâm Đồng',
      'Trải nghiệm trò chơi xe trượt núi (alpine coaster) đầy hào hứng'
    ],
    badgeColor: '#f59e0b'
  },
  {
    id: 'phuquoc',
    name: 'Đảo Ngọc Phú Quốc (Kiên Giang)',
    country: 'Việt Nam',
    region: 'south',
    regionLabel: 'Miền Nam',
    lat: 10.2899,
    lng: 103.9840,
    category: 'Đảo nhiệt đới & Resort',
    highlights: [
      'Kỳ nghỉ dưỡng biển đảo tại các khu resort sang trọng và yên bình',
      'Tận hưởng nắng ấm phương Nam và hoàng hôn trên biển'
    ],
    badgeColor: '#ec4899'
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    country: 'Indonesia',
    region: 'international',
    regionLabel: 'Quốc tế',
    lat: -6.2088,
    lng: 106.8456,
    category: 'Du lịch Quốc tế & Văn hóa',
    highlights: [
      'Chuyến du lịch nước ngoài khám phá các công trình văn hóa tiêu biểu tại Jakarta',
      'Trải nghiệm nhịp sống đô thị sôi động của thủ đô Indonesia'
    ],
    badgeColor: '#8b5cf6'
  }
];

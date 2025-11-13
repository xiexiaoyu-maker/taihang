// 模拟数据

// 太行文化库模拟数据
export const mockCultures = [
  {
    _id: '1',
    title: '太行山大峡谷的地质奇观',
    category: '地质文化',
    description: '太行山大峡谷以其独特的地质构造和壮丽的自然风光闻名于世...',
    content: '太行山大峡谷的地质奇观形成于数亿年前的地壳运动...',
    images: ['/images/geology1.jpg', '/images/geology2.jpg'],
    likes: 156,
    createdAt: '2023-01-15T10:30:00Z'
  },
  {
    _id: '2',
    title: '太行精神的传承与发展',
    category: '精神文化',
    description: '太行精神是中华民族精神的重要组成部分...',
    content: '太行精神诞生于抗日战争时期，是中国人民不屈不挠、英勇斗争的象征...',
    images: ['/images/spirit1.jpg', '/images/spirit2.jpg'],
    likes: 234,
    createdAt: '2023-02-20T14:15:00Z'
  },
  {
    _id: '3',
    title: '太行山区的民俗文化',
    category: '民俗文化',
    description: '太行山区拥有丰富多样的民俗文化遗产...',
    content: '太行山区的民俗文化包括传统节日、民间艺术、饮食文化等多个方面...',
    images: ['/images/folk1.jpg', '/images/folk2.jpg'],
    likes: 187,
    createdAt: '2023-03-10T09:45:00Z'
  },
  {
    _id: '4',
    title: '太行山的历史名人',
    category: '历史文化',
    description: '太行山区孕育了众多历史名人和英雄人物...',
    content: '太行山的历史名人包括古代军事家、文学家、近代革命先驱等...',
    images: ['/images/celebrities1.jpg', '/images/celebrities2.jpg'],
    likes: 168,
    createdAt: '2023-04-05T11:20:00Z'
  }
];

// 商户地图模拟数据
export const mockMerchants = [
  {
    _id: '1',
    name: '太行客栈',
    category: '住宿',
    address: '山西省长治市壶关县大峡谷镇',
    location: { type: 'Point', coordinates: [113.6, 35.9] },
    description: '位于大峡谷景区内的特色客栈，提供舒适的住宿环境和当地美食...',
    images: ['/images/hotel1.jpg', '/images/hotel2.jpg'],
    rating: { average: 4.5, count: 128 },
    reviews: [
      { user: '1', rating: 5, comment: '环境优美，服务周到' },
      { user: '2', rating: 4, comment: '位置便利，性价比高' }
    ],
    createdAt: '2023-01-20T16:30:00Z'
  },
  {
    _id: '2',
    name: '峡谷餐厅',
    category: '餐饮',
    address: '山西省长治市壶关县大峡谷镇',
    location: { type: 'Point', coordinates: [113.58, 35.89] },
    description: '提供地道的山西美食和太行山区特色菜肴...',
    images: ['/images/restaurant1.jpg', '/images/restaurant2.jpg'],
    rating: { average: 4.3, count: 96 },
    reviews: [
      { user: '3', rating: 5, comment: '菜品味道正宗，分量足' },
      { user: '4', rating: 4, comment: '服务态度好，环境整洁' }
    ],
    createdAt: '2023-02-15T11:45:00Z'
  },
  {
    _id: '3',
    name: '太行旅行社',
    category: '旅行社',
    address: '山西省长治市壶关县县城',
    location: { type: 'Point', coordinates: [113.55, 35.87] },
    description: '专业的旅行服务机构，提供大峡谷周边旅游线路规划...',
    images: ['/images/travel1.jpg', '/images/travel2.jpg'],
    rating: { average: 4.6, count: 156 },
    reviews: [
      { user: '5', rating: 5, comment: '行程安排合理，导游专业' },
      { user: '6', rating: 5, comment: '服务贴心，性价比高' }
    ],
    createdAt: '2023-03-05T14:20:00Z'
  },
  {
    _id: '4',
    name: '峡谷纪念品商店',
    category: '购物',
    address: '山西省长治市壶关县大峡谷景区门口',
    location: { type: 'Point', coordinates: [113.59, 35.91] },
    description: '销售太行山区特色纪念品和手工艺品...',
    images: ['/images/shop1.jpg', '/images/shop2.jpg'],
    rating: { average: 4.1, count: 78 },
    reviews: [
      { user: '7', rating: 4, comment: '纪念品种类丰富，价格合理' },
      { user: '8', rating: 3, comment: '部分商品价格偏高' }
    ],
    createdAt: '2023-04-10T09:15:00Z'
  }
];

// 云端打卡站模拟数据
export const mockCheckpoints = [
  {
    _id: '1',
    name: '红豆峡',
    description: '红豆峡是太行山大峡谷的精品景区，因境内天然生长着南方科目的珍稀树种红豆杉而得名...',
    location: { type: 'Point', coordinates: [113.6, 35.92] },
    images: ['/images/hongdouxia1.jpg', '/images/hongdouxia2.jpg'],
    relatedCulture: '1', // 关联地质文化
    visitors: [
      { user: '1', visitedAt: '2023-05-10T10:30:00Z', photos: [] },
      { user: '2', visitedAt: '2023-05-15T14:20:00Z', photos: [] }
    ],
    createdAt: '2023-01-10T16:45:00Z'
  },
  {
    _id: '2',
    name: '八泉峡',
    description: '八泉峡是太行山大峡谷中气势宏大、内涵丰富的一个高品位景点...',
    location: { type: 'Point', coordinates: [113.58, 35.93] },
    images: ['/images/baquanxia1.jpg', '/images/baquanxia2.jpg'],
    relatedCulture: '1', // 关联地质文化
    visitors: [
      { user: '3', visitedAt: '2023-05-20T09:15:00Z', photos: [] },
      { user: '4', visitedAt: '2023-05-25T11:40:00Z', photos: [] }
    ],
    createdAt: '2023-01-12T14:30:00Z'
  },
  {
    _id: '3',
    name: '黑龙潭',
    description: '黑龙潭景区以其独特的喀斯特地貌和清澈的潭水而闻名...',
    location: { type: 'Point', coordinates: [113.59, 35.91] },
    images: ['/images/heilongtan1.jpg', '/images/heilongtan2.jpg'],
    relatedCulture: '1', // 关联地质文化
    visitors: [
      { user: '5', visitedAt: '2023-05-18T13:25:00Z', photos: [] },
      { user: '6', visitedAt: '2023-05-22T15:10:00Z', photos: [] }
    ],
    createdAt: '2023-01-15T10:20:00Z'
  },
  {
    _id: '4',
    name: '太行精神纪念馆',
    description: '展示太行精神的历史背景和发展历程...',
    location: { type: 'Point', coordinates: [113.57, 35.90] },
    images: ['/images/museum1.jpg', '/images/museum2.jpg'],
    relatedCulture: '2', // 关联精神文化
    visitors: [
      { user: '7', visitedAt: '2023-05-28T09:45:00Z', photos: [] },
      { user: '8', visitedAt: '2023-05-30T14:50:00Z', photos: [] }
    ],
    createdAt: '2023-01-20T16:30:00Z'
  }
];

// 智能路线规划模拟数据
export const mockTravelRoutes = [
  {
    _id: '1',
    name: '经典一日游',
    description: '太行山大峡谷经典景点一日游线路...',
    duration: { days: 1, hours: 8 },
    difficulty: '中等',
    itinerary: [
      { day: 1, time: '08:00', activity: '红豆峡景区游览' },
      { day: 1, time: '12:00', activity: '午餐' },
      { day: 1, time: '13:30', activity: '八泉峡景区游览' },
      { day: 1, time: '17:00', activity: '返回' }
    ],
    tags: ['经典', '一日游', '热门景点'],
    images: ['/images/route1.jpg'],
    createdAt: '2023-02-01T14:20:00Z'
  },
  {
    _id: '2',
    name: '深度两日游',
    description: '太行山大峡谷深度游览线路，涵盖主要景点...',
    duration: { days: 2, hours: 16 },
    difficulty: '中等偏上',
    itinerary: [
      { day: 1, time: '08:30', activity: '红豆峡景区游览' },
      { day: 1, time: '12:30', activity: '午餐' },
      { day: 1, time: '14:00', activity: '黑龙潭景区游览' },
      { day: 1, time: '18:00', activity: '晚餐' },
      { day: 1, time: '19:30', activity: '篝火晚会' },
      { day: 2, time: '09:00', activity: '八泉峡景区游览' },
      { day: 2, time: '12:30', activity: '午餐' },
      { day: 2, time: '14:00', activity: '太行精神纪念馆参观' },
      { day: 2, time: '16:30', activity: '返回' }
    ],
    tags: ['深度游', '两日游', '文化体验'],
    images: ['/images/route2.jpg'],
    createdAt: '2023-02-10T10:45:00Z'
  },
  {
    _id: '3',
    name: '轻松休闲游',
    description: '适合家庭和老年人的轻松休闲线路...',
    duration: { days: 1, hours: 6 },
    difficulty: '轻松',
    itinerary: [
      { day: 1, time: '09:30', activity: '红豆峡景区轻松游览' },
      { day: 1, time: '12:30', activity: '午餐' },
      { day: 1, time: '14:00', activity: '太行精神纪念馆参观' },
      { day: 1, time: '16:00', activity: '返回' }
    ],
    tags: ['休闲', '家庭游', '轻松'],
    images: ['/images/route3.jpg'],
    createdAt: '2023-02-20T15:30:00Z'
  },
  {
    _id: '4',
    name: '户外探险游',
    description: '适合户外爱好者的探险线路...',
    duration: { days: 2, hours: 18 },
    difficulty: '困难',
    itinerary: [
      { day: 1, time: '08:00', activity: '红豆峡徒步探险' },
      { day: 1, time: '12:00', activity: '野餐' },
      { day: 1, time: '13:30', activity: '黑龙潭攀岩' },
      { day: 1, time: '18:00', activity: '露营' },
      { day: 2, time: '07:30', activity: '八泉峡徒步' },
      { day: 2, time: '12:30', activity: '午餐' },
      { day: 2, time: '14:00', activity: '峡谷漂流' },
      { day: 2, time: '17:00', activity: '返回' }
    ],
    tags: ['户外', '探险', '极限运动'],
    images: ['/images/route4.jpg'],
    createdAt: '2023-02-28T11:20:00Z'
  }
];
import { Tool } from '../types';

export const TOOLS: Tool[] = [
  {
    id: 'mo-phong-cong-nghe',
    slug: 'mo-phong-cong-nghe',
    name: 'Mô phỏng Công nghệ',
    description:
      'Mô phỏng hệ thống điện dân dụng, điện quốc gia, điện tử và vẽ kĩ thuật chương trình Công nghệ phổ thông 2018.',
    icon: 'Zap',
    category: 'Mô phỏng',
    type: 'external',
    url: 'https://cn.ndh.io.vn/',
    order: 1,
    featured: true,
  },
  {
    id: 'aplus-ndh',
    slug: 'aplus-ndh',
    name: 'Aplus NDH',
    description:
      'Tính toán điểm trung bình học tập theo kì, theo năm học (GPA) và tính toán điểm tích lũy (CPA), vạch lộ trình học tập hiệu quả.',
    icon: 'Calculator',
    category: 'Học tập',
    type: 'external',
    url: 'https://aplus.ndh.io.vn/',
    order: 2,
    featured: true,
  },
  {
    id: 'freedocs-ndh',
    slug: 'freedocs-ndh',
    name: 'FreeDocs NDH',
    description:
      'Trang web chia sẻ tài liệu học tập miễn phí cho học sinh, sinh viên. Tổng hợp tài liệu HUEdu.',
    icon: 'BookOpen',
    category: 'Tài liệu',
    type: 'external',
    url: 'https://docs.ndh.io.vn/',
    order: 3,
    featured: true,
  },
  {
    id: '8051-ndh',
    slug: '8051-ndh',
    name: '8051 NDH',
    description:
      'Mô phỏng lập trình chip 8051 trên trình duyệt, viết mã code bằng assembly, hỗ trợ học học phần Vi điều khiển.',
    icon: 'Cpu',
    category: 'Mô phỏng',
    type: 'external',
    url: 'https://8051.ndh.io.vn/',
    order: 4,
    featured: true,
  },
  {
    id: 'tools-ndh',
    slug: 'tools-ndh',
    name: 'Tools NDH',
    description:
      'Công cụ xử lí hình ảnh, tạo mã QR, xử lí tệp PDF. Xử lí trực tiếp trên trình duyệt.',
    icon: 'Wrench',
    category: 'Tiện ích',
    type: 'external',
    url: 'https://tools.ndh.io.vn/',
    order: 5,
    featured: true,
  },
  {
    id: 'aruco-ndh',
    slug: 'aruco-ndh',
    name: 'ArUco NDH',
    description:
      'Công cụ dạy học hiện đại thu hút toàn lớp hào hứng tham gia trả lời câu hỏi với bộ thẻ ArUco.',
    icon: 'QrCode',
    category: 'Dạy học',
    type: 'external',
    url: 'https://aruco.ndh.io.vn/',
    order: 6,
    featured: true,
  },
  {
    id: 'ndh-esp',
    slug: 'ndh-esp',
    name: 'NDH ESP',
    description:
      'Trang web nạp firmware cho ESP32 trực tiếp qua trình duyệt trên máy tính, hỗ trợ học ESP32 miễn phí.',
    icon: 'Usb',
    category: 'Tiện ích',
    type: 'external',
    url: 'https://esp.ndh.io.vn/',
    order: 7,
    featured: true,
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Đếm từ và phân tích văn bản',
    description:
      'Công cụ đếm số từ, ký tự, câu, đoạn văn, tính thời gian đọc ước tính, chuyển đổi chữ hoa/thường và xóa kí tự ẩn tức thì ngay trên trình duyệt.',
    icon: 'FileText',
    category: 'Tiện ích',
    type: 'internal',
    url: '/tool/word-counter',
    order: 8,
    featured: true,
  },
];

export const TOOL_CATEGORIES = [
  'Tất cả',
  'Mô phỏng',
  'Học tập',
  'Tài liệu',
  'Dạy học',
  'Tiện ích',
];

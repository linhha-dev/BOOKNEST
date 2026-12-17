import { Book } from '../types';

export const SAMPLE_BOOKS: Book[] = [
  // 1-2: Văn học
  {
    id: 'bn-01',
    title: 'Mùa Thu Bên Hiền Hiên',
    author: 'Nguyễn Ngọc Tư',
    category: 'Văn học',
    price: 135000,
    coverImage: '/src/assets/images/book_cover_literary_1797481099066.jpg',
    description:
      'Tập truyện ngắn giàu chất thơ về những phận người miền sông nước, nơi ký ức, nỗi nhớ và sự dịu dàng đan xen qua từng trang viết tinh tế.',
    statusTag: 'featured',
    publisher: 'NXB Trẻ',
    pages: 268,
    publishYear: 2025,
  },
  {
    id: 'bn-02',
    title: 'Những Bức Thư Từ Xứ Sương Mù',
    author: 'Kazuo Ishiguro',
    category: 'Văn học',
    price: 162000,
    coverImage: '/src/assets/images/book_cover_culture_1797481104010.jpg',
    description:
      'Câu chuyện trầm lắng về ký ức, lòng trung thành và những điều chưa kịp nói giữa biến động thời cuộc thế kỷ XX.',
    statusTag: 'bestseller',
    publisher: 'NXB Văn Học',
    pages: 312,
    publishYear: 2024,
  },

  // 3-4: Kinh tế
  {
    id: 'bn-03',
    title: 'Kiến Trúc Tư Duy Chiến Lược',
    author: 'Richard Rumelt',
    category: 'Kinh tế',
    price: 215000,
    coverImage: '/src/assets/images/book_cover_business_1797481101329.jpg',
    description:
      'Phân tích sắc bén sự khác biệt giữa chiến lược thực chất và những bản kế hoạch sáo rỗng, kèm các nghiên cứu tình huống doanh nghiệp kinh điển.',
    statusTag: 'featured',
    publisher: 'NXB Kinh Tế TP.HCM',
    pages: 342,
    publishYear: 2025,
  },
  {
    id: 'bn-04',
    title: 'Kinh Tế Học Của Sự Tử Tế',
    author: 'Tomáš Sedláček',
    category: 'Kinh tế',
    price: 192000,
    coverImage: '/src/assets/images/book_cover_business_1797481101329.jpg',
    description:
      'Kết nối kinh tế học với triết học, lịch sử và đạo đức, đặt câu hỏi về giá trị thực sự của tăng trưởng và hạnh phúc cộng đồng.',
    statusTag: 'new',
    publisher: 'NXB Thế Giới',
    pages: 360,
    publishYear: 2026,
  },

  // 5-6: Kỹ năng sống
  {
    id: 'bn-05',
    title: 'Nghệ Thuật Ghi Chép & Đọc Sâu',
    author: 'Sönke Ahrens',
    category: 'Kỹ năng sống',
    price: 155000,
    coverImage: '/src/assets/images/book_cover_philosophy_1797481099971.jpg',
    description:
      'Phương pháp ghi chú thông minh Zettelkasten giúp người đọc biến kiến thức rời rạc thành hệ thống tư duy mạch lạc và sáng tạo bền vững.',
    statusTag: 'bestseller',
    publisher: 'NXB Lao Động',
    pages: 248,
    publishYear: 2025,
  },
  {
    id: 'bn-06',
    title: 'Nhịp Sống Tối Giản',
    author: 'Fumio Sasaki',
    category: 'Kỹ năng sống',
    price: 128000,
    coverImage: '/src/assets/images/book_cover_literary_1797481099066.jpg',
    description:
      'Hướng dẫn thực tế giúp bạn buông bỏ sự quá tải vật chất và thông tin để tập trung vào những giá trị cốt lõi mang lại sự bình yên.',
    statusTag: 'new',
    publisher: 'NXB Dân Trí',
    pages: 210,
    publishYear: 2026,
  },

  // 7-8: Tâm lý học
  {
    id: 'bn-07',
    title: 'Tĩnh Lặng Giữa Bão Giông',
    author: 'Thích Nhất Hạnh',
    category: 'Tâm lý học',
    price: 148000,
    coverImage: '/src/assets/images/book_cover_philosophy_1797481099971.jpg',
    description:
      'Những bài thực tập chánh niệm gần gũi giúp người trẻ tìm lại nhịp thở bình an, cân bằng cảm xúc và nuôi dưỡng nội lực.',
    statusTag: 'featured',
    publisher: 'NXB Thế Giới',
    pages: 224,
    publishYear: 2025,
  },
  {
    id: 'bn-08',
    title: 'Giải Mã Cảm Xúc & Hành Vi',
    author: 'Daniel Kahneman',
    category: 'Tâm lý học',
    price: 235000,
    coverImage: '/src/assets/images/book_cover_science_1797481100617.jpg',
    description:
      'Khám phá cơ chế vận hành của hai hệ thống tư duy nhanh và chậm, lý giải vì sao con người đưa ra các quyết định cảm tính trong cuộc sống.',
    statusTag: 'bestseller',
    publisher: 'NXB Tri Thức',
    pages: 410,
    publishYear: 2024,
  },

  // 9-10: Thiếu nhi
  {
    id: 'bn-09',
    title: 'Khu Rừng Nhỏ Của Cáo Nâu',
    author: 'An Nhiên',
    category: 'Thiếu nhi',
    price: 98000,
    coverImage: '/src/assets/images/book_cover_children_1797481688525.jpg',
    description:
      'Cuốn truyện tranh ấm áp kể về hành trình kết bạn của chú cáo nhỏ và các loài vật trong khu rừng mùa thu, nuôi dưỡng lòng nhân ái cho trẻ nhỏ.',
    statusTag: 'featured',
    publisher: 'NXB Kim Đồng',
    pages: 96,
    publishYear: 2026,
  },
  {
    id: 'bn-10',
    title: 'Chuyến Phiêu Lưu Trên Đồi Hạt Dẻ',
    author: 'Nguyễn Nhật Ánh',
    category: 'Thiếu nhi',
    price: 115000,
    coverImage: '/src/assets/images/book_cover_children_1797481688525.jpg',
    description:
      'Câu chuyện tuổi thơ trong trẻo với những trò chơi dân gian, khu vườn đầy nắng và tình bạn đẹp đẽ vượt qua mọi thử thách.',
    statusTag: 'bestseller',
    publisher: 'NXB Kim Đồng',
    pages: 184,
    publishYear: 2025,
  },

  // 11-12: Công nghệ
  {
    id: 'bn-11',
    title: 'Kiến Trúc Phần Mềm Hiện Đại',
    author: 'Martin Kleppmann',
    category: 'Công nghệ',
    price: 295000,
    coverImage: '/src/assets/images/book_cover_tech_1797481685926.jpg',
    description:
      'Tài liệu nền tảng về thiết kế hệ thống phân tán, khả năng mở rộng, tính nhất quán dữ liệu và kiến trúc web hiệu năng cao.',
    statusTag: 'bestseller',
    publisher: 'NXB Khoa Học & Kỹ Thuật',
    pages: 480,
    publishYear: 2025,
  },
  {
    id: 'bn-12',
    title: 'Tư Duy React & TypeScript Thực Chiến',
    author: 'Trần Quang Minh',
    category: 'Công nghệ',
    price: 240000,
    coverImage: '/src/assets/images/book_cover_tech_1797481685926.jpg',
    description:
      'Hướng dẫn xây dựng ứng dụng web quy mô vừa và lớn bằng React, TypeScript, tối ưu trải nghiệm người dùng và tổ chức mã nguồn sạch.',
    statusTag: 'new',
    publisher: 'NXB Thông Tin & Truyền Thông',
    pages: 320,
    publishYear: 2026,
  },
];

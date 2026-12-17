export type BookCategory =
  | 'Văn học'
  | 'Kinh tế'
  | 'Kỹ năng sống'
  | 'Tâm lý học'
  | 'Thiếu nhi'
  | 'Công nghệ';

export const BOOK_CATEGORIES: BookCategory[] = [
  'Văn học',
  'Kinh tế',
  'Kỹ năng sống',
  'Tâm lý học',
  'Thiếu nhi',
  'Công nghệ',
];

export type BookStatusTag = 'featured' | 'bestseller' | 'new';

export const STATUS_TAG_LABELS: Record<BookStatusTag, string> = {
  featured: 'Nổi bật',
  bestseller: 'Bán chạy',
  new: 'Sách mới',
};

export interface Book {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  price: number;
  coverImage: string;
  description: string;
  statusTag: BookStatusTag;
  publisher?: string;
  pages?: number;
  publishYear?: number;
}

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  passwordHash: string;
  createdAt: string;
}

export interface AuthSession {
  userId: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface OrderItem {
  bookId: string;
  title: string;
  author: string;
  coverImage: string;
  unitPrice: number;
  quantity: number;
}

export type OrderStatus = 'Chờ xác nhận' | 'Đang giao' | 'Hoàn thành';

export interface Order {
  id: string;
  orderCode: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  note?: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

export type PageRoute = 'home' | 'books' | 'detail' | 'account' | 'admin';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'info' | 'error';
}

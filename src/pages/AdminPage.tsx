import { BookPlus, Edit2, Package, RotateCcw, Shield, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import {
  AuthSession,
  Book,
  BOOK_CATEGORIES,
  BookCategory,
  BookStatusTag,
  Order,
  OrderStatus,
  STATUS_TAG_LABELS,
} from '../types';
import { formatCurrency, formatDateVi } from '../utils/format';
import { validateBookForm } from '../utils/validation';

interface AdminPageProps {
  session: AuthSession | null;
  books: Book[];
  orders: Order[];
  onAdminLogin: (email: string, password: string) => { success: boolean; error?: string };
  onActivateDemoAdmin: (fullName: string, email: string, password: string) => {
    success: boolean;
    error?: string;
  };
  onAddBook: (bookData: Omit<Book, 'id'>) => void;
  onUpdateBook: (bookId: string, bookData: Omit<Book, 'id'>) => void;
  onDeleteBook: (bookId: string) => void;
  onResetSampleBooks: () => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const COVER_CHOICES = [
  { label: 'Bìa Văn học', value: '/src/assets/images/book_cover_literary_1797481099066.jpg' },
  { label: 'Bìa Kinh tế', value: '/src/assets/images/book_cover_business_1797481101329.jpg' },
  { label: 'Bìa Kỹ năng / Tâm lý', value: '/src/assets/images/book_cover_philosophy_1797481099971.jpg' },
  { label: 'Bìa Khoa học / Tâm lý', value: '/src/assets/images/book_cover_science_1797481100617.jpg' },
  { label: 'Bìa Thiếu nhi', value: '/src/assets/images/book_cover_children_1797481688525.jpg' },
  { label: 'Bìa Công nghệ', value: '/src/assets/images/book_cover_tech_1797481685926.jpg' },
];

export function AdminPage({
  session,
  books,
  orders,
  onAdminLogin,
  onActivateDemoAdmin,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onResetSampleBooks,
  onUpdateOrderStatus,
}: AdminPageProps) {
  const [adminTab, setAdminTab] = useState<'books' | 'orders'>('books');

  // Admin auth state
  const [authMode, setAuthMode] = useState<'setup' | 'login'>('setup');
  const [adminName, setAdminName] = useState('Quản trị viên BOOKNEST');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Book CRUD form state
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<BookCategory>('Văn học');
  const [price, setPrice] = useState('150000');
  const [coverImage, setCoverImage] = useState(COVER_CHOICES[0].value);
  const [statusTag, setStatusTag] = useState<BookStatusTag>('new');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  if (!session || session.role !== 'admin') {
    const handleAdminAuth = (e: React.FormEvent) => {
      e.preventDefault();
      setAuthError(null);
      const res =
        authMode === 'setup'
          ? onActivateDemoAdmin(adminName, adminEmail, adminPassword)
          : onAdminLogin(adminEmail, adminPassword);

      if (!res.success && res.error) {
        setAuthError(res.error);
      } else {
        setAdminPassword('');
      }
    };

    return (
      <div className="max-w-md mx-auto py-6 pb-12">
        <div className="bg-white border border-[#E8DFD3] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] flex items-center justify-center text-[#5C3A21]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-[#2A180D]">Đăng nhập Quản trị</h1>
              <p className="text-xs text-[#8A6F5A]">
                Quản lý danh mục sách và đơn hàng mẫu BOOKNEST
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F3ECE1] rounded-lg">
            <button
              type="button"
              onClick={() => {
                setAuthMode('setup');
                setAuthError(null);
              }}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer ${
                authMode === 'setup' ? 'bg-white text-[#3B2313] shadow-xs' : 'text-[#6E5644]'
              }`}
            >
              Tạo Admin Demo
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError(null);
              }}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer ${
                authMode === 'login' ? 'bg-white text-[#3B2313] shadow-xs' : 'text-[#6E5644]'
              }`}
            >
              Đăng nhập Admin
            </button>
          </div>

          {authError && (
            <p role="alert" className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
              {authError}
            </p>
          )}

          <form onSubmit={handleAdminAuth} noValidate className="space-y-3.5">
            {authMode === 'setup' && (
              <div>
                <label className="block text-xs font-semibold text-[#3B2313] mb-1">
                  Tên quản trị viên *
                </label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#3B2313] mb-1">
                Email quản trị *
              </label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@booknest.vn"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3B2313] mb-1">
                Mật khẩu * (tối thiểu 6 ký tự)
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg cursor-pointer"
            >
              {authMode === 'setup' ? 'Tạo & Vào trang Quản trị' : 'Đăng nhập Quản trị'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const resetForm = () => {
    setEditingBookId(null);
    setTitle('');
    setAuthor('');
    setCategory('Văn học');
    setPrice('150000');
    setCoverImage(COVER_CHOICES[0].value);
    setStatusTag('new');
    setDescription('');
    setFormError(null);
  };

  const handleEditClick = (book: Book) => {
    setEditingBookId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category);
    setPrice(String(book.price));
    setCoverImage(book.coverImage);
    setStatusTag(book.statusTag);
    setDescription(book.description);
    setFormError(null);
  };

  const handleBookFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validationErr = validateBookForm({
      title,
      author,
      category,
      price,
      description,
    });
    if (validationErr) {
      setFormError(validationErr);
      return;
    }

    const payload: Omit<Book, 'id'> = {
      title: title.trim(),
      author: author.trim(),
      category,
      price: Math.round(Number(price)),
      coverImage,
      statusTag,
      description: description.trim(),
      publisher: 'NXB BOOKNEST',
      pages: 256,
      publishYear: 2026,
    };

    if (editingBookId) {
      onUpdateBook(editingBookId, payload);
    } else {
      onAddBook(payload);
    }
    resetForm();
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
            Quản trị viên: {session.fullName}
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#2A180D] mt-1">
            Trang quản trị BOOKNEST
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-[#EFE6D8] rounded-lg">
            <button
              type="button"
              onClick={() => setAdminTab('books')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                adminTab === 'books' ? 'bg-white text-[#3B2313] shadow-xs' : 'text-[#6E5644]'
              }`}
            >
              <BookPlus className="w-3.5 h-3.5" />
              <span>Quản lý sách ({books.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('orders')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                adminTab === 'orders' ? 'bg-white text-[#3B2313] shadow-xs' : 'text-[#6E5644]'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Đơn hàng mẫu ({orders.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onResetSampleBooks}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5C3A21] bg-white border border-[#E8DFD3] hover:bg-[#FAF6F0] rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Khôi phục 12 sách mẫu</span>
          </button>
        </div>
      </div>

      {adminTab === 'books' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Add / Edit Book Form */}
          <form
            onSubmit={handleBookFormSubmit}
            noValidate
            className="lg:col-span-4 bg-white border border-[#E8DFD3] rounded-2xl p-6 space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#2A180D]">
              {editingBookId ? 'Sửa thông tin sách' : 'Thêm sách mới'}
            </h2>

            {formError && (
              <p role="alert" className="p-2.5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
                {formError}
              </p>
            )}

            <div>
              <label htmlFor="adm-title" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Tên sách *
              </label>
              <input
                id="adm-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nhập tên sách"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div>
              <label htmlFor="adm-author" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Tác giả *
              </label>
              <input
                id="adm-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nhập tên tác giả"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="adm-cat" className="block text-xs font-semibold text-[#3B2313] mb-1">
                  Thể loại
                </label>
                <select
                  id="adm-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as BookCategory)}
                  className="w-full h-10 px-2.5 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg"
                >
                  {BOOK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="adm-tag" className="block text-xs font-semibold text-[#3B2313] mb-1">
                  Trạng thái
                </label>
                <select
                  id="adm-tag"
                  value={statusTag}
                  onChange={(e) => setStatusTag(e.target.value as BookStatusTag)}
                  className="w-full h-10 px-2.5 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg"
                >
                  <option value="featured">Nổi bật</option>
                  <option value="bestseller">Bán chạy</option>
                  <option value="new">Sách mới</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="adm-price" className="block text-xs font-semibold text-[#3B2313] mb-1">
                  Giá bán (VNĐ) *
                </label>
                <input
                  id="adm-price"
                  type="number"
                  min={1000}
                  step={1000}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full h-10 px-3 text-sm font-mono bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="adm-cover" className="block text-xs font-semibold text-[#3B2313] mb-1">
                  Ảnh bìa
                </label>
                <select
                  id="adm-cover"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full h-10 px-2 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg"
                >
                  {COVER_CHOICES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="adm-desc" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Mô tả nội dung *
              </label>
              <textarea
                id="adm-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tóm tắt nội dung sách..."
                className="w-full p-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg resize-none focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div className="flex gap-2">
              {editingBookId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 text-xs font-semibold text-[#6E5644] bg-[#F3ECE1] rounded-lg cursor-pointer"
                >
                  Hủy sửa
                </button>
              )}
              <button
                type="submit"
                className="flex-1 py-2.5 text-xs font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg cursor-pointer"
              >
                {editingBookId ? 'Lưu cập nhật' : 'Thêm sách mới'}
              </button>
            </div>
          </form>

          {/* Books Table */}
          <div className="lg:col-span-8 bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E8DFD3] bg-[#FAF6F0] text-xs font-semibold text-[#6E5644]">
                    <th className="py-3 px-5">Sách</th>
                    <th className="py-3 px-4">Thể loại</th>
                    <th className="py-3 px-4">Trạng thái</th>
                    <th className="py-3 px-4 text-right">Giá bán</th>
                    <th className="py-3 px-5 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E8DC] text-sm">
                  {books.map((book) => (
                    <tr key={book.id} className="hover:bg-[#FAF6F0]/60">
                      <td className="py-3 px-5">
                        <p className="font-semibold text-[#2A180D]">{book.title}</p>
                        <p className="text-xs text-[#8A6F5A]">{book.author}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#6E5644]">{book.category}</td>
                      <td className="py-3 px-4 text-xs text-[#5C3A21]">
                        {STATUS_TAG_LABELS[book.statusTag]}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-[#3B2313]">
                        {formatCurrency(book.price)}
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleEditClick(book)}
                            aria-label={`Sửa ${book.title}`}
                            className="p-2 text-[#5C3A21] hover:bg-[#F3ECE1] rounded-lg cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingBookId === book.id) resetForm();
                              onDeleteBook(book.id);
                            }}
                            aria-label={`Xóa ${book.title}`}
                            className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Orders Table */
        <div className="bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden">
          {orders.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#6E5644]">
              Chưa có đơn hàng mẫu nào được tạo. Hãy thêm sách vào giỏ hàng để tạo đơn hàng mẫu.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E8DFD3] bg-[#FAF6F0] text-xs font-semibold text-[#6E5644]">
                    <th className="py-3 px-5">Mã đơn</th>
                    <th className="py-3 px-4">Khách hàng</th>
                    <th className="py-3 px-4">Sản phẩm</th>
                    <th className="py-3 px-4 text-right">Tổng tiền</th>
                    <th className="py-3 px-5 text-right">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E8DC] text-sm">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#FAF6F0]/60">
                      <td className="py-3.5 px-5">
                        <p className="font-mono font-bold text-[#3B2313]">{order.orderCode}</p>
                        <p className="text-[11px] font-mono text-[#8A6F5A]">
                          {formatDateVi(order.createdAt)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-[#2A180D]">{order.customerName}</p>
                        <p className="text-xs text-[#8A6F5A]">
                          {order.customerPhone} · {order.shippingAddress}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#6E5644] max-w-xs">
                        {order.items.map((i) => `${i.title} (×${i.quantity})`).join(', ')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-[#5C3A21]">
                        {formatCurrency(order.totalAmount)}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          aria-label={`Trạng thái đơn ${order.orderCode}`}
                          className="h-9 px-2.5 text-xs bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg cursor-pointer"
                        >
                          <option value="Chờ xác nhận">Chờ xác nhận</option>
                          <option value="Đang giao">Đang giao</option>
                          <option value="Hoàn thành">Hoàn thành</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

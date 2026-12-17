import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ToastContainer } from './components/ToastContainer';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { BookListPage } from './pages/BookListPage';
import { HomePage } from './pages/HomePage';
import {
  AuthSession,
  Book,
  BookCategory,
  CartItem,
  Order,
  OrderStatus,
  PageRoute,
  ToastMessage,
  User,
} from './types';
import { BooknestStorage, hashDemoPassword } from './utils/storage';
import { validateEmail, validatePhone, validateRegisterInput } from './utils/validation';

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [books, setBooks] = useState<Book[]>(() => BooknestStorage.loadBooks());
  const [cart, setCart] = useState<CartItem[]>(() => BooknestStorage.loadCart());
  const [users, setUsers] = useState<User[]>(() => BooknestStorage.loadUsers());
  const [orders, setOrders] = useState<Order[]>(() => BooknestStorage.loadOrders());
  const [session, setSession] = useState<AuthSession | null>(() => BooknestStorage.loadSession());

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | 'Tất cả'>('Tất cả');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  // Persist changes to LocalStorage
  useEffect(() => {
    BooknestStorage.saveBooks(books);
  }, [books]);

  useEffect(() => {
    BooknestStorage.saveCart(cart);
  }, [cart]);

  useEffect(() => {
    BooknestStorage.saveUsers(users);
  }, [users]);

  useEffect(() => {
    BooknestStorage.saveOrders(orders);
  }, [orders]);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleViewDetail = useCallback(
    (book: Book) => {
      setSelectedBookId(book.id);
      navigate('detail');
    },
    [navigate]
  );

  const handleSelectCategory = useCallback(
    (category: BookCategory) => {
      setSelectedCategory(category);
      navigate('books');
    },
    [navigate]
  );

  // Cart handlers
  const handleAddToCart = useCallback(
    (book: Book, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.book.id === book.id);
        if (existing) {
          return prev.map((item) =>
            item.book.id === book.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prev, { book, quantity }];
      });
      showToast(`Đã thêm “${book.title}” vào giỏ hàng.`, 'success');
    },
    [showToast]
  );

  const handleUpdateCartQuantity = useCallback((bookId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.book.id !== bookId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.book.id === bookId ? { ...item, quantity } : item))
    );
  }, []);

  const handleRemoveCartItem = useCallback(
    (bookId: string) => {
      setCart((prev) => prev.filter((item) => item.book.id !== bookId));
      showToast('Đã xóa sách khỏi giỏ hàng.', 'info');
    },
    [showToast]
  );

  const handleCreateOrder = useCallback(
    (payload: {
      customerName: string;
      customerPhone: string;
      shippingAddress: string;
      note: string;
    }): Order => {
      const subtotal = cart.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
      const shippingFee = subtotal >= 300000 ? 0 : 25000;
      const newOrder: Order = {
        id: generateId('ord'),
        orderCode: `BN-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: session?.userId,
        customerName: payload.customerName,
        customerPhone: payload.customerPhone,
        shippingAddress: payload.shippingAddress,
        note: payload.note,
        items: cart.map((item) => ({
          bookId: item.book.id,
          title: item.book.title,
          author: item.book.author,
          coverImage: item.book.coverImage,
          unitPrice: item.book.price,
          quantity: item.quantity,
        })),
        totalAmount: subtotal + shippingFee,
        status: 'Chờ xác nhận',
        createdAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Tạo đơn hàng ${newOrder.orderCode} thành công.`, 'success');
      return newOrder;
    },
    [cart, session, showToast]
  );

  // User Auth handlers
  const handleRegister = useCallback(
    (payload: {
      fullName: string;
      email: string;
      phone: string;
      password: string;
      confirmPassword: string;
    }) => {
      const err = validateRegisterInput(payload);
      if (err) return { success: false, error: err };

      const cleanEmail = payload.email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { success: false, error: 'Email này đã được đăng ký trước đó.' };
      }

      const newUser: User = {
        id: generateId('usr'),
        fullName: payload.fullName.trim(),
        email: cleanEmail,
        phone: payload.phone.trim(),
        role: 'user',
        passwordHash: hashDemoPassword(payload.password),
        createdAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);
      const nextSession: AuthSession = {
        userId: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
      };
      BooknestStorage.saveSession(nextSession);
      setSession(nextSession);
      showToast(`Chào mừng ${newUser.fullName} đến với BOOKNEST!`, 'success');
      return { success: true };
    },
    [users, showToast]
  );

  const handleLogin = useCallback(
    (email: string, password: string) => {
      const cleanEmail = email.trim().toLowerCase();
      if (!validateEmail(cleanEmail) || !password) {
        return { success: false, error: 'Vui lòng nhập email hợp lệ và mật khẩu.' };
      }

      const matched = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.passwordHash === hashDemoPassword(password)
      );
      if (!matched) {
        return { success: false, error: 'Email hoặc mật khẩu không chính xác.' };
      }

      const nextSession: AuthSession = {
        userId: matched.id,
        fullName: matched.fullName,
        email: matched.email,
        phone: matched.phone,
        role: matched.role,
      };
      BooknestStorage.saveSession(nextSession);
      setSession(nextSession);
      showToast(`Đăng nhập thành công (${matched.fullName}).`, 'success');
      return { success: true };
    },
    [users, showToast]
  );

  const handleLogout = useCallback(() => {
    BooknestStorage.clearSession();
    setSession(null);
    showToast('Đã đăng xuất tài khoản.', 'info');
  }, [showToast]);

  // Admin auth & CRUD handlers
  const handleActivateDemoAdmin = useCallback(
    (fullName: string, email: string, password: string) => {
      if (fullName.trim().length < 2) {
        return { success: false, error: 'Tên quản trị viên cần ít nhất 2 ký tự.' };
      }
      const cleanEmail = email.trim().toLowerCase();
      if (!validateEmail(cleanEmail)) {
        return { success: false, error: 'Email quản trị không hợp lệ.' };
      }
      if (password.length < 6) {
        return { success: false, error: 'Mật khẩu quản trị cần tối thiểu 6 ký tự.' };
      }
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return {
          success: false,
          error: 'Email này đã tồn tại. Hãy chuyển sang tab “Đăng nhập Admin”.',
        };
      }

      const adminUser: User = {
        id: generateId('adm'),
        fullName: fullName.trim(),
        email: cleanEmail,
        role: 'admin',
        passwordHash: hashDemoPassword(password),
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [...prev, adminUser]);
      const nextSession: AuthSession = {
        userId: adminUser.id,
        fullName: adminUser.fullName,
        email: adminUser.email,
        role: 'admin',
      };
      BooknestStorage.saveSession(nextSession);
      setSession(nextSession);
      showToast('Đã kích hoạt và đăng nhập quyền Quản trị viên.', 'success');
      return { success: true };
    },
    [users, showToast]
  );

  const handleAdminLogin = useCallback(
    (email: string, password: string) => {
      const cleanEmail = email.trim().toLowerCase();
      if (!validateEmail(cleanEmail) || !password) {
        return { success: false, error: 'Vui lòng nhập email và mật khẩu quản trị.' };
      }
      const matched = users.find(
        (u) =>
          u.email.toLowerCase() === cleanEmail &&
          u.passwordHash === hashDemoPassword(password) &&
          u.role === 'admin'
      );
      if (!matched) {
        return { success: false, error: 'Tài khoản quản trị không tồn tại hoặc sai mật khẩu.' };
      }

      const nextSession: AuthSession = {
        userId: matched.id,
        fullName: matched.fullName,
        email: matched.email,
        phone: matched.phone,
        role: 'admin',
      };
      BooknestStorage.saveSession(nextSession);
      setSession(nextSession);
      showToast('Đăng nhập quản trị thành công.', 'success');
      return { success: true };
    },
    [users, showToast]
  );

  const handleAddBook = useCallback(
    (bookData: Omit<Book, 'id'>) => {
      const newBook: Book = { id: generateId('bn'), ...bookData };
      setBooks((prev) => [newBook, ...prev]);
      showToast(`Đã thêm sách “${newBook.title}”.`, 'success');
    },
    [showToast]
  );

  const handleUpdateBook = useCallback(
    (bookId: string, bookData: Omit<Book, 'id'>) => {
      setBooks((prev) => prev.map((b) => (b.id === bookId ? { id: bookId, ...bookData } : b)));
      showToast(`Đã cập nhật thông tin sách “${bookData.title}”.`, 'success');
    },
    [showToast]
  );

  const handleDeleteBook = useCallback(
    (bookId: string) => {
      setBooks((prev) => prev.filter((b) => b.id !== bookId));
      setCart((prev) => prev.filter((item) => item.book.id !== bookId));
      if (selectedBookId === bookId) {
        setSelectedBookId(null);
      }
      showToast('Đã xóa sách khỏi cửa hàng.', 'info');
    },
    [selectedBookId, showToast]
  );

  const handleResetSampleBooks = useCallback(() => {
    const sample = BooknestStorage.resetBooksToSample();
    setBooks(sample);
    showToast('Đã khôi phục 12 cuốn sách mẫu.', 'success');
  }, [showToast]);

  const handleUpdateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      showToast(`Đã cập nhật trạng thái đơn hàng sang “${status}”.`, 'success');
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const selectedBook = useMemo(() => {
    if (!selectedBookId) return books[0] ?? null;
    return books.find((b) => b.id === selectedBookId) ?? books[0] ?? null;
  }, [books, selectedBookId]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2A180D]">
      <Header
        currentPage={currentPage}
        searchQuery={searchQuery}
        cartCount={cartCount}
        session={session}
        onNavigate={navigate}
        onSearchChange={(q) => setSearchQuery(q)}
        onSearchSubmit={() => navigate('books')}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {currentPage === 'home' && (
          <HomePage
            books={books}
            onNavigate={navigate}
            onSelectCategory={handleSelectCategory}
            onViewDetail={handleViewDetail}
            onAddToCart={(b) => handleAddToCart(b, 1)}
          />
        )}

        {currentPage === 'books' && (
          <BookListPage
            books={books}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onViewDetail={handleViewDetail}
            onAddToCart={(b) => handleAddToCart(b, 1)}
          />
        )}

        {currentPage === 'detail' && selectedBook && (
          <BookDetailPage
            book={selectedBook}
            allBooks={books}
            onBack={() => navigate('books')}
            onAddToCart={handleAddToCart}
            onViewDetail={handleViewDetail}
          />
        )}

        {currentPage === 'account' && (
          <AccountPage
            session={session}
            orders={orders}
            onRegister={handleRegister}
            onLogin={handleLogin}
            onLogout={handleLogout}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'admin' && (
          <AdminPage
            session={session}
            books={books}
            orders={orders}
            onAdminLogin={handleAdminLogin}
            onActivateDemoAdmin={handleActivateDemoAdmin}
            onAddBook={handleAddBook}
            onUpdateBook={handleUpdateBook}
            onDeleteBook={handleDeleteBook}
            onResetSampleBooks={handleResetSampleBooks}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        session={session}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCreateOrder={handleCreateOrder}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}

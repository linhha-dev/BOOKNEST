import { Eye, EyeOff, LogOut, Package, Shield, User as UserIcon } from 'lucide-react';
import React, { useState } from 'react';
import { AuthSession, Order, PageRoute } from '../types';
import { formatCurrency, formatDateVi } from '../utils/format';

interface AccountPageProps {
  session: AuthSession | null;
  orders: Order[];
  onRegister: (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
  }) => { success: boolean; error?: string };
  onLogin: (email: string, password: string) => { success: boolean; error?: string };
  onLogout: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function AccountPage({
  session,
  orders,
  onRegister,
  onLogin,
  onLogout,
  onNavigate,
}: AccountPageProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register fields
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = onLogin(loginEmail, loginPassword);
    if (!res.success && res.error) {
      setErrorMsg(res.error);
    } else {
      setLoginPassword('');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = onRegister({
      fullName,
      email: regEmail,
      phone,
      password: regPassword,
      confirmPassword,
    });
    if (!res.success && res.error) {
      setErrorMsg(res.error);
    } else {
      setRegPassword('');
      setConfirmPassword('');
    }
  };

  if (session) {
    const myOrders = orders.filter(
      (o) => o.userId === session.userId || o.customerPhone === session.phone
    );

    return (
      <div className="space-y-8 pb-8 max-w-4xl mx-auto">
        <section className="bg-white border border-[#E8DFD3] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#5C3A21] text-[#FAF6F0] flex items-center justify-center shrink-0">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#8A6F5A]">
                {session.role === 'admin' ? 'Tài khoản Quản trị viên' : 'Tài khoản Thành viên'}
              </p>
              <h1 className="font-serif text-2xl font-bold text-[#2A180D] mt-0.5">
                {session.fullName}
              </h1>
              <p className="text-sm text-[#6E5644]">
                {session.email}
                {session.phone ? ` · ${session.phone}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {session.role === 'admin' && (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>Vào trang Quản trị</span>
              </button>
            )}
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#3B2313] bg-[#FAF6F0] hover:bg-[#F0E8DC] border border-[#D6C2AE] rounded-lg cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </section>

        {/* Order History */}
        <section className="bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8DFD3] flex items-center gap-2">
            <Package className="w-4 h-4 text-[#5C3A21]" />
            <h2 className="font-serif text-xl font-bold text-[#2A180D]">Đơn hàng của bạn</h2>
          </div>

          {myOrders.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm text-[#6E5644]">Bạn chưa tạo đơn hàng nào tại BOOKNEST.</p>
              <button
                type="button"
                onClick={() => onNavigate('books')}
                className="px-4 py-2 text-xs font-semibold text-[#FAF6F0] bg-[#5C3A21] rounded-lg cursor-pointer"
              >
                Chọn sách ngay
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#F0E8DC]">
              {myOrders.map((order) => (
                <li key={order.id} className="p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <span className="font-mono font-bold text-[#3B2313]">{order.orderCode}</span>
                      <span className="mx-2 text-[#D6C2AE]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-mono text-[#8A6F5A]">
                        {formatDateVi(order.createdAt)}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#5C3A21]">{order.status}</span>
                  </div>
                  <p className="text-xs text-[#6E5644]">
                    {order.items.map((i) => `${i.title} (×${i.quantity})`).join(', ')}
                  </p>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-[#8A6F5A]">Địa chỉ: {order.shippingAddress}</span>
                    <span className="font-mono tabular-nums font-bold text-[#5C3A21]">
                      {formatCurrency(order.totalAmount)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-4 pb-10">
      <div className="bg-white border border-[#E8DFD3] rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#2A180D]">
            {tab === 'login' ? 'Đăng nhập tài khoản' : 'Đăng ký tài khoản mới'}
          </h1>
          <p className="text-xs text-[#8A6F5A] mt-1 leading-relaxed">
            Bản demo lưu tài khoản trên LocalStorage trình duyệt (mật khẩu được mã hóa một chiều).
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 bg-[#F3ECE1] rounded-lg">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setErrorMsg(null);
            }}
            className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              tab === 'login' ? 'bg-white text-[#3B2313] shadow-xs' : 'text-[#6E5644]'
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setErrorMsg(null);
            }}
            className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              tab === 'register' ? 'bg-white text-[#3B2313] shadow-xs' : 'text-[#6E5644]'
            }`}
          >
            Đăng ký
          </button>
        </div>

        {errorMsg && (
          <p role="alert" className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
            {errorMsg}
          </p>
        )}

        {tab === 'login' ? (
          <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="acc-login-email" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Email *
              </label>
              <input
                id="acc-login-email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="docgia@email.com"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div>
              <label htmlFor="acc-login-pw" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Mật khẩu *
              </label>
              <div className="relative">
                <input
                  id="acc-login-pw"
                  type={showPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="w-full h-10 pl-3 pr-10 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#6E5644] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg cursor-pointer"
            >
              Đăng nhập
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} noValidate className="space-y-3.5">
            <div>
              <label htmlFor="acc-reg-name" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Họ và tên *
              </label>
              <input
                id="acc-reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Minh Anh"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div>
              <label htmlFor="acc-reg-email" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Email *
              </label>
              <input
                id="acc-reg-email"
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="minhanh@email.com"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div>
              <label htmlFor="acc-reg-phone" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Số điện thoại
              </label>
              <input
                id="acc-reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0912345678"
                className="w-full h-10 px-3 text-sm font-mono bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <div>
              <label htmlFor="acc-reg-pw" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Mật khẩu * (tối thiểu 6 ký tự)
              </label>
              <div className="relative">
                <input
                  id="acc-reg-pw"
                  type={showPassword ? 'text' : 'password'}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="w-full h-10 pl-3 pr-10 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#6E5644] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="acc-reg-cpw" className="block text-xs font-semibold text-[#3B2313] mb-1">
                Xác nhận mật khẩu *
              </label>
              <input
                id="acc-reg-cpw"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu"
                className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg cursor-pointer"
            >
              Đăng ký tài khoản
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

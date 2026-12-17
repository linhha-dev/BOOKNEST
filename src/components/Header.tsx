import { Menu, Search, ShoppingBag, User as UserIcon, X } from 'lucide-react';
import React, { useState } from 'react';
import { AuthSession, PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  searchQuery: string;
  cartCount: number;
  session: AuthSession | null;
  onNavigate: (page: PageRoute) => void;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onOpenCart: () => void;
}

export function Header({
  currentPage,
  searchQuery,
  cartCount,
  session,
  onNavigate,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setMobileMenuOpen(false);
  };

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'books', label: 'Danh sách sách' },
    { id: 'admin', label: 'Quản trị' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
          {/* Logo + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              className="lg:hidden w-10 h-10 -ml-2 inline-flex items-center justify-center rounded-lg text-[#3B2313] hover:bg-[#FAF6F0] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => handleNav('home')}
              className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#3B2313] whitespace-nowrap shrink-0 cursor-pointer"
            >
              BOOKNEST
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="hidden lg:flex items-center gap-6 shrink-0" aria-label="Điều hướng chính">
            {navItems.map((item) => {
              const isActive =
                currentPage === item.id || (currentPage === 'detail' && item.id === 'books');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#3B2313] border-[#5C3A21]'
                      : 'text-[#6E5644] border-transparent hover:text-[#3B2313] hover:border-[#D6C2AE]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Search Bar */}
          <form onSubmit={handleFormSubmit} className="hidden md:flex flex-1 max-w-sm relative">
            <Search
              className="w-4 h-4 text-[#8A6F5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tên sách, tác giả..."
              aria-label="Tìm kiếm sách"
              className="w-full h-9 pl-9 pr-8 text-sm bg-[#FAF6F0] border border-[#E8DFD3] rounded-lg text-[#2A180D] placeholder:text-[#9B826D] focus:outline-none focus:bg-white focus:border-[#5C3A21] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Xóa từ khóa"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#8A6F5A] hover:text-[#3B2313] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Cart & Account Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Mở giỏ hàng (${cartCount} sản phẩm)`}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium text-[#3B2313] bg-[#FAF6F0] hover:bg-[#F0E8DC] border border-[#E8DFD3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="font-mono tabular-nums font-semibold">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('account')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'account'
                  ? 'bg-[#3B2313] text-[#FAF6F0]'
                  : 'bg-[#5C3A21] text-[#FAF6F0] hover:bg-[#462B16]'
              }`}
            >
              <UserIcon className="w-4 h-4 shrink-0" />
              <span className="max-w-[110px] truncate">
                {session ? session.fullName : 'Tài khoản'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-[#2A180D]/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-50 w-72 max-w-[85vw] bg-white h-full border-r border-[#E8DFD3] p-5 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD3]">
                <span className="font-serif text-xl font-bold text-[#3B2313]">BOOKNEST</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#6E5644] hover:bg-[#FAF6F0] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="relative">
                <Search className="w-4 h-4 text-[#8A6F5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Tìm sách theo tên..."
                  className="w-full h-10 pl-9 pr-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                />
              </form>

              <nav className="space-y-1" aria-label="Menu di động">
                {navItems.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 text-sm font-medium rounded-lg cursor-pointer ${
                        isActive
                          ? 'bg-[#F3ECE1] text-[#3B2313] font-semibold'
                          : 'text-[#6E5644] hover:bg-[#FAF6F0]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleNav('account')}
                  className={`w-full text-left px-3.5 py-2.5 text-sm font-medium rounded-lg cursor-pointer ${
                    currentPage === 'account'
                      ? 'bg-[#F3ECE1] text-[#3B2313] font-semibold'
                      : 'text-[#6E5644] hover:bg-[#FAF6F0]'
                  }`}
                >
                  {session ? `Tài khoản (${session.fullName})` : 'Đăng nhập / Đăng ký'}
                </button>
              </nav>
            </div>

            <p className="text-xs text-[#8A6F5A]">
              Dữ liệu mẫu được lưu trữ trên trình duyệt (LocalStorage).
            </p>
          </div>
        </div>
      )}
    </>
  );
}

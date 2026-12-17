import { Mail, MapPin, Phone } from 'lucide-react';
import { BookCategory, PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (cat: BookCategory) => void;
  onOpenCart: () => void;
}

export function Footer({ onNavigate, onSelectCategory, onOpenCart }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E8DFD3] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Intro */}
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-2xl font-bold text-[#3B2313] cursor-pointer"
            >
              BOOKNEST
            </button>
            <p className="text-sm text-[#6E5644] leading-relaxed max-w-md">
              BOOKNEST là hiệu sách trực tuyến tuyển chọn những đầu sách hay thuộc các lĩnh vực
              Văn học, Kinh tế, Kỹ năng sống, Tâm lý học, Thiếu nhi và Công nghệ — đồng hành cùng
              thói quen đọc sách bền vững.
            </p>
          </div>

          {/* Useful Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-semibold text-[#3B2313]">
              Liên kết hữu ích
            </h3>
            <ul className="space-y-2 text-sm text-[#6E5644]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#3B2313] cursor-pointer"
                >
                  Trang chủ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('books')}
                  className="hover:text-[#3B2313] cursor-pointer"
                >
                  Tất cả đầu sách
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-[#3B2313] cursor-pointer"
                >
                  Giỏ hàng & Thanh toán
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('account')}
                  className="hover:text-[#3B2313] cursor-pointer"
                >
                  Tài khoản thành viên
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-[#3B2313] cursor-pointer"
                >
                  Trang quản trị
                </button>
              </li>
            </ul>
          </div>

          {/* Categories & Contact */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#3B2313] mb-2.5">
                Danh mục tiêu biểu
              </h3>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-[#6E5644]">
                {(['Văn học', 'Kinh tế', 'Kỹ năng sống', 'Tâm lý học', 'Thiếu nhi', 'Công nghệ'] as BookCategory[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-[#3B2313] underline-offset-4 hover:underline cursor-pointer"
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-[#F0E8DC] space-y-2 text-xs text-[#6E5644]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#7C583E] shrink-0" />
                <span>128 Đường Sách Nguyễn Văn Bình, Quận 1, TP.HCM</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#7C583E] shrink-0" />
                <span className="font-mono">1900 6868</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#7C583E] shrink-0" />
                <span>hotro@booknest.vn</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F0E8DC] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8A6F5A]">
          <span>© 2026 BOOKNEST. Nền tảng giới thiệu và bán sách trực tuyến.</span>
          <span>Phiên bản Demo lưu trữ LocalStorage</span>
        </div>
      </div>
    </footer>
  );
}

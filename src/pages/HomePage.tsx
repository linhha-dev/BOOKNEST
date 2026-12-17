import { ArrowRight } from 'lucide-react';
import { BookCard } from '../components/BookCard';
import { Book, BOOK_CATEGORIES, BookCategory, PageRoute } from '../types';

interface HomePageProps {
  books: Book[];
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: BookCategory) => void;
  onViewDetail: (book: Book) => void;
  onAddToCart: (book: Book) => void;
}

export function HomePage({
  books,
  onNavigate,
  onSelectCategory,
  onViewDetail,
  onAddToCart,
}: HomePageProps) {
  const featuredBooks = books.filter((b) => b.statusTag === 'featured').slice(0, 4);
  const bestsellerBooks = books.filter((b) => b.statusTag === 'bestseller').slice(0, 4);
  const newBooks = books.filter((b) => b.statusTag === 'new').slice(0, 4);

  return (
    <div className="space-y-14 pb-8">
      {/* 1. Hero Banner */}
      <section className="bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-5">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
              Nhà sách trực tuyến BOOKNEST
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A180D] leading-[1.15] text-balance">
              Không gian sách chọn lọc cho tâm trí bình yên
            </h1>
            <p className="text-base text-[#5E4736] leading-relaxed max-w-xl">
              Khám phá bộ sưu tập sách Văn học, Kinh tế, Kỹ năng sống, Tâm lý học, Thiếu nhi và Công
              nghệ được tuyển chọn kỹ lưỡng, giao hàng nhanh chóng và dễ dàng đặt mua.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('books')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Khám phá kho sách</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('account')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#3B2313] bg-[#FAF6F0] hover:bg-[#F0E8DC] border border-[#D6C2AE] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Tài khoản thành viên</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[260px] sm:min-h-[340px] bg-[#F3ECE1]">
            <img
              src="/src/assets/images/hero_booknest_reading_1797481099341.jpg"
              alt="Không gian sách BOOKNEST"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Danh mục sách */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
              Phân loại chủ đề
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A180D] mt-1">
              Danh mục sách
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {BOOK_CATEGORIES.map((category) => {
            const count = books.filter((b) => b.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className="p-4 bg-white border border-[#E8DFD3] hover:border-[#5C3A21] hover:bg-[#FAF6F0] rounded-xl text-left transition-colors cursor-pointer"
              >
                <p className="text-sm font-semibold text-[#2A180D]">{category}</p>
                <p className="mt-1 text-xs font-mono tabular-nums text-[#8A6F5A]">
                  {count} đầu sách
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Sách nổi bật */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
              Tuyển chọn biên tập
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A180D] mt-1">
              Sách nổi bật
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('books')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C3A21] hover:text-[#3B2313] cursor-pointer whitespace-nowrap"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onViewDetail={onViewDetail}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* 4. Sách bán chạy */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
              Độc giả yêu thích
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A180D] mt-1">
              Sách bán chạy
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('books')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C3A21] hover:text-[#3B2313] cursor-pointer whitespace-nowrap"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellerBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onViewDetail={onViewDetail}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* 5. Sách mới */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
              Mới phát hành
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A180D] mt-1">
              Sách mới
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('books')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C3A21] hover:text-[#3B2313] cursor-pointer whitespace-nowrap"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onViewDetail={onViewDetail}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

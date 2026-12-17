import { ArrowLeft, BookOpen, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { BookCard } from '../components/BookCard';
import { Book, STATUS_TAG_LABELS } from '../types';
import { formatCurrency } from '../utils/format';

interface BookDetailPageProps {
  book: Book;
  allBooks: Book[];
  onBack: () => void;
  onAddToCart: (book: Book, quantity: number) => void;
  onViewDetail: (book: Book) => void;
}

export function BookDetailPage({
  book,
  allBooks,
  onBack,
  onAddToCart,
  onViewDetail,
}: BookDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  const relatedBooks = allBooks
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  return (
    <div className="space-y-12 pb-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C3A21] hover:text-[#3B2313] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách sách</span>
        </button>
      </div>

      {/* Main Product Detail Section */}
      <section className="bg-white border border-[#E8DFD3] rounded-2xl p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Cover */}
          <div className="md:col-span-5 aspect-[3/4] rounded-xl overflow-hidden bg-[#F3ECE1] border border-[#E8DFD3]">
            {!imgError ? (
              <img
                src={book.coverImage}
                alt={book.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <BookOpen className="w-12 h-12 text-[#7C583E] mb-3" />
                <span className="font-serif text-lg font-bold text-[#3B2313]">{book.title}</span>
              </div>
            )}
          </div>

          {/* Right Purchase & Description Module */}
          <div className="md:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#8A6F5A]">
                <span>{book.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#5C3A21]">{STATUS_TAG_LABELS[book.statusTag]}</span>
              </div>

              <h1 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#2A180D] leading-tight">
                {book.title}
              </h1>

              <p className="mt-2 text-sm text-[#6E5644]">
                Tác giả: <span className="font-semibold text-[#3B2313]">{book.author}</span>
              </p>
            </div>

            <div className="py-4 border-y border-[#F0E8DC] flex items-baseline justify-between">
              <span className="text-3xl font-mono tabular-nums font-bold text-[#5C3A21]">
                {formatCurrency(book.price)}
              </span>
              <span className="text-xs text-emerald-700 font-medium">Còn hàng · Sẵn sàng giao</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-[#3B2313]">Giới thiệu nội dung sách</h2>
              <p className="text-sm sm:text-base text-[#4A3525] leading-relaxed">
                {book.description}
              </p>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-xs">
              <div>
                <dt className="text-[#8A6F5A]">Nhà xuất bản</dt>
                <dd className="font-medium text-[#2A180D] mt-0.5">
                  {book.publisher || 'NXB BOOKNEST'}
                </dd>
              </div>
              <div>
                <dt className="text-[#8A6F5A]">Số trang</dt>
                <dd className="font-mono tabular-nums font-medium text-[#2A180D] mt-0.5">
                  {book.pages || 240} trang
                </dd>
              </div>
              <div>
                <dt className="text-[#8A6F5A]">Năm xuất bản</dt>
                <dd className="font-mono tabular-nums font-medium text-[#2A180D] mt-0.5">
                  {book.publishYear || 2025}
                </dd>
              </div>
            </dl>

            {/* Quantity & Add to Cart */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#D6C2AE] rounded-lg bg-[#FAF6F0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#3B2313] hover:bg-[#EFE6D8] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-11 text-center text-sm font-mono tabular-nums font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Tăng số lượng"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#3B2313] hover:bg-[#EFE6D8] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(book, quantity)}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3 px-6 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Thêm vào giỏ hàng</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-serif text-2xl font-bold text-[#2A180D]">
            Sách cùng thể loại {book.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBooks.map((rel) => (
              <BookCard
                key={rel.id}
                book={rel}
                onViewDetail={(b) => {
                  setQuantity(1);
                  setImgError(false);
                  onViewDetail(b);
                }}
                onAddToCart={(b) => onAddToCart(b, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

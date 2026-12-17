import { BookOpen, Eye, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Book, STATUS_TAG_LABELS } from '../types';
import { formatCurrency } from '../utils/format';

interface BookCardProps {
  book: Book;
  onViewDetail: (book: Book) => void;
  onAddToCart: (book: Book) => void;
}

export function BookCard({ book, onViewDetail, onAddToCart }: BookCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white border border-[#E8DFD3] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 3:4 Cover Image */}
      <button
        type="button"
        onClick={() => onViewDetail(book)}
        aria-label={`Xem chi tiết ${book.title}`}
        className="relative aspect-[3/4] w-full bg-[#F3ECE1] overflow-hidden text-left cursor-pointer"
      >
        {!imgError ? (
          <img
            src={book.coverImage}
            alt={book.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3ECE1] to-[#E6D9C7]">
            <BookOpen className="w-10 h-10 text-[#7C583E] mb-3" />
            <span className="font-serif text-base font-semibold text-[#3B2313] line-clamp-3">
              {book.title}
            </span>
          </div>
        )}
      </button>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#8A6F5A] font-medium">
            <span className="truncate">{book.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#5C3A21] shrink-0">{STATUS_TAG_LABELS[book.statusTag]}</span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetail(book)}
            className="mt-1.5 text-left block w-full cursor-pointer"
          >
            <h3 className="text-base font-semibold text-[#2A180D] leading-snug line-clamp-2 group-hover:text-[#5C3A21] transition-colors">
              {book.title}
            </h3>
          </button>

          <p className="mt-1 text-xs text-[#6E5644] truncate">{book.author}</p>
        </div>

        <div className="pt-3 border-t border-[#F0E8DC] space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-base font-mono tabular-nums font-bold text-[#3B2313]">
              {formatCurrency(book.price)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetail(book)}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-medium text-[#3B2313] bg-[#FAF6F0] hover:bg-[#F0E8DC] border border-[#E8DFD3] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>Chi tiết</span>
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(book)}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-medium text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Thêm giỏ</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BookCard } from '../components/BookCard';
import { Book, BOOK_CATEGORIES, BookCategory } from '../types';

interface BookListPageProps {
  books: Book[];
  searchQuery: string;
  selectedCategory: BookCategory | 'Tất cả';
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: BookCategory | 'Tất cả') => void;
  onViewDetail: (book: Book) => void;
  onAddToCart: (book: Book) => void;
}

type SortOption = 'default' | 'price-asc' | 'price-desc';

export function BookListPage({
  books,
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  onViewDetail,
  onAddToCart,
}: BookListPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = books.filter((book) => {
      if (selectedCategory !== 'Tất cả' && book.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${book.title} ${book.author} ${book.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [books, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest font-semibold text-[#8A6F5A]">
            Danh mục sản phẩm
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#2A180D] mt-1">
            Danh sách sách
          </h1>
          <p className="text-sm text-[#6E5644] mt-1">
            Tìm kiếm theo tên sách hoặc lọc theo 6 thể loại sách tại BOOKNEST.
          </p>
        </div>

        <p className="text-xs font-mono tabular-nums text-[#7C583E]">
          Hiển thị {filteredBooks.length} / {books.length} cuốn sách
        </p>
      </div>

      {/* Filter & Search Panel */}
      <div className="bg-white border border-[#E8DFD3] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <Search
              className="w-4 h-4 text-[#8A6F5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm kiếm sách theo tên hoặc tác giả..."
              aria-label="Tìm kiếm sách theo tên"
              className="w-full h-11 pl-10 pr-10 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg text-[#2A180D] placeholder:text-[#9B826D] focus:outline-none focus:bg-white focus:border-[#5C3A21]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#8A6F5A] hover:text-[#3B2313] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sắp xếp sách"
              className="w-full h-11 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg text-[#2A180D] focus:outline-none focus:bg-white focus:border-[#5C3A21] cursor-pointer"
            >
              <option value="default">Sắp xếp: Mặc định</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Lọc theo thể loại">
          {(['Tất cả', ...BOOK_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#5C3A21] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0] text-[#5E4736] border border-[#E8DFD3] hover:bg-[#F0E8DC]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Book Grid */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white border border-[#E8DFD3] rounded-xl p-12 text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#2A180D]">
            Không tìm thấy cuốn sách nào phù hợp
          </p>
          <p className="text-sm text-[#6E5644]">
            Hãy thử nhập từ khóa khác hoặc chọn lại danh mục “Tất cả”.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('Tất cả');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold text-[#FAF6F0] bg-[#5C3A21] rounded-lg cursor-pointer"
          >
            Xem toàn bộ sách
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onViewDetail={onViewDetail}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

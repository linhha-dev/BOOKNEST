import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { AuthSession, CartItem, Order } from '../types';
import { formatCurrency } from '../utils/format';
import { validatePhone } from '../utils/validation';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  session: AuthSession | null;
  onClose: () => void;
  onUpdateQuantity: (bookId: string, quantity: number) => void;
  onRemoveItem: (bookId: string) => void;
  onCreateOrder: (payload: {
    customerName: string;
    customerPhone: string;
    shippingAddress: string;
    note: string;
  }) => Order;
}

export function CartDrawer({
  isOpen,
  cart,
  session,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCreateOrder,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (session) {
      setCustomerName((prev) => prev || session.fullName);
      setCustomerPhone((prev) => prev || session.phone || '');
    }
  }, [session]);

  useEffect(() => {
    if (!isOpen) {
      setFormError(null);
      setPlacedOrder(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
  const shippingFee = subtotal === 0 ? 0 : subtotal >= 300000 ? 0 : 25000;
  const totalAmount = subtotal + shippingFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (customerName.trim().length < 2) {
      setFormError('Vui lòng nhập họ tên người nhận (ít nhất 2 ký tự).');
      return;
    }
    if (!validatePhone(customerPhone)) {
      setFormError('Số điện thoại không hợp lệ (8–16 chữ số).');
      return;
    }
    if (shippingAddress.trim().length < 6) {
      setFormError('Vui lòng nhập địa chỉ giao hàng chi tiết.');
      return;
    }

    const order = onCreateOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      shippingAddress: shippingAddress.trim(),
      note: note.trim(),
    });

    setPlacedOrder(order);
    setShippingAddress('');
    setNote('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#2A180D]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className="relative z-50 w-full max-w-md bg-white h-full border-l border-[#E8DFD3] flex flex-col shadow-2xl"
        aria-label="Giỏ hàng"
      >
        <div className="px-6 py-4 border-b border-[#E8DFD3] flex items-center justify-between bg-[#FAF6F0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#5C3A21]" />
            <h2 className="font-serif text-lg font-bold text-[#3B2313]">Giỏ hàng</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#6E5644] hover:bg-[#EFE6D8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {placedOrder ? (
            <div className="p-5 bg-[#FAF6F0] border border-[#E8DFD3] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Tạo đơn hàng mẫu thành công</span>
              </div>
              <p className="font-mono text-sm font-bold text-[#3B2313]">
                Mã đơn: {placedOrder.orderCode}
              </p>
              <p className="text-xs text-[#6E5644] leading-relaxed">
                Đơn hàng của <strong>{placedOrder.customerName}</strong> đã được lưu vào
                LocalStorage với trạng thái <strong>{placedOrder.status}</strong>.
              </p>
              <div className="pt-3 border-t border-[#E8DFD3] flex justify-between text-sm font-bold text-[#2A180D]">
                <span>Tổng thanh toán</span>
                <span className="font-mono tabular-nums text-[#5C3A21]">
                  {formatCurrency(placedOrder.totalAmount)}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg cursor-pointer"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#C2AD99] mx-auto" />
              <p className="text-sm font-semibold text-[#3B2313]">Giỏ hàng đang trống</p>
              <p className="text-xs text-[#8A6F5A] max-w-xs mx-auto">
                Hãy chọn những đầu sách yêu thích từ cửa hàng để thêm vào giỏ hàng.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#F0E8DC]">
                {cart.map((item) => (
                  <li key={item.book.id} className="py-4 first:pt-0 flex gap-3.5">
                    <img
                      src={item.book.coverImage}
                      alt={item.book.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-22 object-cover rounded-lg border border-[#E8DFD3] bg-[#F3ECE1] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-[#2A180D] line-clamp-1">
                        {item.book.title}
                      </h3>
                      <p className="text-xs text-[#8A6F5A]">{item.book.author}</p>
                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="font-mono text-[#6E5644]">
                          {formatCurrency(item.book.price)}
                        </span>
                        <span className="font-mono font-semibold text-[#5C3A21]">
                          Thành tiền: {formatCurrency(item.book.price * item.quantity)}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E8DFD3] rounded-md bg-[#FAF6F0]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.book.id, item.quantity - 1)}
                            aria-label="Giảm số lượng"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#3B2313] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-mono tabular-nums font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.book.id, item.quantity + 1)}
                            aria-label="Tăng số lượng"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#3B2313] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.book.id)}
                          aria-label={`Xóa ${item.book.title}`}
                          className="p-1.5 text-[#8A6F5A] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="p-4 bg-[#FAF6F0] border border-[#E8DFD3] rounded-xl space-y-2 text-sm">
                <div className="flex justify-between text-[#6E5644]">
                  <span>Tạm tính</span>
                  <span className="font-mono tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6E5644]">
                  <span>Phí giao hàng (Miễn phí từ 300k)</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E8DFD3] flex justify-between font-bold text-[#2A180D]">
                  <span>Tổng tiền</span>
                  <span className="font-mono tabular-nums text-base text-[#5C3A21]">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Sample Order Form */}
              <form onSubmit={handleCheckout} noValidate className="space-y-3 pt-2 border-t border-[#F0E8DC]">
                <h3 className="text-sm font-semibold text-[#3B2313]">Tạo đơn hàng mẫu</h3>

                {formError && (
                  <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 p-2.5 rounded-lg">
                    {formError}
                  </p>
                )}

                <div>
                  <label htmlFor="cart-name" className="block text-xs font-medium text-[#3B2313] mb-1">
                    Họ tên người nhận *
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                  />
                </div>

                <div>
                  <label htmlFor="cart-phone" className="block text-xs font-medium text-[#3B2313] mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0912345678"
                    className="w-full h-10 px-3 text-sm font-mono bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                  />
                </div>

                <div>
                  <label htmlFor="cart-addr" className="block text-xs font-medium text-[#3B2313] mb-1">
                    Địa chỉ nhận hàng *
                  </label>
                  <input
                    id="cart-addr"
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Số nhà, đường, quận/huyện, thành phố"
                    className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                  />
                </div>

                <div>
                  <label htmlFor="cart-note" className="block text-xs font-medium text-[#3B2313] mb-1">
                    Ghi chú
                  </label>
                  <input
                    id="cart-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Giao giờ hành chính..."
                    className="w-full h-10 px-3 text-sm bg-[#FAF6F0] border border-[#D6C2AE] rounded-lg focus:outline-none focus:bg-white focus:border-[#5C3A21]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-[#FAF6F0] bg-[#5C3A21] hover:bg-[#462B16] rounded-lg transition-colors cursor-pointer"
                >
                  Tạo đơn hàng mẫu · {formatCurrency(totalAmount)}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

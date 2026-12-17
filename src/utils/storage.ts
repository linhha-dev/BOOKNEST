import { SAMPLE_BOOKS } from '../data/sampleBooks';
import { AuthSession, Book, CartItem, Order, User } from '../types';

const KEYS = {
  BOOKS: 'booknest_books_v1',
  CART: 'booknest_cart_v1',
  USERS: 'booknest_users_v1',
  ORDERS: 'booknest_orders_v1',
  SESSION: 'booknest_session_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function hashDemoPassword(password: string): string {
  // Client-side demo hash so raw plaintext passwords are never stored in LocalStorage
  let h1 = 0x811c9dc5;
  let h2 = 5381;
  for (let i = 0; i < password.length; i += 1) {
    const code = password.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 = (Math.imul(h2, 33) ^ code) >>> 0;
  }
  return `bn_hash_${(h1 >>> 0).toString(16)}_${h2.toString(16)}_${password.length}`;
}

export const BooknestStorage = {
  loadBooks(): Book[] {
    try {
      const raw = window.localStorage.getItem(KEYS.BOOKS);
      if (raw === null) {
        this.saveBooks(SAMPLE_BOOKS);
        return SAMPLE_BOOKS;
      }
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed) || parsed.length === 0) {
        this.saveBooks(SAMPLE_BOOKS);
        return SAMPLE_BOOKS;
      }
      return parsed as Book[];
    } catch {
      return SAMPLE_BOOKS;
    }
  },

  saveBooks(books: Book[]): void {
    safeWrite(KEYS.BOOKS, books);
  },

  resetBooksToSample(): Book[] {
    this.saveBooks(SAMPLE_BOOKS);
    return SAMPLE_BOOKS;
  },

  loadCart(): CartItem[] {
    const data = safeRead<unknown>(KEYS.CART, []);
    return Array.isArray(data) ? (data as CartItem[]) : [];
  },

  saveCart(cart: CartItem[]): void {
    safeWrite(KEYS.CART, cart);
  },

  loadUsers(): User[] {
    const data = safeRead<unknown>(KEYS.USERS, []);
    return Array.isArray(data) ? (data as User[]) : [];
  },

  saveUsers(users: User[]): void {
    safeWrite(KEYS.USERS, users);
  },

  loadOrders(): Order[] {
    const data = safeRead<unknown>(KEYS.ORDERS, []);
    return Array.isArray(data) ? (data as Order[]) : [];
  },

  saveOrders(orders: Order[]): void {
    safeWrite(KEYS.ORDERS, orders);
  },

  loadSession(): AuthSession | null {
    const session = safeRead<AuthSession | null>(KEYS.SESSION, null);
    if (session && session.userId && session.email) {
      return session;
    }
    return null;
  },

  saveSession(session: AuthSession): void {
    safeWrite(KEYS.SESSION, session);
  },

  clearSession(): void {
    try {
      window.localStorage.removeItem(KEYS.SESSION);
    } catch {
      // Ignore errors
    }
  },
};

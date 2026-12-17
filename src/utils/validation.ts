import { BookCategory } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{8,16}$/;

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  return PHONE_REGEX.test(phone.trim());
}

export interface RegisterValidationInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export function validateRegisterInput(input: RegisterValidationInput): string | null {
  if (input.fullName.trim().length < 2) {
    return 'Họ tên phải có ít nhất 2 ký tự.';
  }
  if (!validateEmail(input.email)) {
    return 'Địa chỉ email không đúng định dạng.';
  }
  if (input.phone.trim() && !validatePhone(input.phone)) {
    return 'Số điện thoại không hợp lệ (8–16 chữ số).';
  }
  if (input.password.length < 6) {
    return 'Mật khẩu cần tối thiểu 6 ký tự.';
  }
  if (input.password !== input.confirmPassword) {
    return 'Mật khẩu xác nhận không khớp.';
  }
  return null;
}

export interface BookFormValidationInput {
  title: string;
  author: string;
  category: BookCategory;
  price: string;
  description: string;
}

export function validateBookForm(input: BookFormValidationInput): string | null {
  if (input.title.trim().length < 2) {
    return 'Vui lòng nhập tên sách (tối thiểu 2 ký tự).';
  }
  if (input.author.trim().length < 2) {
    return 'Vui lòng nhập tên tác giả.';
  }
  const numericPrice = Number(input.price);
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    return 'Giá bán phải lớn hơn 0.';
  }
  if (input.description.trim().length < 5) {
    return 'Vui lòng nhập mô tả nội dung sách (ít nhất 5 ký tự).';
  }
  return null;
}

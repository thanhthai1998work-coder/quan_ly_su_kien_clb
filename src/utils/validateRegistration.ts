import type {
  Registration,
  RegistrationFormErrors,
  RegistrationFormValues,
} from '../types/registration'

/** Luật validate của form đăng ký tham gia. Cần danh sách hiện có để kiểm tra trùng email */
export function validateRegistration(
  values: RegistrationFormValues,
  registrations: Registration[],
): RegistrationFormErrors {
  const errors: RegistrationFormErrors = {}

  const fullNameLength = values.fullName.trim().length
  if (fullNameLength === 0) {
    errors.fullName = 'Vui lòng nhập họ và tên'
  } else if (fullNameLength < 2 || fullNameLength > 50) {
    errors.fullName = 'Họ và tên phải từ 2 đến 50 ký tự'
  }

  const email = values.email.trim().toLowerCase()
  if (!email) {
    errors.email = 'Vui lòng nhập email'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Email phải có dạng ten@example.com'
  } else if (registrations.some((registration) => registration.email.toLowerCase() === email)) {
    errors.email = 'Email này đã đăng ký sự kiện'
  }

  return errors
}

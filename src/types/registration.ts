/** Một người đăng ký tham gia sự kiện */
export interface Registration {
  id: string
  /** id của sự kiện mà người này đăng ký */
  eventId: string
  fullName: string
  email: string
}

export type RegistrationInput = Omit<Registration, 'id'>

export interface RegistrationFormValues {
  fullName: string
  email: string
}

export type RegistrationFormErrors = Partial<Record<keyof RegistrationFormValues, string>>

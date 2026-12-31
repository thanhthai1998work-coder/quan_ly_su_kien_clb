import { useState, type ChangeEvent, type FocusEvent, type SubmitEvent } from 'react'
import { useToast } from '../contexts/toastContext'
import { getErrorMessage } from '../services/apiError'
import { createRegistration } from '../services/registrationService'
import type { Registration, RegistrationFormValues } from '../types/registration'
import { validateRegistration } from '../utils/validateRegistration'
import { TextField } from './TextField'

interface RegistrationFormProps {
  eventId: string
  registrations: Registration[]
  /** Chạy sau khi đăng ký thành công để tải lại danh sách */
  onRegistered: () => void
}

type FieldName = keyof RegistrationFormValues

/** Cách hoạt động giống EventForm: state giữ giá trị, lỗi tính lại mỗi lần render */
export function RegistrationForm({ eventId, registrations, onRegistered }: RegistrationFormProps) {
  const showToast = useToast()
  const [values, setValues] = useState<RegistrationFormValues>({ fullName: '', email: '' })
  const [touched, setTouched] = useState<FieldName[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const errors = validateRegistration(values, registrations)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const name = event.target.name as FieldName
    setTouched((current) => [...current, name])
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    if (Object.keys(errors).length > 0) {
      setTouched(['fullName', 'email'])
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    try {
      const fullName = values.fullName.trim()
      await createRegistration({ eventId, fullName, email: values.email.trim() })
      showToast(`Đã đăng ký cho ${fullName}`)
      onRegistered()
    } catch (error) {
      setSubmitError(getErrorMessage(error))
      setIsSubmitting(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <TextField
        label="Họ và tên"
        name="fullName"
        value={values.fullName}
        error={touched.includes('fullName') ? errors.fullName : undefined}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        value={values.email}
        error={touched.includes('email') ? errors.email : undefined}
        onChange={handleChange}
        onBlur={handleBlur}
        className="mt-2"
      />
      {submitError && (
        <p role="alert" className="text-holiday mb-2 font-medium">
          {submitError}
        </p>
      )}
      <button type="submit" className="btn btn-primary mt-2" disabled={isSubmitting}>
        {isSubmitting ? 'Đang đăng ký…' : 'Đăng ký tham gia'}
      </button>
    </form>
  )
}

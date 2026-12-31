import { useState, type ChangeEvent, type FocusEvent, type SubmitEvent } from 'react'
import { Link } from 'react-router'
import { getErrorMessage } from '../services/apiError'
import type { ClubEventInput, EventFormValues } from '../types/event'
import { getToday } from '../utils/date'
import { toEventInput } from '../utils/eventForm'
import { validateEvent } from '../utils/validateEvent'
import { TextField } from './TextField'

interface EventFormProps {
  initialValues: EventFormValues
  /** true khi thêm mới: áp dụng thêm luật ngày tổ chức không ở quá khứ */
  isCreate: boolean
  submitLabel: string
  /** Đường dẫn của nút Hủy */
  cancelTo: string
  /** Gọi API và chuyển trang. Nếu ném lỗi thì form hiện thông báo và cho gửi lại */
  onSubmit: (input: ClubEventInput) => Promise<void>
}

type FieldName = keyof EventFormValues

/** Form dùng chung cho trang thêm mới và trang chỉnh sửa */
export function EventForm({
  initialValues,
  isCreate,
  submitLabel,
  cancelTo,
  onSubmit,
}: EventFormProps) {
  const [values, setValues] = useState(initialValues)
  // Những ô người dùng đã rời khỏi. Chỉ hiện lỗi của các ô này
  const [touched, setTouched] = useState<FieldName[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Tính lại ở mỗi lần render nên lỗi luôn khớp với giá trị hiện tại, không cần lưu vào state
  const errors = validateEvent(values, { isCreate })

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

    const invalidFields = Object.keys(errors) as FieldName[]
    if (invalidFields.length > 0) {
      setTouched(invalidFields)
      // Đưa con trỏ tới ô sai đầu tiên
      const firstInvalid = event.currentTarget.elements.namedItem(invalidFields[0])
      if (firstInvalid instanceof HTMLInputElement) firstInvalid.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit(toEventInput(values))
    } catch (error) {
      setSubmitError(getErrorMessage(error))
      setIsSubmitting(false)
    }
  }

  /** Các thuộc tính giống nhau của mọi ô nhập */
  function getFieldProps(name: FieldName) {
    return {
      name,
      value: values[name],
      error: touched.includes(name) ? errors[name] : undefined,
      onChange: handleChange,
      onBlur: handleBlur,
    }
  }

  return (
    // noValidate tắt thông báo lỗi có sẵn của trình duyệt để dùng thông báo tự viết
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border-line grid gap-x-5 gap-y-2 rounded-lg border bg-white p-4 sm:grid-cols-2 sm:p-6"
    >
      <TextField
        label="Tên sự kiện"
        className="sm:col-span-2"
        autoComplete="off"
        {...getFieldProps('name')}
      />
      <TextField
        label="Ngày tổ chức"
        type="date"
        className="sm:col-span-2"
        min={isCreate ? getToday() : undefined}
        max="9999-12-31"
        {...getFieldProps('date')}
      />
      <TextField label="Giờ bắt đầu" type="time" {...getFieldProps('startTime')} />
      <TextField label="Giờ kết thúc" type="time" {...getFieldProps('endTime')} />

      <fieldset className="mb-6 sm:col-span-2">
        <legend className="mb-1.5 font-semibold">Hình thức</legend>
        <div className="flex flex-wrap gap-3">
          <ModeOption
            value="offline"
            label="Trực tiếp"
            checked={values.mode === 'offline'}
            onChange={handleChange}
          />
          <ModeOption
            value="online"
            label="Trực tuyến"
            checked={values.mode === 'online'}
            onChange={handleChange}
          />
        </div>
      </fieldset>

      {values.mode === 'offline' ? (
        <TextField
          key="location"
          label="Địa điểm"
          className="sm:col-span-2"
          {...getFieldProps('location')}
        />
      ) : (
        <TextField
          key="meetingUrl"
          label="Đường dẫn tham gia"
          type="url"
          placeholder="https://"
          className="sm:col-span-2"
          {...getFieldProps('meetingUrl')}
        />
      )}

      <TextField
        label="Số chỗ tối đa"
        type="number"
        min={1}
        max={500}
        step={1}
        className="sm:col-span-2"
        {...getFieldProps('maxSeats')}
      />

      {submitError && (
        <p role="alert" className="text-holiday font-medium sm:col-span-2">
          {submitError}
        </p>
      )}

      <div className="mt-2 flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Đang lưu…' : submitLabel}
        </button>
        <Link to={cancelTo} className="btn btn-secondary">
          Hủy
        </Link>
      </div>
    </form>
  )
}

interface ModeOptionProps {
  value: EventFormValues['mode']
  label: string
  checked: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

function ModeOption({ value, label, checked, onChange }: ModeOptionProps) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md border px-4 font-medium ${
        checked ? 'border-leaf bg-leaf/10' : 'border-line bg-white'
      }`}
    >
      <input
        type="radio"
        name="mode"
        value={value}
        checked={checked}
        onChange={onChange}
        className="accent-leaf size-4"
      />
      {label}
    </label>
  )
}

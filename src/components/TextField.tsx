import type { ComponentProps } from 'react'

/** Nhận mọi thuộc tính của thẻ input (type, value, onChange, onBlur...) cộng thêm label và error */
interface TextFieldProps extends ComponentProps<'input'> {
  name: string
  label: string
  error?: string
}

export function TextField({ name, label, error, className = '', ...inputProps }: TextFieldProps) {
  const errorId = `${name}-error`

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 w-full rounded-md border px-3 ${
          error ? 'border-holiday bg-holiday/5 ring-holiday ring-1' : 'border-line bg-white'
        }`}
        {...inputProps}
      />
      {/* Luôn chừa sẵn một dòng để form không bị nhảy khi lỗi hiện ra */}
      <p id={errorId} className="text-holiday mt-1 min-h-5 text-sm font-medium">
        {error}
      </p>
    </div>
  )
}

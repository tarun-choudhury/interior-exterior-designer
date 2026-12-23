import { ChangeEvent } from 'react'

interface FieldProps {
  id: string
  label: string
  type: 'text' | 'tel' | 'email' | 'textarea'
  autoComplete?: string
  placeholder?: string
  hint?: string
  optional?: boolean
  value: string
  setValue: (value: string) => void
  isValid: (value: string) => boolean
  invalid: boolean
  setInvalid: (invalid: boolean) => void
  error: string
}

const Field = ({
  id,
  label,
  type,
  autoComplete,
  placeholder,
  hint,
  optional = false,
  value,
  setValue,
  isValid,
  invalid,
  setInvalid,
  error
}: FieldProps) => {
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValue(e.target.value)
    // Only clear the message here, a new one waits until they leave the field
    if (!e.target.value.trim() || isValid(e.target.value)) setInvalid(false)
  }

  const handleBlur = () => {
    if (value.trim() && !isValid(value)) setInvalid(true)
  }

  const props = {
    'aria-describedby': invalid ? `${id}-error` : undefined,
    'aria-invalid': invalid,
    autoComplete,
    id,
    placeholder,
    required: !optional,
    value,
    onBlur: handleBlur,
    onChange: handleChange
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
        {optional && (
          <span className="font-normal text-30-light"> (optional)</span>
        )}
      </label>
      {type === 'textarea' ? (
        <textarea
          {...props}
          className={`form-input min-h-32 resize-y ${invalid && 'border-30-dark'}`}
        ></textarea>
      ) : (
        <input
          {...props}
          className={`form-input ${invalid && 'border-30-dark'}`}
          type={type}
        />
      )}
      {invalid && (
        <p className="text-sm text-30-dark" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
      {hint && !invalid && <p className="text-sm text-30-light">{hint}</p>}
    </div>
  )
}

export default Field

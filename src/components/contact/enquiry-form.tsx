'use client'
import { ChangeEvent, FormEvent, useRef, useState } from 'react'
import { toast } from 'react-hot-toast'

import Button from '@/common/button'
import { siteUrl } from '@/helpers/site'
import useSendEmail from '@/hooks/use-send-email'
import isOptionalPhone from '@/utils/is-optional-phone'

const EnquiryForm = () => {
  const { loading, sendEmail } = useSendEmail()
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [phoneError, setPhoneError] = useState<boolean>(false)
  const [message, setMessage] = useState<string>('')
  const [website, setWebsite] = useState<string>('')
  const phoneRef = useRef<HTMLInputElement>(null)

  const handlePhoneChange = (value: string) => {
    setPhone(value)
    // Only clear the message here, a new one waits until they leave the field
    if (isOptionalPhone(value)) setPhoneError(false)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return
    else if (!name || !email || !message)
      toast.error('Name, email and message are all required')
    else if (!isOptionalPhone(phone)) {
      setPhoneError(true)
      phoneRef.current?.focus()
    } else {
      // /api/email takes item fields, so the enquiry is sent in them
      const success = await sendEmail({
        from: email,
        subject: `New enquiry from the website: ${name}`,
        message: {
          title: `Enquiry from ${name}`,
          image_url: `${siteUrl}/contact-us`,
          price: 'Not given',
          desc: `${message}\n\nName: ${name}`
        },
        phone,
        website
      })
      if (success) {
        setName('')
        setPhone('')
        setMessage('')
      }
    }
  }

  return (
    <form
      aria-labelledby="enquiry-title"
      className="flex flex-col gap-5 border border-60 bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-semibold" id="enquiry-title">
          Send an enquiry
        </h2>
        <p className="text-30-light">
          Tell us about your room and we&apos;ll reply by email.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium" htmlFor="enquiry-name">
            Name
          </label>
          <input
            required
            autoComplete="name"
            className="form-input"
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)
            }
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium" htmlFor="enquiry-phone">
            Phone <span className="font-normal text-30-light">(optional)</span>
          </label>
          <input
            ref={phoneRef}
            aria-describedby={phoneError ? 'enquiry-phone-error' : undefined}
            aria-invalid={phoneError}
            autoComplete="tel"
            className={`form-input ${phoneError && 'border-30-dark'}`}
            id="enquiry-phone"
            inputMode="tel"
            type="tel"
            value={phone}
            onBlur={() => setPhoneError(!isOptionalPhone(phone))}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handlePhoneChange(e.target.value)
            }
          />
          {phoneError && (
            <p
              className="text-sm text-30-dark"
              id="enquiry-phone-error"
              role="alert"
            >
              Enter a valid phone number, like 98765 43210
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium" htmlFor="enquiry-from">
          Email
        </label>
        <input
          required
          autoComplete="email"
          className="form-input"
          id="enquiry-from"
          type="email"
          value={email}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium" htmlFor="enquiry-message">
          Message
        </label>
        <textarea
          required
          className="form-input min-h-32 resize-y"
          id="enquiry-message"
          placeholder="Which room, rough size, and anything you have in mind"
          value={message}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
            setMessage(e.target.value)
          }
        ></textarea>
      </div>
      {/* Pressing the button must not leave the phone field, its message would push the button away before the click */}
      <div onMouseDown={(e) => e.preventDefault()}>
        <Button
          loading={loading}
          onclick={() => {}}
          text="Send enquiry"
          type="submit"
          width={0}
        />
      </div>
      {/* Hidden from people, only bots fill it in */}
      <input
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
        name="website"
        tabIndex={-1}
        type="text"
        value={website}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setWebsite(e.target.value)
        }
      />
    </form>
  )
}

export default EnquiryForm

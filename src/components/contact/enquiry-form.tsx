'use client'
import { ChangeEvent, FormEvent, useState } from 'react'

import Button from '@/common/button'
import Field from '@/common/field'
import { siteUrl } from '@/helpers/site'
import useSendEmail from '@/hooks/use-send-email'
import isEmail from '@/utils/is-email'
import isOptionalPhone from '@/utils/is-optional-phone'

const isFilled = (value: string) => {
  return value.trim() !== ''
}

const EnquiryForm = () => {
  const { loading, sendEmail } = useSendEmail()
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [website, setWebsite] = useState<string>('')
  const [errors, setErrors] = useState({
    name: false,
    phone: false,
    email: false,
    message: false
  })

  // Moving the focus on submit also blurs a field, so build on the latest errors
  const setError = (field: keyof typeof errors, invalid: boolean) => {
    setErrors((prev) => ({ ...prev, [field]: invalid }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return

    // In the order the fields are shown, so the first wrong one gets the focus
    const nextErrors = {
      name: !isFilled(name),
      phone: !isOptionalPhone(phone),
      email: !isEmail(email),
      message: !isFilled(message)
    }
    const wrong = Object.entries(nextErrors).find(([, invalid]) => invalid)
    setErrors(nextErrors)

    if (wrong)
      e.currentTarget
        .querySelector<HTMLElement>(`#enquiry-${wrong[0]}`)
        ?.focus()
    else {
      // /api/email takes item fields, so the enquiry is sent in them
      const success = await sendEmail({
        from: email.trim(),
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
      noValidate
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
        <Field
          autoComplete="name"
          error="Enter your name"
          id="enquiry-name"
          invalid={errors.name}
          isValid={isFilled}
          label="Name"
          setInvalid={(invalid) => setError('name', invalid)}
          setValue={setName}
          type="text"
          value={name}
        />
        <Field
          optional
          autoComplete="tel"
          error="Enter a valid phone number, like 90079 92282"
          id="enquiry-phone"
          invalid={errors.phone}
          isValid={isOptionalPhone}
          label="Phone"
          setInvalid={(invalid) => setError('phone', invalid)}
          setValue={setPhone}
          type="tel"
          value={phone}
        />
      </div>
      <Field
        autoComplete="email"
        error="Enter a valid email address, like name@example.com"
        id="enquiry-email"
        invalid={errors.email}
        isValid={isEmail}
        label="Email"
        setInvalid={(invalid) => setError('email', invalid)}
        setValue={setEmail}
        type="email"
        value={email}
      />
      <Field
        error="Enter your message"
        id="enquiry-message"
        invalid={errors.message}
        isValid={isFilled}
        label="Message"
        placeholder="Which room, rough size, and anything you have in mind"
        setInvalid={(invalid) => setError('message', invalid)}
        setValue={setMessage}
        type="textarea"
        value={message}
      />
      {/* Pressing the button must not leave a field, its message would push the button away before the click */}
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

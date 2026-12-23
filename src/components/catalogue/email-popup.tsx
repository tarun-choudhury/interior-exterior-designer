import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react'

import XClose from '@/assets/svg/x-close'
import Button from '@/common/button'
import Field from '@/common/field'
import isEmail from '@/utils/is-email'

interface EmailPopupProps {
  popup: boolean
  setPopup: (value: boolean) => void
  email: string
  setEmail: (value: string) => void
  website: string
  setWebsite: (value: string) => void
  userEmail: string
  itemTitle: string
  loading: boolean
  handleClick: () => void
  handleChangeEmail: () => void
}

const EmailPopup = ({
  popup,
  setPopup,
  email,
  setEmail,
  website,
  setWebsite,
  userEmail,
  itemTitle,
  loading,
  handleClick,
  handleChangeEmail
}: EmailPopupProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [invalid, setInvalid] = useState(false)

  // A modal dialog keeps Tab inside it, focus goes back to the enquiry button on close
  useEffect(() => {
    if (!popup) return
    const trigger = document.activeElement as HTMLElement | null
    dialogRef.current?.showModal()
    dialogRef.current
      ?.querySelector<HTMLInputElement>('#enquiry-email')
      ?.focus()
    return () => {
      trigger?.focus()
    }
  }, [popup])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (userEmail === '' && !isEmail(email)) {
      setInvalid(true)
      e.currentTarget.querySelector<HTMLElement>('#enquiry-email')?.focus()
    } else handleClick()
  }

  return (
    <>
      {popup && (
        <dialog
          ref={dialogRef}
          aria-labelledby="email-popup-title"
          className="w-[calc(100vw-2rem)] max-w-md border border-60 bg-white p-0 text-60-dark shadow-lg backdrop:bg-60-dark/40"
          onCancel={(e) => {
            e.preventDefault()
            setPopup(false)
          }}
        >
          <form
            noValidate
            className="flex flex-col gap-5 p-6"
            onMouseDown={(e) => {
              // Pressing a button must not leave the field, its message would move the button away before the click
              if ((e.target as HTMLElement).closest('button'))
                e.preventDefault()
            }}
            onSubmit={handleSubmit}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2
                  className="font-serif text-2xl font-semibold"
                  id="email-popup-title"
                >
                  Enquire by email
                </h2>
                <p className="text-30-light">{itemTitle}</p>
              </div>
              <button
                aria-label="Close"
                className="-mr-2 -mt-2 flex size-12 shrink-0 items-center justify-center transition-colors hover:bg-60-light"
                type="button"
                onClick={() => {
                  setPopup(false)
                }}
              >
                <XClose stroke="stroke-current" />
              </button>
            </div>

            {userEmail === '' ? (
              <Field
                autoComplete="email"
                error="Enter a valid email address, like name@example.com"
                hint="We'll reply to this address about the design."
                id="enquiry-email"
                invalid={invalid}
                isValid={isEmail}
                label="Your email"
                placeholder="you@example.com"
                setInvalid={setInvalid}
                setValue={setEmail}
                type="email"
                value={email}
              />
            ) : (
              <div className="flex flex-col gap-1">
                <p className="text-sm text-30-light">
                  We&apos;ll reply to you at
                </p>
                <p className="break-all font-medium">{userEmail}</p>
                <button
                  className="w-fit text-sm text-30 underline underline-offset-4 hover:text-30-dark"
                  disabled={loading}
                  type="button"
                  onClick={handleChangeEmail}
                >
                  Change email
                </button>
              </div>
            )}

            <Button
              loading={loading}
              onclick={() => {}}
              text="Send enquiry"
              type="submit"
              width={0}
            />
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
        </dialog>
      )}
    </>
  )
}

export default EmailPopup

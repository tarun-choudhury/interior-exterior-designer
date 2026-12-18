import XClose from '@/assets/svg/x-close'
import Button from '@/common/button'

interface ConfirmPopupProps {
  popup: boolean
  setPopup: (value: boolean) => void
  text: string
  loading: boolean
  handleConfirm: () => void
}

const ConfirmPopup = ({
  popup,
  setPopup,
  text,
  loading,
  handleConfirm
}: ConfirmPopupProps) => {
  return (
    <>
      {popup && (
        <div className="fixed left-1/2 top-1/3 z-20 w-[calc(100vw-2rem)] max-w-7xl -translate-x-1/2 -translate-y-1/3 space-y-4 bg-white p-4 shadow-lg outline outline-1 outline-30 sm:w-96">
          <button
            className="ml-auto block w-fit transition-all hover:scale-105"
            onClick={() => {
              setPopup(false)
            }}
          >
            <XClose stroke="stroke-30" />
          </button>
          <div className="space-y-4 p-6 pt-0">
            <h1 className="text-center text-xl">{text}</h1>
            <h1 className="text-center text-sm text-30-light">
              Their images are deleted too. This can&apos;t be undone.
            </h1>
            <div className="flex justify-center gap-4 py-1">
              <Button
                loading={loading}
                onclick={handleConfirm}
                text="Delete"
                type="button"
                width={8}
              />
              <Button
                loading={false}
                onclick={() => {
                  setPopup(false)
                }}
                text="Cancel"
                type="button"
                width={8}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ConfirmPopup

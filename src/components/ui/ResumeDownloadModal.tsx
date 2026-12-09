import { useEffect, useRef } from 'react'
import { SparkIcon } from './SocialIcons'

interface ResumeDownloadModalProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ResumeDownloadModal({
  isOpen,
  onConfirm,
  onCancel,
}: ResumeDownloadModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
      cancelBtnRef.current?.focus()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-dialog-title"
      aria-describedby="resume-dialog-message"
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onCancel()
        }
      }}
      className="resume-dialog m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-gesso-border border-t-4 border-t-ember bg-gesso-surface p-0 text-petrol-deep shadow-xl"
    >
      <div className="space-y-4 p-6">
        <div className="flex items-center gap-2">
          <SparkIcon className="h-4 w-4 text-ember" />
          <h2
            id="resume-dialog-title"
            className="font-display text-xl font-bold text-petrol"
          >
            Download Resume
          </h2>
        </div>

        <p
          id="resume-dialog-message"
          className="text-sm leading-relaxed text-petrol-deep sm:text-base"
        >
          Do you want to download Naresh’s resume?
        </p>

        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="btn-secondary inline-flex min-h-10 items-center justify-center rounded-full px-5 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-primary inline-flex min-h-10 items-center justify-center rounded-full px-5 text-sm font-medium"
          >
            OK
          </button>
        </div>
      </div>
    </dialog>
  )
}

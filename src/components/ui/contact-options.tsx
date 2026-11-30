"use client"

import { useId, useRef, type ReactNode } from "react"
import { track } from "@vercel/analytics"
import { CalendlyIcon, WhatsAppIcon } from "@/components/ui/contact-brand-icons"

export const CALENDLY_URL = "https://calendly.com/kingvic7"
export const WHATSAPP_URL = "https://wa.me/60199195314"

export function CalendlyLink({ location, className, onChoose, children }: {
  location: string
  className?: string
  onChoose?: () => void
  children: ReactNode
}) {
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        track("calendly_click", { location })
        onChoose?.()
      }}
    >
      <span className="inline-flex min-w-0 items-center gap-2">
        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white" aria-hidden="true">
          <CalendlyIcon className="size-4" />
        </span>
        <span>{children}</span>
      </span>
    </a>
  )
}

export function ContactOptions({ whatsappHref = WHATSAPP_URL, location, packageName, onChoose }: {
  whatsappHref?: string
  location: string
  packageName?: string
  onChoose?: () => void
}) {
  const linkClass = "flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border px-3 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"

  return (
    <div className="grid gap-2">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkClass} border-transparent bg-[#25D366] text-[#10331d] hover:bg-[#20c55e]`}
        onClick={() => {
          track("whatsapp_click", packageName ? { location, package: packageName } : { location })
          onChoose?.()
        }}
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        <span>Message on WhatsApp</span>
      </a>
      <CalendlyLink location={location} className={`${linkClass} border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface)]`} onChoose={onChoose}>
        Book on Calendly
      </CalendlyLink>
    </div>
  )
}

export function ContactButton({ whatsappHref, location, packageName, className, children }: {
  whatsappHref?: string
  location: string
  packageName?: string
  className?: string
  children: ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button type="button" aria-haspopup="dialog" className={className} onClick={() => dialogRef.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-sm overflow-auto rounded-[var(--radius-panel)] border border-[var(--color-border)] bg-white p-0 text-left text-[var(--color-ink)] shadow-xl backdrop:bg-black/45"
        onClick={event => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div className="p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <h2 id={titleId} className="self-center font-serif text-2xl tracking-tight">How would you like to get in touch?</h2>
            <button
              type="button"
              aria-label="Close contact options"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-border)] text-2xl leading-none hover:bg-[var(--color-surface)] focus-visible:outline-2"
              onClick={close}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <ContactOptions whatsappHref={whatsappHref} location={location} packageName={packageName} onChoose={close} />
        </div>
      </dialog>
    </>
  )
}

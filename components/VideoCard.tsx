"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CloseIcon } from "./Icons";

type Props = { src: string; thumb: string; label: string; title: string };

// A thumbnail that opens the film in a native modal <dialog>: the page behind is inert,
// focus stays in the dialog (also when it is inside the player) and Escape closes it.
// The film only loads on request.
export default function VideoCard({ src, thumb, label, title }: Props) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = openerRef.current;
    return () => {
      document.body.style.overflow = prev;
      opener?.focus();
    };
  }, [open]);

  return (
    <div className="vwrap">
      <button ref={openerRef} type="button" className="vcard" onClick={() => setOpen(true)} aria-label={`Watch: ${title}`}>
        <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" loading="lazy" />
      </button>
      <span className="vcard__label" aria-hidden="true">
        {label}
      </span>
      {open && (
        <dialog ref={dialogRef} className="lightbox" aria-label={title} onClose={() => setOpen(false)} onClick={() => setOpen(false)}>
          <button ref={closeRef} type="button" className="lightbox__close" aria-label="Close video" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
          <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          </div>
        </dialog>
      )}
    </div>
  );
}

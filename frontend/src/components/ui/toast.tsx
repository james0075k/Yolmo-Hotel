"use client";

import { Toaster as Sonner, toast } from "sonner";

/** Themed toasts. Copy rule: same verb as the action ("Send enquiry" → "Enquiry sent"). */
export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      offset={{ bottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-[min(92vw,26rem)] items-start gap-3 bg-shade px-5 py-4 text-on-band shadow-float font-sans text-sm",
          title: "font-medium tracking-wide",
          description: "text-caption text-band-muted",
          actionButton:
            "eyebrow ms-auto border border-on-band px-3 py-1.5 text-on-band hover:bg-on-band hover:text-shade",
          // Errors stay a black bar; the icon + border carry the meaning (colour is never the only signal).
          error: "border-s-2 border-danger",
        },
      }}
    />
  );
}

export { toast };

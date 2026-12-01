import { bookingUrl } from "@/lib/site";

/** Booking button fixed to the bottom edge on phones. */
export function MobileCtaBar({ label }: { label: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden">
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="button-primary w-full"
      >
        {label}
      </a>
    </div>
  );
}

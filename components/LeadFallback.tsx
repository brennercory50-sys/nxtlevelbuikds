/** Shown when a form could not send, so the visitor can still reach us without retyping. */
export default function LeadFallback({ message, mailto }: { message: string; mailto: string }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4">
      <p className="text-[13px] text-red-700 font-semibold mb-3">{message}</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <a href="tel:+13863164008" className="min-h-[44px] flex-1 inline-flex items-center justify-center rounded-lg bg-dark px-4 text-[13px] font-bold text-white">Call (386) 316-4008</a>
        <a href={mailto} className="min-h-[44px] flex-1 inline-flex items-center justify-center rounded-lg border border-[#d1d5db] bg-white px-4 text-[13px] font-bold text-dark">Email it instead</a>
      </div>
    </div>
  );
}

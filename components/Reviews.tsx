import { reviews, GOOGLE_REVIEW_URL } from '@/lib/reviews';

const promises = [
  { title: 'Price before any work starts', desc: 'You get a clear quote after a free call. No surprise invoices.' },
  { title: 'Built by one local person', desc: 'You deal with me directly, here in Daytona Beach, from first call to launch.' },
  { title: 'Clear project timeline', desc: 'We agree on a timeline around your scope and content before work begins.' },
  { title: 'Support after launch', desc: 'Hosting, updates and fixes are covered on the monthly plan.' },
];

const Star = ({ on }: { on: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={on ? '#f59e0b' : '#e5e7eb'} aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default function Reviews() {
  return (
    <section className="bg-white py-16 md:py-20 border-b border-[#e5e7eb]">
      <div className="container-site">
        <p className="eyebrow text-center">Why Work With Me</p>
        <h2 className="section-title text-[clamp(26px,3.5vw,40px)] text-center mb-10">
          Straight Answers. <span className="text-accent">Real Work.</span>
        </h2>

        {reviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {reviews.map(r => (
              <figure key={r.name + r.quote.slice(0, 20)} className="bg-[#f8f9fc] border border-[#e5e7eb] rounded-2xl p-6 flex flex-col">
                {r.stars && (
                  <div className="flex gap-0.5 mb-3" aria-label={`${r.stars} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => <Star key={i} on={i < r.stars!} />)}
                  </div>
                )}
                <blockquote className="text-[15px] text-dark leading-relaxed flex-1">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-[13px]">
                  <span className="font-bold text-dark">{r.name}</span>
                  <span className="text-muted"> · {r.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {promises.map(p => (
            <div key={p.title} className="border border-[#e5e7eb] rounded-2xl p-6">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-accent flex items-center justify-center mb-4" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <h3 className="font-bold text-[15px] text-dark mb-1.5">{p.title}</h3>
              <p className="text-[14px] text-muted leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent2 text-white font-bold text-[14px] px-7 py-3.5 rounded-lg transition-colors"
          >
            Worked with me? Leave a Google review ↗
          </a>
        </div>
      </div>
    </section>
  );
}

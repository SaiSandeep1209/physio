import Section from './ui/Section.jsx'

// Placeholder in place of a live Google Maps embed — an embed needs a real,
// geocodable address, which isn't available yet (see build brief §9). Swap
// the div below for an <iframe src="...output=embed"> once the clinic's
// real address is confirmed.
export default function MapSection() {
  return (
    <Section id="map" className="bg-surface">
      <div className="container-x">
        <div className="relative flex h-[360px] items-center justify-center overflow-hidden rounded-card bg-ink/5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(20,38,31,0.07) 0, rgba(20,38,31,0.07) 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, rgba(20,38,31,0.07) 0, rgba(20,38,31,0.07) 1px, transparent 1px, transparent 32px)',
            }}
          />
          <div className="relative flex flex-col items-center gap-3 text-center">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#1F7A5C" strokeWidth="1.6">
              <path d="M12 22s7-7.2 7-12.5A7 7 0 005 9.5C5 14.8 12 22 12 22z" strokeLinejoin="round" />
              <circle cx="12" cy="9.5" r="2.6" />
            </svg>
            <p className="font-medium text-ink">123 Recovery Lane, Suite 4</p>
            <a
              href="https://maps.google.com"
              className="text-sm font-medium text-primary underline underline-offset-4"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}

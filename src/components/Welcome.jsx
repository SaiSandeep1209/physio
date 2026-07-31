import Section from './ui/Section.jsx'

export default function Welcome() {
  return (
    <Section className="bg-bg">
      <div className="container-x max-w-2xl">
        <p className="eyebrow">Welcome</p>
        <p className="mt-4 font-display text-2xl leading-snug text-ink sm:text-3xl">
          For over two decades, Dr. Sruthi Physiotherapy Clinic has treated recovery as a craft, not a
          checklist. Every plan starts with where your body actually is today —
          not a generic protocol — and builds forward from there, one honest
          session at a time.
        </p>
      </div>
    </Section>
  )
}

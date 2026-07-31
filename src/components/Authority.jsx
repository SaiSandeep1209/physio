import Section from './ui/Section.jsx'

export default function Authority() {
  return (
    <Section id="authority" className="bg-bg">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 aspect-[4/5] w-full max-w-sm rounded-card bg-gradient-to-br from-primary/70 to-ink/70 lg:order-1">
          <div className="flex h-full items-center justify-center font-display text-5xl text-bg/90">
            DS
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow">Led by</p>
          <h2 className="mt-3 text-4xl text-ink sm:text-5xl">
            Dr. Sruthi, DPT
          </h2>
          <p className="mt-3 text-primary">
            Founder &amp; Lead Physiotherapist
          </p>
          <p className="mt-5 max-w-md text-muted">
            Dr. Sruthi founded the clinic on one idea: recovery plans should be
            built around the patient in front of her, not a template. She still
            takes new patients personally for the first assessment.
          </p>
          <a href="#booking" className="btn-primary mt-7 inline-flex">
            Book with Dr. Sruthi
          </a>
        </div>
      </div>
    </Section>
  )
}

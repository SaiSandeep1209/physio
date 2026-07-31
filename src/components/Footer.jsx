// Ordered to match the actual top-to-bottom section order on the page.
const quickLinks = [
  { href: '#authority', label: 'Meet the doctor' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#process', label: 'Process' },
  { href: '#testimonials', label: 'Stories' },
  { href: '#booking', label: 'Book' },
]

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-surface">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-4">
        <div>
          <p className="font-display text-xl text-ink">Dr. Sruthi Physiotherapy Clinic</p>
          <p className="mt-3 max-w-xs text-[15px] text-muted">
            123 Recovery Lane, Suite 4<br />
            Your City, ST 00000
          </p>
        </div>
        <div>
          <p className="eyebrow">Hours</p>
          <p className="mt-3 text-[15px] text-muted">Mon–Fri, 8am–6pm</p>
          <p className="text-[15px] text-muted">Sat, 9am–1pm</p>
        </div>
        <div>
          <p className="eyebrow">Contact</p>
          <p className="mt-3 text-[15px]">
            <a href="tel:+919052893060" className="text-ink hover:underline">+91 90528 93060</a>
          </p>
          <p className="text-[15px]">
            <a href="https://wa.me/919052893060" className="text-ink hover:underline">WhatsApp</a>
          </p>
        </div>
        <div>
          <p className="eyebrow">Quick links</p>
          <ul className="mt-3 space-y-1.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] text-muted hover:text-ink hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x border-t border-ink/10 py-6 text-sm text-muted">
        © {new Date().getFullYear()} Dr. Sruthi Physiotherapy Clinic. All rights reserved.
      </div>
    </footer>
  )
}

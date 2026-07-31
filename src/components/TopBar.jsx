// Thin trust/contact strip above the header.
export default function TopBar() {
  return (
    <div className="relative z-30 border-b border-ink/10 bg-ink text-bg/90">
      <div className="container-x grid grid-cols-3 items-center py-2 text-[13px]">
        <a href="mailto:hello@clinicname.com" className="hidden hover:text-bg sm:block">
          hello@clinicname.com
        </a>
        <p className="col-start-2 justify-self-center uppercase tracking-[0.15em] text-bg/70">
          Same-week appointments available
        </p>
      </div>
    </div>
  )
}

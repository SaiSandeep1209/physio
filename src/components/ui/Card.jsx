export default function Card({ className = '', children }) {
  return (
    <div className={`rounded-card bg-surface p-7 shadow-[0_1px_2px_rgba(20,38,31,0.06),0_8px_24px_rgba(20,38,31,0.05)] ${className}`}>
      {children}
    </div>
  )
}

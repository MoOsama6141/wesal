import LeafFlourish from './LeafFlourish'

export default function CtaWithLeaves({ children, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <LeafFlourish className="hidden h-8 w-12 shrink-0 text-champagne sm:block" />
      {children}
      <LeafFlourish className="hidden h-8 w-12 shrink-0 text-champagne sm:block" flip />
    </div>
  )
}

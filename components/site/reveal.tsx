import type { ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

// Plain wrapper: the scroll-in animation was removed, the layout class stays.
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={`reveal ${className}`.trim()}>{children}</div>
}

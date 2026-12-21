import type { ReactNode } from 'react'

/** Two stacked copies; on `.roll-host:hover` the first slides up and out while the second rises from below. */
export function RollText({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span className="roll__item">{children}</span>
      <span className="roll__item roll__item--next" aria-hidden>
        {children}
      </span>
    </span>
  )
}

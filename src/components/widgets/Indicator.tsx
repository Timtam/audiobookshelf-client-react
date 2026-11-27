'use client'

import { TooltipCore } from '@/components/ui/Tooltip'
import { usePrimaryInputCanHover } from '@/hooks/useMediaQuery'
import { mergeClasses } from '@/lib/merge-classes'
import React from 'react'

interface IndicatorProps {
  tooltipText: string
  children?: React.ReactNode
  className?: string
  ariaLabel?: string
  role?: string
  position?: 'top' | 'bottom' | 'left' | 'right'
}

// An image by default: with another role a screen reader reads the glyph name of an icon instead of its label, and nothing for an svg
const Indicator = ({ tooltipText, children, className, ariaLabel, role = 'img', position = 'top' }: IndicatorProps) => {
  const effectiveAriaLabel = ariaLabel || tooltipText
  const primaryInputCanHover = usePrimaryInputCanHover()

  return (
    <TooltipCore
      lazy
      text={tooltipText}
      position={position}
      openOnClick={!primaryInputCanHover}
      maxWidth={200}
      tooltipClassName="text-start"
      className="inline-flex items-center"
    >
      {typeof children === 'string' ? (
        <span className={mergeClasses('material-symbols text-sm', className)} role={role} aria-label={effectiveAriaLabel}>
          {children}
        </span>
      ) : (
        <div className={className} role={role} aria-label={effectiveAriaLabel}>
          {children}
        </div>
      )}
    </TooltipCore>
  )
}

export default Indicator

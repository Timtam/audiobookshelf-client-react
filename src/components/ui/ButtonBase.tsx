'use client'

import { mergeClasses } from '@/lib/merge-classes'
import Link from 'next/link'
import React, { useState } from 'react'

interface ButtonBaseProps {
  id?: string
  to?: string
  children: React.ReactNode
  disabled?: boolean
  borderless?: boolean
  size?: 'small' | 'medium' | 'large' | 'auto' | 'custom'
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  onMouseDown?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  type?: 'button' | 'submit' | 'reset'
  ariaLabel?: string
  className?: string
  ref?: React.Ref<HTMLButtonElement>
  // Allow any additional HTML attributes
  [key: string]: unknown
}

const ButtonBase = ({
  id,
  to,
  children,
  disabled = false,
  borderless = false,
  size = 'medium',
  className = '',
  onClick,
  onMouseDown,
  onKeyDown,
  onFocus,
  onBlur,
  type = 'button',
  ariaLabel,
  ref,
  ...props
}: ButtonBaseProps) => {
  // The browser takes the focus away from a button that gets disabled, and a screen reader loses its place.
  // So a button that gets disabled while it has the focus (Save, a loading button, a stepper at its limit)
  // keeps it and is only marked as disabled, until the focus moves on. It looks the same, see the
  // disabled variant in globals.css and the disabled rules in buttons.css.
  const [hasFocus, setHasFocus] = useState(false)
  const keepsFocus = disabled && hasFocus

  // Base, hover and disabled styles live in src/assets/buttons.css; caller utilities in className override them.
  const sizeClass = size === 'small' ? 'btn-sm' : size === 'large' ? 'btn-lg' : size === 'auto' ? 'btn-auto' : size === 'custom' ? 'btn-custom' : ''
  const buttonClass = mergeClasses('btn', sizeClass, borderless && 'btn-borderless', className)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    // A submit button that only keeps the focus must not submit its form
    if (keepsFocus) e.preventDefault()
    if (onClick && !disabled) {
      onClick(e)
    }
  }

  const isDisabled = disabled

  if (to) {
    return (
      <Link
        href={to}
        className={buttonClass}
        onClick={handleClick}
        onMouseDown={onMouseDown}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
        style={{ pointerEvents: isDisabled ? 'none' : 'auto' }}
        tabIndex={isDisabled ? -1 : 0}
        aria-disabled={isDisabled}
        aria-label={ariaLabel}
        {...props}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      id={id}
      ref={ref}
      type={type}
      disabled={disabled && !keepsFocus}
      aria-disabled={keepsFocus || undefined}
      className={buttonClass}
      onClick={handleClick}
      onMouseDown={onMouseDown}
      onKeyDown={onKeyDown}
      onFocus={(e) => {
        setHasFocus(true)
        onFocus?.(e)
      }}
      onBlur={(e) => {
        // The button still has the focus when it is only the window that loses it
        if (document.activeElement !== e.currentTarget) setHasFocus(false)
        onBlur?.(e)
      }}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  )
}

export default ButtonBase

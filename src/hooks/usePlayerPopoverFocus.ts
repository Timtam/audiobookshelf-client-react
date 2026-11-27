'use client'

import { getFocusableElements, trapTabKey } from '@/lib/focusTrap'
import { useCallback, useEffect, useRef, type KeyboardEvent, type RefObject } from 'react'

/**
 * Keyboard access to a player popover. It is rendered at the end of the page and not next to its trigger,
 * so the Tab key does not lead from the one to the other.
 */
export function usePlayerPopoverFocus(triggerRef: RefObject<HTMLElement | null>, popoverRef: RefObject<HTMLElement | null>, isShown: boolean) {
  const focusWhenShownRef = useRef(false)

  // Not before the popover shows, a hidden control cannot take the focus
  useEffect(() => {
    if (!isShown || !popoverRef.current) return
    if (focusWhenShownRef.current) getFocusableElements(popoverRef.current)[0]?.focus()
    focusWhenShownRef.current = false
  }, [isShown, popoverRef])

  /** Call when the trigger opens the popover: the focus moves into it once it shows */
  const focusWhenShown = useCallback(() => {
    focusWhenShownRef.current = true
  }, [])

  /** Call before the popover closes: a focus inside it goes back to the trigger instead of getting lost */
  const returnFocus = useCallback(() => {
    if (popoverRef.current?.contains(document.activeElement)) triggerRef.current?.focus()
  }, [popoverRef, triggerRef])

  /** Key handler for the popover that keeps the Tab key inside */
  const trapTab = useCallback((e: KeyboardEvent) => trapTabKey(e, popoverRef.current), [popoverRef])

  return { focusWhenShown, returnFocus, trapTab }
}

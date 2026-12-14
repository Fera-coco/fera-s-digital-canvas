// Icons from Lucide (clean, consistent line icons). Names used across the site map to them here.
import {ArrowLeft, ArrowRight, BadgeCheck, Building2, CalendarDays, Check, CircleEllipsis, Clock, Droplets, Factory, HardHat, House, Mail, MapPin, Menu, MessageCircle, Phone, Play, Plus, Quote, ReceiptText, Search, Sofa, Sparkles, SprayCan, Store, User, WashingMachine, Wind, X, type LucideIcon} from 'lucide-react'

const MAP: Record<string, LucideIcon> = {
  check: Check, arrow: ArrowRight, back: ArrowLeft, home: House, office: Building2, factory: Factory, crane: HardHat,
  shop: Store, dots: CircleEllipsis, pin: MapPin, clock: Clock, chat: MessageCircle, spray: SprayCan, broom: Wind,
  sparkle: Sparkles, calendar: CalendarDays, user: User, plus: Plus, menu: Menu, close: X, drop: Droplets, search: Search,
  sofa: Sofa, rug: WashingMachine, phone: Phone, mail: Mail, badge: BadgeCheck, play: Play, quote: Quote, receipt: ReceiptText,
}

export function Icon({name, className = 'h-5 w-5', strokeWidth = 1.8}: {name: string; className?: string; strokeWidth?: number}) {
  const C = MAP[name] ?? Sparkles
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export function WhatsAppIcon({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.9 18l-1.7 6 6.2-1.6A11.8 11.8 0 1 0 12 .2z" />
    </svg>
  )
}

export function Crown({className = 'h-5 w-7'}: {className?: string}) {
  return (
    <svg viewBox="0 0 40 24" className={className} aria-hidden="true">
      <path d="M4 21 2 7l9 6.5L20 2l9 11.5L38 7l-2 14z" fill="currentColor" />
      <circle cx="2" cy="6" r="2" fill="currentColor" />
      <circle cx="20" cy="2" r="2" fill="currentColor" />
      <circle cx="38" cy="6" r="2" fill="currentColor" />
    </svg>
  )
}

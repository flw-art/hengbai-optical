import type { ReactNode } from 'react'

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[12px] font-semibold text-neutral-900">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="0.5"/><rect x="4.5" y="5" width="3" height="7" rx="0.5"/><rect x="9" y="2.5" width="3" height="9.5" rx="0.5"/><rect x="13" y="0" width="3" height="12" rx="0.5" opacity="0.35"/></svg>
        <svg width="22" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="20" height="11" rx="3" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="14" height="8" rx="1.5" fill="currentColor"/><path d="M23 4v4c1-.3 1.6-1 1.6-2S24 4.3 23 4z" fill="currentColor" opacity="0.4"/></svg>
      </div>
    </div>
  )
}

export function PhoneFrame({ children, footer, viewKey }: { children: ReactNode; footer?: ReactNode; viewKey?: string }) {
  return (
    <div className="relative w-[400px] shrink-0 overflow-hidden rounded-[48px] border-[10px] border-neutral-900 bg-[#f2f8f6] shadow-[0_40px_90px_-24px_rgba(13,60,54,0.5)] max-md:w-full max-md:rounded-none max-md:border-0 max-md:shadow-none">
      <div className="absolute left-1/2 top-2.5 z-30 h-[22px] w-[110px] -translate-x-1/2 rounded-full bg-neutral-900 max-md:hidden" />
      <StatusBar />
      <div className="flex h-[726px] flex-col max-md:h-[calc(100dvh-44px)]">
        <div key={viewKey} className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
        {footer}
      </div>
    </div>
  )
}

export function NavBar({ title, right, left }: { title: string; right?: ReactNode; left?: ReactNode }) {
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between bg-[#f2f8f6]/90 px-4 py-2.5 backdrop-blur-md">
      {left ?? <span className="w-0" />}
      <span className="text-[16px] font-bold tracking-wide text-neutral-900">{title}</span>
      {right}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[20px] bg-white p-3.5 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)] ${className}`}>{children}</div>
}

export function Tag({ children, tone = 'teal' }: { children: ReactNode; tone?: 'teal' | 'orange' | 'neutral' | 'red' }) {
  const map = {
    teal: 'bg-teal-50 text-teal-700 border-teal-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    neutral: 'bg-neutral-100 text-neutral-500 border-neutral-200',
    red: 'bg-red-50 text-red-600 border-red-200',
  }
  return <span className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${map[tone]}`}>{children}</span>
}

export function SectionTitle({ title, more }: { title: string; more?: string }) {
  return (
    <div className="mb-2 mt-4 flex items-center justify-between px-4">
      <span className="flex items-center gap-1.5 text-[15px] font-bold text-neutral-900">
        <span className="h-3.5 w-1 rounded-full bg-teal-700" />{title}
      </span>
      {more && <span className="text-[11px] text-neutral-400">{more}</span>}
    </div>
  )
}

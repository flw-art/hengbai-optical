const paths: Record<string, string> = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-6h-6v6H3z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  calendar: 'M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4',
  progress: 'M12 3a9 9 0 1 0 9 9M12 7v5l3.5 2',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-3.5 3.6-5.5 8-5.5s8 2 8 5.5',
  search: 'M11 11m-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M21 21l-4.3-4.3',
  bell: 'M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  chevron: 'M9 6l6 6-6 6',
  scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M3 12h18',
  cart: 'M4 5h2l2.5 11h9.5l2-8H7M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  glasses: 'M2 8l1.6 6M22 8l-1.6 6M6.5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17.5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9.5 13.2c.8-1.4 4.2-1.4 5 0',
  clock: 'M12 12m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 7v5l3 2',
  check: 'M4 12.5l5 5L20 6.5',
  wrench: 'M14.5 6.5a4.5 4.5 0 0 0-6 6L3 18l3 3 5.5-5.5a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.5-3.5z',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5M21 8l-9 5M12 13v8',
  chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3',
  store: 'M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6',
  mega: 'M3 11v3l3 .5V10.5zM6 10.5 18 5v13l-12-3.5M18 5c1.5 0 3 1.8 3 6.5S19.5 18 18 18M9 15l1 5h2l-.5-4.5',
  plus: 'M12 5v14M5 12h14',
  star: 'M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z',
  truck: 'M1 6h13v10H1zM14 10h4l3 3v3h-7M5.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3 3-4.5 7-4.5s7 1.5 7 4.5M16 8a3 3 0 1 1 0 6M18 15.5c2.5.5 4 1.7 4 4.5',
  file: 'M6 2h9l5 5v15H6zM15 2v5h5M9 12h7M9 16h7',
  eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  shield: 'M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5zM9 12l2 2 4-4',
  msg: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8l-4 4zM8 10h8M8 13.5h5',
  gift: 'M4 10h16v10H4zM2 6h20v4H2zM12 6v14M12 6S9 2.5 7 3.5 8 6 12 6zM12 6s3-3.5 5-2.5S16 6 12 6z',
  ticket: 'M3 8a2 2 0 0 1 0 8v3h18v-3a2 2 0 0 1 0-8V5H3zM13 5v2M13 11v2M13 17v2',
  camera: 'M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  send: 'M3 11l18-8-8 18-2.5-7.5z',
}

export function Icon({ name, className = 'h-5 w-5' }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={paths[name]} />
    </svg>
  )
}

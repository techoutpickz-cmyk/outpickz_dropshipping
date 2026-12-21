/* Original lightweight line icons, matching the reference's outline style. */
const paths = {
  box: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8M7.5 5.5l9 5v4"/></>,
  shop: <><path d="M3 9 5 3h14l2 6v3a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2V9ZM3 9h18M5 15v7h14v-7M10 22v-6h4v6M9 3l-1 6M15 3l1 6"/></>,
  cart: <><path d="M2 4h3l3 12h11l3-9H6M9 20h.01M18 20h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  send: <><path d="m22 3-7 19-4-9-9-4 20-6ZM11 13 22 3"/></>,
  truck: <><path d="M2 5h12v12H2zM14 9h5l3 4v4h-8"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/></>,
  coins: <><circle cx="8" cy="10" r="6"/><circle cx="16" cy="14" r="6"/><path d="M8 7v6M6 9h4M16 11v6M14 14h4"/></>,
  wallet: <><rect x="3" y="5" width="17" height="15" rx="3"/><path d="M3 8V5l12-3M20 10h-5a2 2 0 0 0 0 4h5M16 12h.01"/></>,
  quality: <><path d="m12 2 3 3 4 1 1 4 2 2-2 3-1 4-4 1-3 2-3-2-4-1-1-4-2-3 2-2 1-4 4-1 3-3Z"/><path d="m8 12 3 3 5-6"/></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 9h18M6 15h5"/></>,
  headset: <><path d="M3 14v-2a9 9 0 1 1 18 0v2M3 13h3v6H3zM18 13h3v6h-3zM18 19c-1 2-3 3-6 3"/></>,
  package: <><rect x="4" y="5" width="16" height="15" rx="2"/><path d="m4 10 3-6h10l3 6H4M10 5v5M14 5v5M10 14h4"/></>,
  logistics: <><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a3 3 0 0 1 0 6H8a4 4 0 0 0 0 8h9M12 3l-2 2 2 2M12 17l2 2-2 2"/></>,
  return: <><path d="m8 4-5 5 5 5M3 9h11a6 6 0 1 1 0 12h-3"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  facebook: <path d="M14 22v-9h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v9"/>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  youtube: <><rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
};
export default function Icon({ name, className = "" }) {
  return <svg className={`icon ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

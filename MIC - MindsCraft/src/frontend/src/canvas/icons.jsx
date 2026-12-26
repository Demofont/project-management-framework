const PATHS = {
  canvas: '<path d="M3.5 4.5h17v15h-17zM3.5 14.5h17M12 14.5v5M7.8 4.5v10M16.2 4.5v10M7.8 9.5H3.5M16.2 9.5h4.3"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  copy: '<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  trash: '<path d="M4 7h16M9.5 7V4h5v3M6.5 7l1 13h9l1-13"/>',
  dash: '<circle cx="12" cy="12" r="7.5" stroke-dasharray="3.2 2.6"/>',
  dup: '<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4M14 11v6M11 14h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  partners: '<path d="M10.6 13.4a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1.2 1.2"/><path d="M13.4 10.6a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1.2-1.2"/>',
  activities: '<path d="M20 12a8 8 0 0 1-14.3 4.9"/><path d="M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.6 3.4v4h-4"/><path d="M5.4 20.6v-4h4"/>',
  resources: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  value: '<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M12 20 8.5 9 10.5 4M12 20l3.5-11L13.5 4"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  truck: '<path d="M2.5 6h11v10h-11z"/><path d="M13.5 9.5h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.8 14.1c2.9.3 5.2 2.4 5.2 5.9"/>',
  tag: '<path d="M3 11.5V4h7.5L21 14.5 13.5 22z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  coins: '<ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6"/><path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6"/>',
  alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.3v.2"/>',
  key: '<circle cx="8" cy="15.5" r="4"/><path d="m11 12.5 8.5-8.5M16.5 7l2.5 2.5M14 9.5l2 2"/>',
  gauge: '<path d="M3.5 17.5a8.5 8.5 0 1 1 17 0"/><path d="m12 17.5 4.2-6"/><path d="M3.5 17.5h17"/>',
  shield: '<path d="M12 3l8 3v6c0 4.6-3.4 8.1-8 9-4.6-.9-8-4.4-8-9V6z"/><path d="m8.6 12 2.4 2.4 4.4-4.6"/>',
  grid: '<path d="M3.5 4.5h17v15h-17zM3.5 14.5h17M12 14.5v5M7.8 4.5v10M16.2 4.5v10"/>',
  gift: '<path d="M4 9.5h16v4H4zM5.5 13.5h13v7h-13zM12 9.5v11"/><path d="M12 9.5C10.5 5.5 6.5 5.5 7 8s5 1.5 5 1.5zM12 9.5c1.5-4 5.5-4 5-1.5s-5 1.5-5 1.5z"/>',
  pkg: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8M8 6l8 4"/>',
  chart: '<path d="M4 20h16M6.5 20v-3.5M10.5 20v-6M14.5 20v-4.5M18.5 20v-9"/><path d="M5 12l5-4 3 2.5L19 5M15.5 5H19v3.5"/>',
  pill: '<path d="M10.6 3.9a5 5 0 0 1 7.1 7.1l-6.8 6.8a5 5 0 0 1-7.1-7.1z"/><path d="M7.2 10.5l6.3 6.3"/>',
  smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 13.5a4 4 0 0 0 7 0M9 9.6v.2M15 9.6v.2"/>',
  frown: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 16.2a4 4 0 0 1 7 0M8.6 9.4l2 1M15.4 9.4l-2 1"/>',
  list: '<path d="M9.5 6.5h10M9.5 12h10M9.5 17.5h10"/><circle cx="5.2" cy="6.5" r="1.3"/><circle cx="5.2" cy="12" r="1.3"/><circle cx="5.2" cy="17.5" r="1.3"/>',
  person: '<circle cx="12" cy="8.8" r="3.8"/><path d="M4.8 20c.9-4 3.7-6.3 7.2-6.3s6.3 2.3 7.2 6.3"/>',
  sparkle: '<path d="M11 3.5l1.7 4.8 4.8 1.7-4.8 1.7L11 16.5l-1.7-4.8L4.5 10l4.8-1.7z"/><path d="M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
};

export function Icon({ name, className = "i" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PATHS[name] || "" }} />
  );
}

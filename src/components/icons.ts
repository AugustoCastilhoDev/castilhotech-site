/**
 * Ícones em SVG de traço (estilo linear, 24x24). Cada valor é o miolo do <svg>.
 * Para usar um ícone nos dados (ex.: src/data/solucoes.ts), use um destes nomes.
 */
export const icons = {
  whatsapp:
    '<path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.6z"/><path d="M9.2 8.6c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.3.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.3.4.5v.5c0 .4-.2.7-.5.9-.6.4-1.4.6-2.2.4-2.6-.7-4.7-2.8-5.4-5.4-.2-.8 0-1.6.4-2.4z"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  // Soluções
  dashboard:
    '<rect x="3" y="3" width="7.5" height="9" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="5" rx="1.5"/><rect x="13.5" y="11" width="7.5" height="10" rx="1.5"/><rect x="3" y="15" width="7.5" height="6" rx="1.5"/>',
  browser:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M6.5 6.5h.01M9 6.5h.01"/><path d="M7 13h6M7 16h10"/>',
  automation:
    '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 3 3v6.5"/><path d="M15.5 18H9a3 3 0 0 1-3-3V8.5"/><path d="m16 7.5 2 1.5 2-1.5M8 16.5 6 15l-2 1.5"/>',
  devices:
    '<rect x="2.5" y="4" width="14" height="10" rx="1.5"/><path d="M6 18h6"/><path d="M9.5 14v4"/><rect x="16" y="9" width="5.5" height="11" rx="1.2"/><path d="M18.5 17.5h.5"/>',
  // Passos / diferenciais
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  document:
    '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15h6M9 18h3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  support:
    '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-1.5 2-3.5 2H13"/>',
  factory:
    '<path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
  handshake:
    '<path d="m11 17 2 2a1.5 1.5 0 0 0 2-2"/><path d="m13 15 2.5 2.5a1.5 1.5 0 0 0 2-2l-3.8-3.8a2 2 0 0 0-2.8 0l-.9.9a1.5 1.5 0 0 1-2-2L10.8 8a3 3 0 0 1 3.6-.5l.6.4a2 2 0 0 0 1.5.2L21 7"/><path d="M21 14 18 17"/><path d="M3 7l4.5 1.2M3 14l5.5 5.5a1.5 1.5 0 0 0 2-2"/>',
  target:
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
} as const;

/** Nomes de ícone válidos. */
export type IconName = keyof typeof icons;

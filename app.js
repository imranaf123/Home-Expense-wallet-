// ExpenseVault - Premium Expense Tracker v2.1
// Made with ❤️ by Imran Af

// ============ SVG ICONS LIBRARY ============
const Icons = {
    // Categories - Expense
    food: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    transport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
    shopping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    health: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    entertainment: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
    education: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    housing: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    utilities: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    gifts: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    subscriptions: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>`,
    groceries: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    travel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`,
    fuel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M15 22H3"/><path d="M15 10h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 4"/><path d="M6 12h6"/></svg>`,
    insurance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    pets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`,
    
    // Categories - Income
    salary: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
    business: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    investment: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    giftReceived: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    bonus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    freelance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
    rental: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>`,
    
    // Additional Icons
    other: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`,
    wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>`,
    receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    trendUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    trendDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    dollar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    gym: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>`,
    game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4m-2-2v4m8 0h.01M16 10h.01"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    pizza: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M12 2v20"/><path d="M12 12l8.5-5"/><path d="M12 12L3.5 7"/></svg>`,
    baby: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>`,
    clothes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
    tools: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    bank: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`
};

// ============ EMOJI OPTIONS ============
const emojiOptions = [
    '🍔', '🍕', '🍜', '🍲', '🥗', '🍳', '🥐', '🍰', '🍩', '☕',
    '🚗', '🚕', '🚌', '🚇', '✈️', '⛽', '🚲', '🛵', '🚂', '⛴️',
    '🛒', '👗', '👠', '👜', '💄', '🎁', '💍', '🕶️', '👔', '👟',
    '💊', '🏥', '🩺', '💉', '🧘', '🏋️', '🧴', '🩹', '🏃', '❤️',
    '🎬', '🎮', '🎵', '📺', '🎭', '🎪', '🎢', '🎳', '🎯', '🎲',
    '📚', '✏️', '🎓', '💻', '🔬', '📐', '🎨', '🎹', '📖', '🧪',
    '🏠', '🛋️', '🛏️', '🚿', '🔧', '🔨', '💡', '🌡️', '🧹', '🪴',
    '📱', '💻', '🔌', '💧', '📡', '⚡', '🌐', '☎️', '📠', '🔋',
    '🐕', '🐈', '🐟', '🐦', '🐹', '🦜', '🐢', '🐰', '🦮', '🐾',
    '💰', '💵', '💳', '🏦', '💎', '📈', '🧾', '💼', '🤝', '⭐'
];

// ============ DATABASE ============
const DB = {
    name: 'ExpenseVaultDB',
    version: 3,
    db: null,

    async init() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(this.name, this.version);
            
            req.onerror = () => reject(req.error);
            req.onsuccess = () => {
                this.db = req.result;
                resolve(this.db);
            };
            
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                
                if (!db.objectStoreNames.contains('transactions')) {
                    const txStore = db.createObjectStore('transactions', { keyPath: 'id' });
                    txStore.createIndex('date', 'date');
                    txStore.createIndex('category', 'category');
                    txStore.createIndex('type', 'type');
                }
                
                if (!db.objectStoreNames.contains('categories')) {
                    db.createObjectStore('categories', { keyPath: 'id' });
                }
                
                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'key' });
                }
            };
        });
    },

    async getAll(store) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readonly');
            const s = tx.objectStore(store);
            const req = s.getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    },

    async get(store, key) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readonly');
            const s = tx.objectStore(store);
            const req = s.get(key);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    },

    async put(store, data) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readwrite');
            const s = tx.objectStore(store);
            const req = s.put(data);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    },

    async delete(store, key) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readwrite');
            const s = tx.objectStore(store);
            const req = s.delete(key);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    },

    async clear(store) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(store, 'readwrite');
            const s = tx.objectStore(store);
            const req = s.clear();
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }
};

// ============ DEFAULT CATEGORIES ============
const defaultCategories = [
    // Expenses
    { id: 'food', name: 'Food & Dining', icon: 'food', color: '#ef4444', type: 'expense', isDefault: true },
    { id: 'transport', name: 'Transport', icon: 'transport', color: '#3b82f6', type: 'expense', isDefault: true },
    { id: 'shopping', name: 'Shopping', icon: 'shopping', color: '#8b5cf6', type: 'expense', isDefault: true },
    { id: 'groceries', name: 'Groceries', icon: 'groceries', color: '#22c55e', type: 'expense', isDefault: true },
    { id: 'health', name: 'Health', icon: 'health', color: '#ec4899', type: 'expense', isDefault: true },
    { id: 'entertainment', name: 'Entertainment', icon: 'entertainment', color: '#f59e0b', type: 'expense', isDefault: true },
    { id: 'education', name: 'Education', icon: 'education', color: '#06b6d4', type: 'expense', isDefault: true },
    { id: 'housing', name: 'Housing', icon: 'housing', color: '#10b981', type: 'expense', isDefault: true },
    { id: 'utilities', name: 'Utilities', icon: 'utilities', color: '#f97316', type: 'expense', isDefault: true },
    { id: 'fuel', name: 'Fuel', icon: 'fuel', color: '#64748b', type: 'expense', isDefault: true },
    { id: 'travel', name: 'Travel', icon: 'travel', color: '#0ea5e9', type: 'expense', isDefault: true },
    { id: 'gifts', name: 'Gifts', icon: 'gifts', color: '#d946ef', type: 'expense', isDefault: true },
    { id: 'subscriptions', name: 'Subscriptions', icon: 'subscriptions', color: '#6366f1', type: 'expense', isDefault: true },
    { id: 'insurance', name: 'Insurance', icon: 'insurance', color: '#14b8a6', type: 'expense', isDefault: true },
    { id: 'pets', name: 'Pets', icon: 'pets', color: '#a855f7', type: 'expense', isDefault: true },
    // Income
    { id: 'salary', name: 'Salary', icon: 'salary', color: '#10b981', type: 'income', isDefault: true },
    { id: 'business', name: 'Business', icon: 'business', color: '#3b82f6', type: 'income', isDefault: true },
    { id: 'investment', name: 'Investment', icon: 'investment', color: '#8b5cf6', type: 'income', isDefault: true },
    { id: 'freelance', name: 'Freelance', icon: 'freelance', color: '#f59e0b', type: 'income', isDefault: true },
    { id: 'rental', name: 'Rental', icon: 'rental', color: '#06b6d4', type: 'income', isDefault: true },
    { id: 'gift-received', name: 'Gift Received', icon: 'giftReceived', color: '#ec4899', type: 'income', isDefault: true },
    { id: 'bonus', name: 'Bonus', icon: 'bonus', color: '#eab308', type: 'income', isDefault: true },
    { id: 'other-income', name: 'Other', icon: 'other', color: '#64748b', type: 'income', isDefault: true }
];

const colorOptions = [
    '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', 
    '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', 
    '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', 
    '#ec4899', '#f43f5e'
];

const iconOptions = [
    'food', 'transport', 'shopping', 'groceries', 'health', 'entertainment', 
    'education', 'housing', 'utilities', 'fuel', 'travel', 'gifts', 'subscriptions', 
    'insurance', 'pets', 'salary', 'business', 'investment', 'freelance', 'rental',
    'bonus', 'other', 'tag', 'coffee', 'car', 'wifi', 'phone', 'heart', 'music', 
    'plane', 'wallet', 'receipt', 'briefcase', 'dollar', 'gym', 'game', 'book', 
    'pizza', 'baby', 'clothes', 'tools', 'bank'
];

// ============ APP STATE ============
let state = {
    transactions: [],
    categories: [],
    settings: {
        theme: 'light',
        font: 'inter',
        currency: '₹',
        monthlyBudget: 50000
    },
    currentMonth: new Date(),
    currentView: 'dashboardView',
    editingTx: null,
    editingCat: null,
    categoryType: 'expense',
    iconType: 'svg'
};

// ============ UTILITIES ============
const utils = {
    genId: () => Date.now().toString(36) + Math.random().toString(36).substr(2, 9),
    
    formatCurrency(amount) {
        return state.settings.currency + ' ' + Math.abs(amount).toLocaleString('en-IN', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
    },
    
    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    },
    
    formatDateFull(date) {
        return new Date(date).toLocaleDateString('en-US', { 
            weekday: 'long',
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
        });
    },
    
    formatDateShort(date) {
        return new Date(date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric'
        });
    },
    
    formatMonthYear(date) {
        return new Date(date).toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
    },
    
    formatTime(time) {
        if (!time) return '';
        const [h, m] = time.split(':');
        const hour = parseInt(h);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${m} ${ampm}`;
    },
    
    getToday: () => new Date().toISOString().split('T')[0],
    getNow: () => new Date().toTimeString().slice(0, 5),
    
    getMonthRange(date) {
        const d = new Date(date);
        const start = new Date(d.getFullYear(), d.getMonth(), 1);
        const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
        return {
            start: start.toISOString().split('T')[0],
            end: end.toISOString().split('T')[0]
        };
    },
    
    getCat: (id) => state.categories.find(c => c.id === id),
    
    getIcon(name) {
        return Icons[name] || Icons.other;
    },
    
    getCatDisplay(cat) {
        if (cat.emoji) {
            return cat.emoji;
        }
        return this.getIcon(cat.icon);
    },
    
    debounce(fn, ms) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), ms);
        };
    }
};

// ============ TOAST ============
const toast = {
    show(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        
        const iconMap = { 
            success: Icons.check, 
            error: Icons.x, 
            info: Icons.info 
        };
        
        el.innerHTML = `
            <span class="toast-icon">${iconMap[type] || Icons.info}</span>
            <span class="toast-msg">${message}</span>
        `;
        
        container.appendChild(el);
        requestAnimationFrame(() => el.classList.add('show'));
        
        setTimeout(() => {
            el.classList.remove('show');
            setTimeout(() => el.remove(), 300);
        }, 3000);
    },
    
    success(msg) { this.show(msg, 'success'); },
    error(msg) { this.show(msg, 'error'); },
    info(msg) { this.show(msg, 'info'); }
};

// ============ MODAL ============
const modal = {
    open(id) {
        const m = document.getElementById(id);
        if (m) {
            m.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },
    
    close(id) {
        const m = document.getElementById(id);
        if (m) {
            m.classList.remove('active');
            document.body.style.overflow = '';
        }
    },
    
    closeAll() {
        document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
        document.body.style.overflow = '';
    },
    
    confirm(message, onConfirm) {
        document.getElementById('confirmMessage').textContent = message;
        this.open('confirmModal');
        
        document.getElementById('confirmOk').onclick = () => {
            this.close('confirmModal');
            onConfirm();
        };
        
        document.getElementById('confirmCancel').onclick = () => {
            this.close('confirmModal');
        };
    }
};

// ============ NAVIGATION ============
function navigate(viewId) {
    state.currentView = viewId;
    
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId)?.classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => {
        n.classList.toggle('active', n.dataset.view === viewId);
    });
    
    renderView(viewId);
}

function renderView(viewId) {
    switch(viewId) {
        case 'dashboardView': renderDashboard(); break;
        case 'transactionsView': renderTransactions(); break;
        case 'analyticsView': if (typeof renderAnalytics === 'function') renderAnalytics(); break;
        case 'reportsView': if (typeof renderReports === 'function') renderReports(); break;
        case 'budgetView': renderBudget(); break;
    }
}

// ============ DASHBOARD ============
function renderDashboard() {
    renderSummary();
    renderCalendar();
    renderRecentTx();
}

function renderSummary() {
    const range = utils.getMonthRange(state.currentMonth);
    const monthTx = state.transactions.filter(t => t.date >= range.start && t.date <= range.end);
    
    const income = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expenses;
    
    document.getElementById('summaryCards').innerHTML = `
        <div class="summary-card balance">
            <div class="card-label">Balance</div>
            <div class="card-value">${utils.formatCurrency(balance)}</div>
            <div class="card-sub">This month's net</div>
        </div>
        <div class="summary-card income">
            <div class="card-label">Income</div>
            <div class="card-value income">${utils.formatCurrency(income)}</div>
        </div>
        <div class="summary-card expense">
            <div class="card-label">Expenses</div>
            <div class="card-value expense">${utils.formatCurrency(expenses)}</div>
        </div>
    `;
}

function renderCalendar() {
    const date = state.currentMonth;
    const year = date.getFullYear();
    const month = date.getMonth();
    
    document.getElementById('currentMonth').textContent = utils.formatMonthYear(date);
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    
    const range = utils.getMonthRange(date);
    const monthTx = state.transactions.filter(t => t.date >= range.start && t.date <= range.end);
    
    const txByDate = {};
    monthTx.forEach(t => {
        if (!txByDate[t.date]) txByDate[t.date] = { income: false, expense: false };
        if (t.type === 'income') txByDate[t.date].income = true;
        else txByDate[t.date].expense = true;
    });
    
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    let html = days.map(d => `<div class="cal-header">${d}</div>`).join('');
    
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="cal-day other"></div>';
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
        const tx = txByDate[dateStr];
        
        let classes = 'cal-day';
        if (isToday) classes += ' today';
        if (tx) {
            classes += ' has-tx';
            if (tx.expense && tx.income) classes += ' has-both';
            else if (tx.expense) classes += ' has-expense';
            else if (tx.income) classes += ' has-income';
        }
        
        html += `<div class="${classes}" data-date="${dateStr}">${day}</div>`;
    }
    
    document.getElementById('calendarGrid').innerHTML = html;
    
    document.querySelectorAll('.cal-day[data-date]').forEach(el => {
        el.addEventListener('click', () => openDailyModal(el.dataset.date));
    });
}

function renderRecentTx() {
    const recent = [...state.transactions]
        .sort((a, b) => new Date(b.date + 'T' + (b.time || '23:59')) - new Date(a.date + 'T' + (a.time || '23:59')))
        .slice(0, 8);
    
    const container = document.getElementById('recentTransactions');
    
    if (recent.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <h4>No transactions yet</h4>
                <p>Tap the + button to add your first one</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = recent.map(tx => renderTxItem(tx)).join('');
    bindTxClicks(container);
}

function renderTxItem(tx) {
    const cat = utils.getCat(tx.category) || { name: 'Other', icon: 'other', color: '#64748b' };
    const iconDisplay = cat.emoji ? cat.emoji : utils.getIcon(cat.icon);
    
    return `
        <div class="tx-item" data-id="${tx.id}">
            <div class="tx-icon" style="background:${cat.color}15;color:${cat.color}">
                ${iconDisplay}
            </div>
            <div class="tx-info">
                <div class="tx-name">${tx.name}</div>
                <div class="tx-meta">
                    <span>${cat.name}</span>
                    <span>•</span>
                    <span>${tx.paymentMethod || 'Cash'}</span>
                    ${tx.time ? `<span>•</span><span>${utils.formatTime(tx.time)}</span>` : ''}
                </div>
            </div>
            <div class="tx-amount ${tx.type}">${tx.type === 'expense' ? '-' : '+'}${utils.formatCurrency(tx.amount)}</div>
        </div>
    `;
}

function bindTxClicks(container) {
    container.querySelectorAll('.tx-item').forEach(el => {
        el.addEventListener('click', () => openEditTx(el.dataset.id));
    });
}

// ============ TRANSACTIONS VIEW ============
function renderTransactions() {
    const container = document.getElementById('allTransactions');
    let filtered = [...state.transactions];
    
    const typeFilter = document.getElementById('filterType')?.value;
    const catFilter = document.getElementById('filterCategory')?.value;
    const dateFrom = document.getElementById('filterDateFrom')?.value;
    const dateTo = document.getElementById('filterDateTo')?.value;
    
    if (typeFilter && typeFilter !== 'all') filtered = filtered.filter(t => t.type === typeFilter);
    if (catFilter && catFilter !== 'all') filtered = filtered.filter(t => t.category === catFilter);
    if (dateFrom) filtered = filtered.filter(t => t.date >= dateFrom);
    if (dateTo) filtered = filtered.filter(t => t.date <= dateTo);
    
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h4>No transactions found</h4>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    const grouped = {};
    filtered.forEach(tx => {
        if (!grouped[tx.date]) grouped[tx.date] = [];
        grouped[tx.date].push(tx);
    });
    
    let html = '';
    Object.keys(grouped).sort((a, b) => new Date(b) - new Date(a)).forEach(date => {
        html += `<div class="section-header"><h3>${utils.formatDate(date)}</h3></div>`;
        grouped[date].forEach(tx => { html += renderTxItem(tx); });
    });
    
    container.innerHTML = html;
    bindTxClicks(container);
    populateCategoryFilter();
}

function populateCategoryFilter() {
    const select = document.getElementById('filterCategory');
    if (!select) return;
    
    const val = select.value;
    select.innerHTML = '<option value="all">All Categories</option>' +
        state.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    select.value = val || 'all';
}

// ============ BUDGET VIEW ============
function renderBudget() {
    const range = utils.getMonthRange(state.currentMonth);
    const monthTx = state.transactions.filter(t => t.date >= range.start && t.date <= range.end && t.type === 'expense');
    const spent = monthTx.reduce((s, t) => s + t.amount, 0);
    const budget = state.settings.monthlyBudget || 50000;
    const percent = Math.min((spent / budget) * 100, 100);
    const left = budget - spent;
    
    const circumference = 2 * Math.PI * 70;
    const offset = circumference - (percent / 100) * circumference;
    
    document.getElementById('budgetOverview').innerHTML = `
        <div class="budget-ring">
            <svg viewBox="0 0 160 160">
                <defs>
                    <linearGradient id="budgetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="var(--accent)"/>
                        <stop offset="100%" stop-color="#a855f7"/>
                    </linearGradient>
                </defs>
                <circle class="track" cx="80" cy="80" r="70"/>
                <circle class="progress" cx="80" cy="80" r="70" 
                    stroke-dasharray="${circumference}" 
                    stroke-dashoffset="${offset}"/>
            </svg>
            <div class="budget-center">
                <div class="budget-percent">${percent.toFixed(0)}%</div>
                <div class="budget-text">Used</div>
            </div>
        </div>
        <div class="budget-stats">
            <div class="budget-stat">
                <div class="budget-stat-label">Budget</div>
                <div class="budget-stat-value">${utils.formatCurrency(budget)}</div>
            </div>
            <div class="budget-stat">
                <div class="budget-stat-label">Spent</div>
                <div class="budget-stat-value text-danger">${utils.formatCurrency(spent)}</div>
            </div>
            <div class="budget-stat">
                <div class="budget-stat-label">Left</div>
                <div class="budget-stat-value ${left >= 0 ? 'text-success' : 'text-danger'}">${utils.formatCurrency(Math.abs(left))}</div>
            </div>
        </div>
    `;
    
    // Category breakdown
    const byCategory = {};
    monthTx.forEach(tx => {
        if (!byCategory[tx.category]) byCategory[tx.category] = 0;
        byCategory[tx.category] += tx.amount;
    });
    
    const sorted = Object.entries(byCategory)
        .map(([id, amount]) => ({ cat: utils.getCat(id), amount }))
        .filter(x => x.cat)
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6);
    
    const maxAmt = sorted[0]?.amount || 1;
    
    document.getElementById('budgetCategories').innerHTML = sorted.map(item => {
        const iconDisplay = item.cat.emoji ? item.cat.emoji : utils.getIcon(item.cat.icon);
        return `
            <div class="budget-cat">
                <div class="budget-cat-header">
                    <div class="budget-cat-icon" style="background:${item.cat.color}15;color:${item.cat.color}">
                        ${iconDisplay}
                    </div>
                    <div class="budget-cat-name">${item.cat.name}</div>
                    <div class="budget-cat-amount">${utils.formatCurrency(item.amount)}</div>
                </div>
                <div class="budget-cat-bar">
                    <div class="budget-cat-fill" style="width:${(item.amount / maxAmt) * 100}%;background:${item.cat.color}"></div>
                </div>
            </div>
        `;
    }).join('') || '<div class="empty-state"><p>No expenses this month</p></div>';
}

// ============ DAILY MODAL ============
function openDailyModal(date) {
    const dayTx = state.transactions.filter(t => t.date === date);
    const income = dayTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = dayTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    
    document.getElementById('dailyModalTitle').textContent = utils.formatDateFull(date);
    
    let html = `
        <div class="summary-grid" style="margin-bottom:16px">
            <div class="summary-card expense">
                <div class="card-label">Spent</div>
                <div class="card-value expense">${utils.formatCurrency(expenses)}</div>
            </div>
            <div class="summary-card income">
                <div class="card-label">Received</div>
                <div class="card-value income">${utils.formatCurrency(income)}</div>
            </div>
        </div>
    `;
    
    if (dayTx.length === 0) {
        html += `
            <div class="empty-state">
                <div class="empty-state-icon">📅</div>
                <h4>No transactions</h4>
                <p>Nothing recorded on this day</p>
            </div>
        `;
    } else {
        html += '<div class="tx-list">';
        dayTx.sort((a, b) => (b.time || '').localeCompare(a.time || '')).forEach(tx => {
            html += renderTxItem(tx);
        });
        html += '</div>';
    }
    
    document.getElementById('dailyModalContent').innerHTML = html;
    
    document.querySelectorAll('#dailyModalContent .tx-item').forEach(el => {
        el.addEventListener('click', () => {
            modal.close('dailyModal');
            setTimeout(() => openEditTx(el.dataset.id), 200);
        });
    });
    
    modal.open('dailyModal');
}

// ============ TRANSACTION FORM ============
function openAddTx() {
    state.editingTx = null;
    document.getElementById('modalTitle').textContent = 'Add Transaction';
    document.getElementById('transactionForm').reset();
    document.getElementById('txId').value = '';
    document.getElementById('txDate').value = utils.getToday();
    document.getElementById('txTime').value = utils.getNow();
    document.getElementById('txType').value = 'expense';
    document.getElementById('deleteTxBtn').style.display = 'none';
    
    setTxType('expense');
    populateCategorySelect('expense');
    updateCurrencySymbol();
    modal.open('transactionModal');
}

function openEditTx(id) {
    const tx = state.transactions.find(t => t.id === id);
    if (!tx) return;
    
    state.editingTx = tx;
    document.getElementById('modalTitle').textContent = 'Edit Transaction';
    document.getElementById('txId').value = tx.id;
    document.getElementById('txName').value = tx.name;
    document.getElementById('txAmount').value = tx.amount;
    document.getElementById('txDate').value = tx.date;
    document.getElementById('txTime').value = tx.time || '';
    document.getElementById('txPayment').value = tx.paymentMethod || 'Cash';
    document.getElementById('txNotes').value = tx.notes || '';
    document.getElementById('txType').value = tx.type;
    document.getElementById('deleteTxBtn').style.display = 'flex';
    
    setTxType(tx.type);
    populateCategorySelect(tx.type);
    setTimeout(() => document.getElementById('txCategory').value = tx.category, 10);
    updateCurrencySymbol();
    modal.open('transactionModal');
}

function setTxType(type) {
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });
    document.getElementById('txType').value = type;
    populateCategorySelect(type);
}

function populateCategorySelect(type) {
    const select = document.getElementById('txCategory');
    const cats = state.categories.filter(c => c.type === type);
    select.innerHTML = cats.map(c => {
        const icon = c.emoji ? c.emoji : '•';
        return `<option value="${c.id}">${icon} ${c.name}</option>`;
    }).join('');
}

function updateCurrencySymbol() {
    document.getElementById('currencySymbol').textContent = state.settings.currency;
}

async function saveTx(e) {
    e.preventDefault();
    
    const id = document.getElementById('txId').value;
    const name = document.getElementById('txName').value.trim();
    const amount = parseFloat(document.getElementById('txAmount').value);
    const date = document.getElementById('txDate').value;
    
    if (!name || !amount || !date) {
        toast.error('Please fill all required fields');
        return;
    }
    
    const data = {
        id: id || utils.genId(),
        type: document.getElementById('txType').value,
        name,
        amount,
        date,
        time: document.getElementById('txTime').value,
        category: document.getElementById('txCategory').value,
        paymentMethod: document.getElementById('txPayment').value,
        notes: document.getElementById('txNotes').value.trim(),
        updatedAt: Date.now()
    };
    
    if (!id) data.createdAt = Date.now();
    
    await DB.put('transactions', data);
    
    if (id) {
        const idx = state.transactions.findIndex(t => t.id === id);
        if (idx !== -1) state.transactions[idx] = data;
    } else {
        state.transactions.push(data);
    }
    
    modal.close('transactionModal');
    toast.success(id ? 'Transaction updated!' : 'Transaction added!');
    renderView(state.currentView);
}

async function deleteTx() {
    if (!state.editingTx) return;
    
    modal.confirm('Delete this transaction?', async () => {
        await DB.delete('transactions', state.editingTx.id);
        state.transactions = state.transactions.filter(t => t.id !== state.editingTx.id);
        modal.close('transactionModal');
        toast.success('Transaction deleted');
        renderView(state.currentView);
    });
}

// ============ CATEGORIES ============
function openCategories() {
    state.categoryType = 'expense';
    renderCategoriesList();
    modal.open('categoriesModal');
}

function renderCategoriesList() {
    const cats = state.categories.filter(c => c.type === state.categoryType);
    
    document.querySelectorAll('.cat-tabs .tab').forEach(t => {
        t.classList.toggle('active', t.dataset.type === state.categoryType);
    });
    
    document.getElementById('categoriesList').innerHTML = cats.map(cat => {
        const iconDisplay = cat.emoji ? cat.emoji : utils.getIcon(cat.icon);
        return `
            <div class="cat-item" data-id="${cat.id}">
                <div class="cat-icon" style="background:${cat.color}15;color:${cat.color}">
                    ${iconDisplay}
                </div>
                <div class="cat-name">${cat.name}</div>
                ${cat.isDefault ? '<span class="cat-badge">Default</span>' : ''}
                <div class="cat-actions">
                    <button class="cat-btn edit-cat" data-id="${cat.id}">${Icons.edit}</button>
                    ${!cat.isDefault ? `<button class="cat-btn delete delete-cat" data-id="${cat.id}">${Icons.trash}</button>` : ''}
                </div>
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.edit-cat').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openEditCategory(btn.dataset.id);
        });
    });
    
    document.querySelectorAll('.delete-cat').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteCategory(btn.dataset.id);
        });
    });
}

function openAddCategory() {
    state.editingCat = null;
    state.iconType = 'svg';
    document.getElementById('categoryFormTitle').textContent = 'Add Category';
    document.getElementById('categoryForm').reset();
    document.getElementById('catId').value = '';
    document.getElementById('catType').value = state.categoryType;
    document.getElementById('catColor').value = '#6366f1';
    document.getElementById('catIcon').value = 'tag';
    document.getElementById('catEmoji').value = '';
    
    setIconType('svg');
    renderColorPicker('#6366f1');
    renderIconPicker('tag');
    renderEmojiPicker('');
    updateCategoryPreview();
    modal.open('categoryFormModal');
}

function openEditCategory(id) {
    const cat = state.categories.find(c => c.id === id);
    if (!cat) return;
    
    state.editingCat = cat;
    state.iconType = cat.emoji ? 'emoji' : 'svg';
    
    document.getElementById('categoryFormTitle').textContent = 'Edit Category';
    document.getElementById('catId').value = cat.id;
    document.getElementById('catName').value = cat.name;
    document.getElementById('catType').value = cat.type;
    document.getElementById('catColor').value = cat.color;
    document.getElementById('catIcon').value = cat.icon || 'tag';
    document.getElementById('catEmoji').value = cat.emoji || '';
    
    setIconType(state.iconType);
    renderColorPicker(cat.color);
    renderIconPicker(cat.icon || 'tag');
    renderEmojiPicker(cat.emoji || '');
    updateCategoryPreview();
    modal.open('categoryFormModal');
}

function setIconType(type) {
    state.iconType = type;
    document.querySelectorAll('.icon-type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });
    document.getElementById('svgIconGroup').style.display = type === 'svg' ? 'block' : 'none';
    document.getElementById('emojiIconGroup').style.display = type === 'emoji' ? 'block' : 'none';
    updateCategoryPreview();
}

function renderColorPicker(selected) {
    document.getElementById('colorPicker').innerHTML = colorOptions.map(color => `
        <div class="color-opt ${color === selected ? 'active' : ''}" 
             style="background:${color}" data-color="${color}"></div>
    `).join('');
    
    document.querySelectorAll('.color-opt').forEach(el => {
        el.addEventListener('click', () => {
            document.querySelectorAll('.color-opt').forEach(o => o.classList.remove('active'));
            el.classList.add('active');
            document.getElementById('catColor').value = el.dataset.color;
            updateCategoryPreview();
        });
    });
}

function renderIconPicker(selected) {
    document.getElementById('iconPicker').innerHTML = iconOptions.map(icon => `
        <div class="icon-opt ${icon === selected ? 'active' : ''}" data-icon="${icon}">
            ${utils.getIcon(icon)}
        </div>
    `).join('');
    
    document.querySelectorAll('.icon-opt').forEach(el => {
        el.addEventListener('click', () => {
            document.querySelectorAll('.icon-opt').forEach(o => o.classList.remove('active'));
            el.classList.add('active');
            document.getElementById('catIcon').value = el.dataset.icon;
            updateCategoryPreview();
        });
    });
}

function renderEmojiPicker(selected) {
    document.getElementById('emojiPicker').innerHTML = emojiOptions.map(emoji => `
        <div class="emoji-opt ${emoji === selected ? 'active' : ''}" data-emoji="${emoji}">
            ${emoji}
        </div>
    `).join('');
    
    document.querySelectorAll('.emoji-opt').forEach(el => {
        el.addEventListener('click', () => {
            document.querySelectorAll('.emoji-opt').forEach(o => o.classList.remove('active'));
            el.classList.add('active');
            document.getElementById('catEmoji').value = el.dataset.emoji;
            updateCategoryPreview();
        });
    });
}

function updateCategoryPreview() {
    const name = document.getElementById('catName').value || 'Category';
    const color = document.getElementById('catColor').value;
    
    let iconDisplay;
    if (state.iconType === 'emoji') {
        const emoji = document.getElementById('catEmoji').value;
        iconDisplay = emoji || '📦';
    } else {
        const icon = document.getElementById('catIcon').value;
        iconDisplay = utils.getIcon(icon);
    }
    
    const preview = document.getElementById('categoryPreview');
    preview.innerHTML = `
        <span class="preview-icon" style="background:${color}20;color:${color}">${iconDisplay}</span>
        <span class="preview-name">${name}</span>
    `;
}

async function saveCategory(e) {
    e.preventDefault();
    
    const id = document.getElementById('catId').value;
    const name = document.getElementById('catName').value.trim();
    
    if (!name) {
        toast.error('Please enter a category name');
        return;
    }
    
    // Check for duplicates
    const exists = state.categories.find(c => 
        c.name.toLowerCase() === name.toLowerCase() && c.id !== id
    );
    if (exists) {
        toast.error('A category with this name already exists');
        return;
    }
    
    const data = {
        id: id || utils.genId(),
        name,
        type: document.getElementById('catType').value,
        color: document.getElementById('catColor').value,
        icon: state.iconType === 'svg' ? document.getElementById('catIcon').value : 'tag',
        emoji: state.iconType === 'emoji' ? document.getElementById('catEmoji').value : null,
        isDefault: state.editingCat?.isDefault || false
    };
    
    await DB.put('categories', data);
    
    if (id) {
        const idx = state.categories.findIndex(c => c.id === id);
        if (idx !== -1) state.categories[idx] = data;
    } else {
        state.categories.push(data);
    }
    
    modal.close('categoryFormModal');
    toast.success(id ? 'Category updated!' : 'Category created!');
    renderCategoriesList();
}

async function deleteCategory(id) {
    const cat = state.categories.find(c => c.id === id);
    if (!cat || cat.isDefault) return;
    
    const usedCount = state.transactions.filter(t => t.category === id).length;
    
    modal.confirm(
        usedCount > 0 
            ? `This category is used in ${usedCount} transactions. Delete anyway?`
            : 'Delete this category?',
        async () => {
            await DB.delete('categories', id);
            state.categories = state.categories.filter(c => c.id !== id);
            toast.success('Category deleted');
            renderCategoriesList();
        }
    );
}

// ============ SETTINGS ============
function openSettings() {
    document.getElementById('themeSetting').value = state.settings.theme;
    document.getElementById('fontSetting').value = state.settings.font;
    document.getElementById('currencySetting').value = state.settings.currency;
    modal.open('settingsModal');
}

async function saveTheme(theme) {
    state.settings.theme = theme;
    document.documentElement.dataset.theme = theme;
    await DB.put('settings', { key: 'settings', ...state.settings });
}

async function saveFont(font) {
    state.settings.font = font;
    document.documentElement.dataset.font = font;
    await DB.put('settings', { key: 'settings', ...state.settings });
}

async function saveCurrency(currency) {
    state.settings.currency = currency;
    await DB.put('settings', { key: 'settings', ...state.settings });
    renderView(state.currentView);
}

function openBudgetModal() {
    document.getElementById('monthlyBudget').value = state.settings.monthlyBudget || 50000;
    modal.open('budgetModal');
}

async function saveBudget(e) {
    e.preventDefault();
    state.settings.monthlyBudget = parseFloat(document.getElementById('monthlyBudget').value) || 50000;
    await DB.put('settings', { key: 'settings', ...state.settings });
    modal.close('budgetModal');
    toast.success('Budget updated!');
    if (state.currentView === 'budgetView') renderBudget();
}

async function exportData() {
    const data = {
        transactions: state.transactions,
        categories: state.categories.filter(c => !c.isDefault),
        settings: state.settings,
        exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expensevault-backup-${utils.getToday()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Data exported!');
}

async function clearAllData() {
    modal.confirm('This will delete ALL your data. Continue?', async () => {
        await DB.clear('transactions');
        state.transactions = [];
        toast.success('All data cleared');
        renderView(state.currentView);
    });
}

// ============ SEARCH ============
function toggleSearch() {
    const bar = document.getElementById('searchBar');
    bar.classList.toggle('active');
    if (bar.classList.contains('active')) {
        document.getElementById('searchInput').focus();
    } else {
        document.getElementById('searchInput').value = '';
        renderView(state.currentView);
    }
}

const handleSearch = utils.debounce((query) => {
    if (!query) {
        renderView(state.currentView);
        return;
    }
    
    query = query.toLowerCase();
    const results = state.transactions.filter(t => 
        t.name.toLowerCase().includes(query) ||
        (utils.getCat(t.category)?.name || '').toLowerCase().includes(query)
    );
    
    const container = state.currentView === 'transactionsView' 
        ? document.getElementById('allTransactions')
        : document.getElementById('recentTransactions');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h4>No results</h4>
                <p>No transactions match "${query}"</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = results.slice(0, 20).map(tx => renderTxItem(tx)).join('');
    bindTxClicks(container);
}, 300);

// ============ EVENT BINDINGS ============
function bindEvents() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => navigate(btn.dataset.view));
    });
    
    // FAB
    document.getElementById('addTransactionBtn')?.addEventListener('click', openAddTx);
    
    // View all
    document.getElementById('viewAllTx')?.addEventListener('click', () => navigate('transactionsView'));
    
    // Calendar nav
    document.getElementById('prevMonth')?.addEventListener('click', () => {
        state.currentMonth.setMonth(state.currentMonth.getMonth() - 1);
        renderCalendar();
        renderSummary();
    });
    document.getElementById('nextMonth')?.addEventListener('click', () => {
        state.currentMonth.setMonth(state.currentMonth.getMonth() + 1);
        renderCalendar();
        renderSummary();
    });
    
    // Search
    document.getElementById('searchToggle')?.addEventListener('click', toggleSearch);
    document.getElementById('searchClose')?.addEventListener('click', () => {
        document.getElementById('searchBar').classList.remove('active');
        document.getElementById('searchInput').value = '';
        renderView(state.currentView);
    });
    document.getElementById('searchInput')?.addEventListener('input', (e) => handleSearch(e.target.value));
    
    // Settings
    document.getElementById('settingsToggle')?.addEventListener('click', openSettings);
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        const themes = ['light', 'dark', 'midnight', 'rose', 'emerald'];
        const idx = themes.indexOf(state.settings.theme);
        saveTheme(themes[(idx + 1) % themes.length]);
    });
    document.getElementById('themeSetting')?.addEventListener('change', (e) => saveTheme(e.target.value));
    document.getElementById('fontSetting')?.addEventListener('change', (e) => saveFont(e.target.value));
    document.getElementById('currencySetting')?.addEventListener('change', (e) => saveCurrency(e.target.value));
    document.getElementById('manageCategoriesBtn')?.addEventListener('click', () => {
        modal.close('settingsModal');
        setTimeout(openCategories, 200);
    });
    document.getElementById('setBudgetBtn')?.addEventListener('click', () => {
        modal.close('settingsModal');
        setTimeout(openBudgetModal, 200);
    });
    document.getElementById('exportDataBtn')?.addEventListener('click', exportData);
    document.getElementById('clearDataBtn')?.addEventListener('click', clearAllData);
    
    // Filters
    document.getElementById('filterToggle')?.addEventListener('click', () => {
        document.getElementById('filterPanel')?.classList.toggle('active');
    });
    document.getElementById('clearFilters')?.addEventListener('click', () => {
        document.getElementById('filterType').value = 'all';
        document.getElementById('filterCategory').value = 'all';
        document.getElementById('filterDateFrom').value = '';
        document.getElementById('filterDateTo').value = '';
        renderTransactions();
    });
    ['filterType', 'filterCategory', 'filterDateFrom', 'filterDateTo'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', renderTransactions);
    });
    
    // Transaction form
    document.getElementById('transactionForm')?.addEventListener('submit', saveTx);
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', () => setTxType(btn.dataset.type));
    });
    document.getElementById('deleteTxBtn')?.addEventListener('click', deleteTx);
    
    // Category tabs
    document.querySelectorAll('.cat-tabs .tab').forEach(tab => {
        tab.addEventListener('click', () => {
            state.categoryType = tab.dataset.type;
            renderCategoriesList();
        });
    });
    document.getElementById('addCategoryBtn')?.addEventListener('click', openAddCategory);
    document.getElementById('categoryForm')?.addEventListener('submit', saveCategory);
    document.getElementById('catName')?.addEventListener('input', updateCategoryPreview);
    
    // Icon type switch
    document.querySelectorAll('.icon-type-btn').forEach(btn => {
        btn.addEventListener('click', () => setIconType(btn.dataset.type));
    });
    
    // Budget
    document.getElementById('editBudget')?.addEventListener('click', openBudgetModal);
    document.getElementById('budgetForm')?.addEventListener('submit', saveBudget);
    
    // Modal closes
    document.querySelectorAll('.modal-close-btn, .modal-overlay').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target === el) modal.closeAll();
        });
    });
    
    document.querySelectorAll('.modal-sheet').forEach(el => {
        el.addEventListener('click', (e) => e.stopPropagation());
    });
}

// ============ INIT ============
async function init() {
    try {
        await DB.init();
        
        // Load categories
        let cats = await DB.getAll('categories');
        if (cats.length === 0) {
            for (const cat of defaultCategories) {
                await DB.put('categories', cat);
            }
            cats = [...defaultCategories];
        }
        state.categories = cats;
        
        // Load transactions
        state.transactions = await DB.getAll('transactions');
        
        // Load settings
        const settings = await DB.get('settings', 'settings');
        if (settings) {
            state.settings = { ...state.settings, ...settings };
        }
        
        // Apply theme and font
        document.documentElement.dataset.theme = state.settings.theme;
        document.documentElement.dataset.font = state.settings.font || 'inter';
        
        // Bind events
        bindEvents();
        
        // Initial render
        renderDashboard();
        
        // Register service worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('service-worker.js').catch(console.log);
        }
        
        console.log('✅ ExpenseVault initialized');
    } catch (err) {
        console.error('Init error:', err);
        toast.error('Failed to initialize app');
    }
}

// Start
document.addEventListener('DOMContentLoaded', init);

// Export for analytics.js
window.state = state;
window.utils = utils;
window.Icons = Icons;
window.toast = toast;
window.renderTxItem = renderTxItem;
window.bindTxClicks = bindTxClicks;

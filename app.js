(() => {
  'use strict';

  /* ========================================================================
     1. Constants, Storage Keys, Themes & Fonts
     ======================================================================== */
  const STORAGE_KEYS = {
    DATA: 'rainy_todo_data_v1',
    PREFS: 'rainy_todo_prefs_v1',
    SYNC_CONFIG: 'rainy_todo_sync_config_v1',
    SYNC_META: 'rainy_todo_sync_meta_v1',
  };

  const THEME_META_COLORS = {
    peach: '#DFB8A6',
    mint: '#9FC9BC',
    lavender: '#BFB2D8',
    butter: '#E4CF92',
  };

  const WEEKDAYS_SHORT = ['일', '월', '화', '수', '목', '금', '토'];
  const WEEKDAYS_FULL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

  /* ========================================================================
     2. 56 Custom Pastel SVG Icons (5 Categories, Backward-Compatible IDs)
     ======================================================================== */
  const STICKER_CATEGORIES = [
    { id: 'furniture', label: '가구' },
    { id: 'space', label: '공간' },
    { id: 'appliance', label: '가전' },
    { id: 'kitchen', label: '주방' },
    { id: 'stationery', label: '문구' },
  ];

  const STICKERS = [
    // 가구 (기존 5 + 신규 10 = 15)
    {
      id: 'sofa',
      category: 'furniture',
      name: '소파',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15v-3a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3" fill="#F4DFD5"/><rect x="5" y="15" width="22" height="7" rx="2.5" fill="#E9C3B4"/><path d="M5 17a2 2 0 0 1 2-2h1v7H6.5A1.5 1.5 0 0 1 5 20.5V17ZM27 17a2 2 0 0 0-2-2h-1v7h1.5a1.5 1.5 0 0 0 1.5-1.5V17Z" fill="#DFB09E"/><path d="M8 22v3M24 22v3"/></svg>`,
    },
    {
      id: 'desk',
      category: 'furniture',
      name: '책상',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="24" height="3.5" rx="1.2" fill="#E6C9B0"/><rect x="17" y="14.5" width="9" height="5.5" rx="1" fill="#F4E5D6"/><path d="M20.5 17.2h2M7 14.5V25M25 20v5"/></svg>`,
    },
    {
      id: 'bed',
      category: 'furniture',
      name: '침대',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11v13M27 15v9" /><rect x="8" y="12.5" width="6.5" height="3.5" rx="1.4" fill="#FFF7DF"/><path d="M5 16h19a3 3 0 0 1 3 3v2H5v-5Z" fill="#D9EAE4"/><path d="M5 21h22v2H5z" fill="#E8CFB9"/></svg>`,
    },
    {
      id: 'lamp',
      category: 'furniture',
      name: '스탠드',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 7h11l2.5 8H8l2.5-8Z" fill="#FCE8B2"/><path d="M16 15v10M11.5 25h9"/><path d="M13 18.5v2" stroke="#D89A68"/></svg>`,
    },
    {
      id: 'plant',
      category: 'furniture',
      name: '화분',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 17V9.5" /><path d="M16 13c-3.5 0-5.5-2.2-5.5-5 3 0 5.5 2 5.5 5Z" fill="#CBE3D3"/><path d="M16 12c3.5 0 5.5-2.2 5.5-5-3 0-5.5 2-5.5 5Z" fill="#B5D7C2"/><path d="M10 17h12l-1.6 8.5a1.5 1.5 0 0 1-1.5 1.2h-5.8a1.5 1.5 0 0 1-1.5-1.2L10 17Z" fill="#E6B8A2"/><path d="M9 17h14" stroke-width="2"/></svg>`,
    },
    {
      id: 'hanger',
      category: 'furniture',
      name: '행거',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5h20"/><path d="M8.5 8.5L6.5 26M23.5 8.5l2 17.5M7 22.5h18"/><path d="M16 8.5v2l-4 2.5h8l-4-2.5"/><path d="M11.5 13h9l1.5 5.5h-2.5v3h-7v-3H10L11.5 13Z" fill="#F4DFD5"/></svg>`,
    },
    {
      id: 'nightstand',
      category: 'furniture',
      name: '협탁',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="9" width="18" height="14" rx="2" fill="#EED9C4"/><path d="M7 16h18"/><path d="M14.5 12.5h3M14.5 19.5h3"/><path d="M9.5 23v3.5M22.5 23v3.5"/></svg>`,
    },
    {
      id: 'coffee_table',
      category: 'furniture',
      name: '거실 탁자',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="13" width="23" height="4" rx="1.8" fill="#E8C9B0"/><path d="M8.5 17l-1.8 8M23.5 17l1.8 8M9.5 21.5h13"/></svg>`,
    },
    {
      id: 'carpet',
      category: 'furniture',
      name: '카페트',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="20" height="14" rx="2" fill="#F5E4DA"/><rect x="9.5" y="12" width="13" height="8" rx="1" fill="#E8C3B0" stroke="#C59882"/><path d="M4.5 11.5H6M4.5 16H6M4.5 20.5H6M26 11.5h1.5M26 16h1.5M26 20.5h1.5"/></svg>`,
    },
    {
      id: 'armchair',
      category: 'furniture',
      name: '1인용소파',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14v-3.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V14" fill="#F4DFD5"/><rect x="7.5" y="15.5" width="17" height="6.5" rx="2" fill="#E9C3B4"/><path d="M6.5 15.5a2 2 0 0 1 2-2h1.5v8.5H7.5a1.5 1.5 0 0 1-1.5-1.5v-5ZM25.5 15.5a2 2 0 0 0-2-2H22v8.5h2.5a1.5 1.5 0 0 0 1.5-1.5v-5Z" fill="#DFB09E"/><path d="M10 22v3M22 22v3"/></svg>`,
    },
    {
      id: 'tv_stand',
      category: 'furniture',
      name: '거실장',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="13" width="24" height="9.5" rx="2" fill="#EDE0D3"/><path d="M11.5 13v9.5M20.5 13v9.5M11.5 17.8h9"/><circle cx="8.5" cy="17.8" r="0.8" fill="#4D3B34" stroke="none"/><circle cx="23.5" cy="17.8" r="0.8" fill="#4D3B34" stroke="none"/><path d="M7 22.5v3M25 22.5v3"/></svg>`,
    },
    {
      id: 'chest_drawers',
      category: 'furniture',
      name: '서랍장',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="6.5" width="19" height="18.5" rx="2" fill="#F2E2D4"/><path d="M6.5 12.5h19M6.5 18.8h19"/><path d="M14.5 9.5h3M14.5 15.6h3M14.5 21.8h3"/><path d="M9 25v2M23 25v2"/></svg>`,
    },
    {
      id: 'tv',
      category: 'furniture',
      name: 'TV',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="7.5" width="23" height="14.5" rx="2" fill="#DCECF4"/><path d="M9 12l3-2M12.5 14l4.5-3" stroke="#FFFFFF"/><path d="M12.5 22l-2 3.5M19.5 22l2 3.5M10 25.5h12"/></svg>`,
    },
    {
      id: 'desktop_pc',
      category: 'furniture',
      name: '데스크탑',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="8" width="15" height="11.5" rx="1.8" fill="#DCECF4"/><path d="M12 19.5v4M9 23.5h6"/><rect x="21.5" y="7" width="6.5" height="17" rx="1.5" fill="#EAE4DF"/><path d="M23.5 10.5h2.5"/><circle cx="24.8" cy="20.5" r="0.9" fill="#BA7A61" stroke="none"/></svg>`,
    },
    {
      id: 'monitor',
      category: 'furniture',
      name: '모니터',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="22" height="14" rx="2" fill="#E1EFF6"/><path d="M5 18.2h22" fill="#F2ECE7"/><path d="M16 21v4M11 25h10"/><path d="M8.5 11.5l3-2" stroke="#FFFFFF"/></svg>`,
    },

    // 공간 (기존 1 + 신규 9 = 10)
    {
      id: 'window',
      category: 'space',
      name: '창문',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="20" height="19" rx="2" fill="#DCEEF7"/><path d="M16 6v19M6 15.5h20"/><path d="M4.5 25h23" stroke-width="2"/><path d="M9.5 10l2.5-2M19 19l2.5-2" stroke="#FFFFFF"/></svg>`,
    },
    {
      id: 'bathroom',
      category: 'space',
      name: '욕실',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 15.5v-5a2.5 2.5 0 0 1 5 0v1"/><path d="M4.5 15.5h23v3.5a5 5 0 0 1-5 5h-13a5 5 0 0 1-5-5v-3.5Z" fill="#DCEFF6"/><path d="M9.5 24l-1 2.5M22.5 24l1 2.5"/><circle cx="15" cy="12" r="1.2" fill="#FFFFFF" stroke="#7AAEC4"/><circle cx="18.5" cy="10" r="1" fill="#FFFFFF" stroke="#7AAEC4"/></svg>`,
    },
    {
      id: 'living_room',
      category: 'space',
      name: '거실',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="6" width="22" height="19" rx="2.5" fill="#FFF7EB"/><rect x="11" y="9" width="10" height="5.5" rx="1" fill="#DCEEF7"/><path d="M8.5 21.5v-3a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" fill="#F2D7C9"/><path d="M7.5 21.5h17v2h-17z" fill="#E8BFA9"/></svg>`,
    },
    {
      id: 'veranda',
      category: 'space',
      name: '베란다',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="6" width="21" height="19" rx="2" fill="#DDF0F8"/><path d="M16 6v12.5"/><path d="M5.5 18.5h21v6.5h-21z" fill="#F4ECE4"/><path d="M9.5 18.5v6.5M14 18.5v6.5M18 18.5v6.5M22.5 18.5v6.5"/><circle cx="21" cy="10.5" r="2" fill="#FCE29C" stroke="#D9A84E"/></svg>`,
    },
    {
      id: 'kitchen_room',
      category: 'space',
      name: '주방',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="5.5" width="20" height="6.5" rx="1.3" fill="#EFE4DC"/><path d="M16 5.5v6.5"/><rect x="5.5" y="16.5" width="21" height="9.5" rx="1.5" fill="#F5DFD5"/><path d="M13 16.5v9.5M19 16.5v9.5"/><path d="M9.5 16.5v-2.2a1.4 1.4 0 0 1 2.8 0"/></svg>`,
    },
    {
      id: 'utility_room',
      category: 'space',
      name: '다용도실',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="5.5" width="20" height="21" rx="2" fill="#F5F3EF"/><path d="M6 13.5h20M6 20h20"/><rect x="9.5" y="8.5" width="5.5" height="5" rx="1" fill="#CBE3D3"/><rect x="17" y="9" width="5" height="4.5" rx="1" fill="#F4DFD5"/><rect x="10" y="15.5" width="12" height="4.5" rx="1" fill="#DCECF4"/></svg>`,
    },
    {
      id: 'room_1',
      category: 'space',
      name: '룸1',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="4.5" width="18" height="23" rx="2.5" fill="#F4DFD5"/><path d="M13.5 12.8l2.5-1.8v10.2M13 21.2h5.6" stroke-width="2.1"/><circle cx="22.2" cy="16" r="0.9" fill="#4D3B34" stroke="none"/></svg>`,
    },
    {
      id: 'room_2',
      category: 'space',
      name: '룸2',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="4.5" width="18" height="23" rx="2.5" fill="#DFF0EA"/><path d="M12.4 13.5c0-1.6 1.3-2.6 3-2.6s2.9 1 2.9 2.5c0 1.2-.8 2.1-2.1 3.3l-3.8 4.4h6.1" stroke-width="2"/><circle cx="22.2" cy="16" r="0.9" fill="#4D3B34" stroke="none"/></svg>`,
    },
    {
      id: 'room_3',
      category: 'space',
      name: '룸3',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="4.5" width="18" height="23" rx="2.5" fill="#EAE3F6"/><path d="M12.6 12.2c.6-.8 1.5-1.3 2.7-1.3 1.7 0 2.9 1 2.9 2.4 0 1.2-.8 2.1-2 2.4 1.4.3 2.3 1.3 2.3 2.7 0 1.6-1.3 2.8-3.2 2.8-1.2 0-2.2-.5-2.8-1.3" stroke-width="2"/><circle cx="22.2" cy="16" r="0.9" fill="#4D3B34" stroke="none"/></svg>`,
    },
    {
      id: 'room_4',
      category: 'space',
      name: '룸4',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="4.5" width="18" height="23" rx="2.5" fill="#FCF2CE"/><path d="M17.2 21.2V11l-4.8 6.8h6.7" stroke-width="2"/><circle cx="22.2" cy="16" r="0.9" fill="#4D3B34" stroke="none"/></svg>`,
    },

    // 가전 (기존 6 + 신규 10 = 16)
    {
      id: 'washer',
      category: 'appliance',
      name: '세탁기',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="5" width="19" height="22" rx="2.5" fill="#F4F6F7"/><path d="M6.5 10h19"/><circle cx="10.5" cy="7.5" r="0.9" fill="#4D3B34" stroke="none"/><circle cx="21" cy="7.5" r="0.9" fill="#BA7A61" stroke="none"/><circle cx="16" cy="18" r="5.3" fill="#D5E9F2"/><path d="M11.6 18.5c1.5-1 2.8 1 4.4 0s2.9-1 4.4 0" stroke="#7AAEC4"/></svg>`,
    },
    {
      id: 'coffee_machine',
      category: 'appliance',
      name: '커피머신',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 6h18v5H7V6Z" fill="#DFC3B4"/><path d="M8 11v13h16v-2.5H12.5V11" fill="#EFE4DC"/><path d="M7 24h18v2.5H7z" fill="#D2B19F"/><path d="M14.5 16h5v4a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-4Z" fill="#FFFDF8"/><path d="M17 11v2.5"/></svg>`,
    },
    {
      id: 'laptop',
      category: 'appliance',
      name: '노트북',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="7" width="19" height="13" rx="2" fill="#DCECF4"/><path d="M4.5 20h23l1.5 4.5a1 1 0 0 1-.95 1.3H3.95a1 1 0 0 1-.95-1.3L4.5 20Z" fill="#EDE6E0"/><path d="M13 22.8h6"/></svg>`,
    },
    {
      id: 'fan',
      category: 'appliance',
      name: '선풍기',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="13" r="7.5" fill="#E3F1EC"/><circle cx="16" cy="13" r="1.8" fill="#BA7A61"/><path d="M16 11.2c-1.5-2.5.5-4.3 2-3.5M14.4 14c-2.8-.2-3.6 2-2.2 3M17.6 14c1.3 2.5 3.6 1.8 3.2.2"/><path d="M16 20.5v5M11 26h10"/></svg>`,
    },
    {
      id: 'aircon',
      category: 'appliance',
      name: '에어컨',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="8" width="23" height="10" rx="2.5" fill="#F2F7FA"/><path d="M7.5 14.5h17"/><path d="M10 21.5c0 1.4-1 2.2-1 3.3M16 21.5c0 1.4-1 2.2-1 3.3M22 21.5c0 1.4-1 2.2-1 3.3" stroke="#79ACC4"/></svg>`,
    },
    {
      id: 'vacuum',
      category: 'appliance',
      name: '청소기',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 6l-5 17" stroke-width="2"/><rect x="14.2" y="8.5" width="4.5" height="7" rx="1.6" transform="rotate(16 16.5 12)" fill="#D8CBE9"/><path d="M7.5 23.5h9.5l1 2.5H6.5l1-2.5Z" fill="#DFC3B4"/><path d="M17.5 6h3"/></svg>`,
    },
    {
      id: 'iron',
      category: 'appliance',
      name: '다리미',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 15.5l2-5.5h8.5l2 5.5" /><path d="M5.5 21.5c.8-4 4-6 8.5-6h11.5v6h-20Z" fill="#D5E9F2"/><path d="M5 23.5h21" stroke-width="2"/><path d="M9 10.5c0-1 .8-1.4.8-2.3M13 8c0-1 .8-1.4.8-2.3" stroke="#8EB8C9"/></svg>`,
    },
    {
      id: 'ironing_board',
      category: 'appliance',
      name: '다리미대',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13c0-1.4 1.2-2.5 3-2.5h15c2.8 0 5 1.1 5 2.5s-2.2 2.5-5 2.5h-15c-1.8 0-3-1.1-3-2.5Z" fill="#F4DFD5"/><path d="M10.5 15.5L21 26M21.5 15.5L11 26"/><path d="M7.5 26h17" stroke-dasharray="2 2" stroke="#C59C89"/></svg>`,
    },
    {
      id: 'air_purifier',
      category: 'appliance',
      name: '공기청정기',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="7.5" width="15" height="19.5" rx="3" fill="#EDF4F1"/><circle cx="16" cy="18.5" r="4" fill="#CBE3D3"/><circle cx="16" cy="18.5" r="1.2" fill="#4D3B34" stroke="none"/><path d="M12.5 11.5h7"/><path d="M12 5.2c1.2-.8 2.4.8 4 0s2.8-.8 4 0" stroke="#7AAEC4"/></svg>`,
    },
    {
      id: 'induction',
      category: 'appliance',
      name: '인덕션',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="8" width="23" height="16" rx="2.5" fill="#E7ECEF"/><circle cx="11.5" cy="15" r="3.6" fill="#FFFDF8"/><circle cx="20.5" cy="15" r="3.6" fill="#FFFDF8"/><circle cx="11.5" cy="15" r="1.4" fill="#E9A896" stroke="none"/><circle cx="20.5" cy="15" r="1.4" fill="#E9A896" stroke="none"/><path d="M9 21h14" stroke="#7B665D"/></svg>`,
    },
    {
      id: 'washer_dryer',
      category: 'appliance',
      name: '세탁건조기',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7.5" y="4.5" width="17" height="23" rx="2" fill="#F4F6F7"/><path d="M7.5 16h17"/><circle cx="16" cy="10.5" r="3.4" fill="#FCE8B2"/><circle cx="16" cy="21.8" r="3.4" fill="#D5E9F2"/></svg>`,
    },
    {
      id: 'electric_kettle',
      category: 'appliance',
      name: '커피포트',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 9h10l1.5 14H9L10.5 9Z" fill="#F5EAE2"/><path d="M10 9l-3.5 3.5L9 14"/><path d="M20.5 11.5h2.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1.3"/><rect x="7.5" y="23" width="16" height="3" rx="1" fill="#D8C2B3"/><path d="M15.5 13v5" stroke="#8EB8C9"/></svg>`,
    },
    {
      id: 'rice_cooker',
      category: 'appliance',
      name: '전기밥솥',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14a9 9 0 0 1 18 0" fill="#F4DFD5"/><rect x="6.5" y="14" width="19" height="10.5" rx="3.5" fill="#FFFDF8"/><path d="M6.5 17h19"/><rect x="12.5" y="19" width="7" height="3" rx="1" fill="#D5E7E1"/><path d="M14.5 6.5h3"/></svg>`,
    },
    {
      id: 'microwave',
      category: 'appliance',
      name: '전자레인지',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="8.5" width="23" height="15" rx="2" fill="#F4F1EE"/><rect x="7" y="11" width="13.5" height="10" rx="1.2" fill="#DCECF4"/><circle cx="24" cy="13.5" r="1.2" fill="#E6B8A2"/><circle cx="24" cy="18.5" r="1.2" fill="#CBE3D3"/><path d="M8.5 23.5v1.8M23.5 23.5v1.8"/></svg>`,
    },
    {
      id: 'refrigerator',
      category: 'appliance',
      name: '냉장고',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="4.5" width="16" height="23" rx="2.5" fill="#EAF4F8"/><path d="M8 15.5h16"/><path d="M20.5 9.5v3.5M20.5 18.5v3.5"/></svg>`,
    },
    {
      id: 'smartphone',
      category: 'appliance',
      name: '휴대폰',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9.5" y="4.5" width="13" height="23" rx="2.8" fill="#EAE3F6"/><rect x="11.5" y="7.5" width="9" height="15.5" rx="1" fill="#FFFDF8"/><path d="M14.5 6h3"/><circle cx="16" cy="25.2" r="0.9" fill="#4D3B34" stroke="none"/></svg>`,
    },

    // 주방 (기존 6 + 신규 3 = 9)
    {
      id: 'frying_pan',
      category: 'kitchen',
      name: '프라이팬',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="16" r="8" fill="#DED9D5"/><circle cx="13.5" cy="16" r="4.8" fill="#FFFDF7"/><circle cx="13.5" cy="16" r="2.1" fill="#F6C85F" stroke="none"/><path d="M21.5 16h6" stroke-width="2.4"/></svg>`,
    },
    {
      id: 'pot',
      category: 'kitchen',
      name: '냄비',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 14h17v8.5a2.5 2.5 0 0 1-2.5 2.5H10a2.5 2.5 0 0 1-2.5-2.5V14Z" fill="#F2D7C9"/><path d="M6.5 14h19c-.8-3-3.8-4.5-9.5-4.5S7.3 11 6.5 14Z" fill="#E8BFA9"/><path d="M14.5 9.5V7.5h3v2M5 16.5h2.5M24.5 16.5H27"/></svg>`,
    },
    {
      id: 'mug',
      category: 'kitchen',
      name: '머그컵',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 12h13v10a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4V12Z" fill="#F9ECE2"/><path d="M20.5 14h2.2a2.8 2.8 0 0 1 0 5.6h-2.2"/><path d="M11.5 8.5c0-1.2 1-1.6 1-2.8M16 8.5c0-1.2 1-1.6 1-2.8" stroke="#C59C89"/><path d="M8.5 14.5h11" stroke="#CFA187"/></svg>`,
    },
    {
      id: 'kettle',
      category: 'kitchen',
      name: '주전자',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 13h11l2 11.5H8.5L10.5 13Z" fill="#D5E7E1"/><path d="M12.5 13c0-3 7-3 7 0"/><path d="M15.5 9.5h1"/><path d="M9.5 18.5l-4-3.5M22 14.5a3.5 3.5 0 0 1 2 6.5"/></svg>`,
    },
    {
      id: 'toaster',
      category: 'kitchen',
      name: '토스터',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 13V9.2a2.2 2.2 0 0 1 4.4 0V13M17.1 13V9.2a2.2 2.2 0 0 1 4.4 0V13" fill="#F7E2B3"/><rect x="6.5" y="13" width="19" height="12" rx="3" fill="#F4DAD0"/><path d="M25.5 17.5h1.8M9 25v1.5M23 25v1.5"/></svg>`,
    },
    {
      id: 'tableware',
      category: 'kitchen',
      name: '식기',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16.5" r="7.2" fill="#FFFDF8"/><circle cx="16" cy="16.5" r="4.1" fill="#F5EAE2" stroke="#D2B6A6"/><path d="M5.5 8.5v5.5a1.5 1.5 0 0 0 3 0V8.5M7 8.5V24M25.5 8.5v15.5M25.5 8.5c1.8 0 2.2 2.5 2.2 4.5s-.4 2.5-2.2 2.5"/></svg>`,
    },
    {
      id: 'dish_rack',
      category: 'kitchen',
      name: '식기건조대',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="13.5" r="4" fill="#FFF8EE"/><circle cx="15" cy="13.5" r="4" fill="#E3F1EC"/><rect x="19.5" y="11" width="5" height="6" rx="1.2" fill="#F4DFD5"/><rect x="5" y="17" width="22" height="5" rx="1.5" fill="#DCECF4"/><path d="M5 23.5h22" stroke-width="2"/></svg>`,
    },
    {
      id: 'three_tier_tray',
      category: 'kitchen',
      name: '삼단트레이',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7.5V25M14.5 6.5a1.5 1.5 0 1 1 3 0"/><path d="M11 11.5h10M8.5 17.5h15M6 23.5h20" stroke-width="2.1"/><ellipse cx="16" cy="11.5" rx="5.5" ry="1.4" fill="#FCE8B2"/><ellipse cx="16" cy="17.5" rx="8" ry="1.5" fill="#F4DFD5"/><ellipse cx="16" cy="23.5" rx="10" ry="1.6" fill="#DFF0EA"/></svg>`,
    },
    {
      id: 'dining_set',
      category: 'kitchen',
      name: '식탁&의자',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="10.5" y="14" width="11" height="2.8" rx="1" fill="#E6C9B0"/><path d="M16 16.8V24M12.5 24h7"/><path d="M5.5 11.5v12.5M5.5 18h3.8v6" /><path d="M26.5 11.5v12.5M26.5 18h-3.8v6"/><rect x="5.5" y="16.5" width="3.8" height="1.8" fill="#F4DFD5"/><rect x="22.7" y="16.5" width="3.8" height="1.8" fill="#F4DFD5"/></svg>`,
    },

    // 문구 (기존 6 유지)
    {
      id: 'fountain_pen',
      category: 'stationery',
      name: '만년필',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6.5l4.5 4.5-9.5 9.5-5.5 1 1-5.5L21 6.5Z" fill="#DFD4EE"/><path d="M10.5 21.5L7 25l3.5-3.5M14 14l4 4" /><circle cx="15.2" cy="16.8" r="1" fill="#4D3B34" stroke="none"/></svg>`,
    },
    {
      id: 'notebook',
      category: 'stationery',
      name: '노트',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="5.5" width="16" height="21" rx="2" fill="#FCF5DE"/><path d="M12.5 5.5v21"/><path d="M6.5 10h3M6.5 16h3M6.5 22h3"/><path d="M15.5 11.5h6M15.5 15.5h6M15.5 19.5h4" stroke="#B79E74"/></svg>`,
    },
    {
      id: 'scissors',
      category: 'stationery',
      name: '가위',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="21.5" r="3.2" fill="#F4CFC4"/><circle cx="19.5" cy="22.5" r="3.2" fill="#F4CFC4"/><path d="M11.8 19l8.7-12.5M17.5 19.8L11.5 6.5"/></svg>`,
    },
    {
      id: 'tape',
      category: 'stationery',
      name: '테이프',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="16.5" r="8" fill="#F5DFD5"/><circle cx="14" cy="16.5" r="3.2" fill="#FFFDF9"/><path d="M14 24.5h12.5v-4.2H20" fill="#F5DFD5"/></svg>`,
    },
    {
      id: 'clip',
      category: 'stationery',
      name: '클립',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 10.5l-7.8 7.8a2.5 2.5 0 0 0 3.5 3.5l8.8-8.8a4.4 4.4 0 0 0-6.2-6.2l-8.9 8.9a6.2 6.2 0 0 0 8.8 8.8l6.8-6.8" stroke="#7A9E94"/></svg>`,
    },
    {
      id: 'book',
      category: 'stationery',
      name: '책',
      svg: `<svg viewBox="0 0 32 32" fill="none" stroke="#4D3B34" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7.5h8a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H6v-16Z" fill="#EFE4DC"/><path d="M26 7.5h-8a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h8v-16Z" fill="#FFF8EE"/><path d="M9 12h4M9 16h4M19 12h4M19 16h4" stroke="#B6998A"/></svg>`,
    },
  ];

  const STICKER_MAP = new Map(STICKERS.map((s) => [s.id, s]));

  const EMPTY_ICON_SVG = `<svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="#9C8A81" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="18" height="20" rx="3" stroke-dasharray="3 2.5"/><path d="M16 12v8M12 16h8"/></svg>`;
  const CHECK_SVG = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4l3.1 3.1 6.5-6.8"/></svg>`;
  const MINI_CHECK_SVG = `<svg viewBox="0 0 12 12" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 6.2l2.4 2.4 5.2-5.2"/></svg>`;

  /* ========================================================================
     3. Date Utilities (Local Calendar-Safe YYYY-MM-DD)
     ======================================================================== */
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatDateKey(dateObj) {
    return `${dateObj.getFullYear()}-${pad2(dateObj.getMonth() + 1)}-${pad2(dateObj.getDate())}`;
  }

  function getTodayKey() {
    return formatDateKey(new Date());
  }

  function parseDateNoon(dateKey) {
    const [y, m, d] = dateKey.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0, 0);
  }

  function addDays(dateKey, delta) {
    const d = parseDateNoon(dateKey);
    d.setDate(d.getDate() + delta);
    return formatDateKey(d);
  }

  function addMonths(year, month1to12, delta) {
    const d = new Date(year, month1to12 - 1 + delta, 1, 12, 0, 0, 0);
    return { year: d.getFullYear(), month: d.getMonth() + 1 };
  }

  function diffCalendarDays(laterKey, earlierKey) {
    const ms = parseDateNoon(laterKey).getTime() - parseDateNoon(earlierKey).getTime();
    return Math.round(ms / 86400000);
  }

  function formatMemoDateLabel(dateKey) {
    const d = parseDateNoon(dateKey);
    const [y, m, day] = dateKey.split('-');
    return `${y}. ${m}. ${day} (${WEEKDAYS_SHORT[d.getDay()]})`;
  }

  function formatHeaderDate(dateKey) {
    const d = parseDateNoon(dateKey);
    return {
      main: `${d.getMonth() + 1}월 ${d.getDate()}일`,
      weekday: WEEKDAYS_FULL[d.getDay()],
    };
  }

  function createId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return `${prefix}_${window.crypto.randomUUID()}`;
    }
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
  }

  /* ========================================================================
     4. Application State & Persistence
     ======================================================================== */
  function createEmptyData() {
    return {
      version: 1,
      todos: [],
      memos: [],
      stickers: [],
    };
  }

  function normalizeData(raw) {
    if (!raw || typeof raw !== 'object') return createEmptyData();
    const todos = Array.isArray(raw.todos) ? raw.todos.filter((x) => x && x.id) : [];
    const memos = Array.isArray(raw.memos) ? raw.memos.filter((x) => x && x.id) : [];
    const stickers = Array.isArray(raw.stickers) ? raw.stickers.filter((x) => x && x.id) : [];
    return { version: 1, todos, memos, stickers };
  }

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function saveJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  const todayKeyInit = getTodayKey();
  const initialDateParts = todayKeyInit.split('-').map(Number);

  const state = {
    selectedDate: todayKeyInit,
    calYear: initialDateParts[0],
    calMonth: initialDateParts[1],
    calAnchorDate: todayKeyInit,
    prefs: Object.assign(
      { theme: 'peach', font: 'gothic', calMode: null },
      loadJsonStorage(STORAGE_KEYS.PREFS, {})
    ),
    data: normalizeData(loadJsonStorage(STORAGE_KEYS.DATA, createEmptyData())),
    syncConfig: Object.assign(
      { owner: '', repo: '', branch: 'main', path: 'data.json', token: '' },
      loadJsonStorage(STORAGE_KEYS.SYNC_CONFIG, {})
    ),
    syncMeta: Object.assign(
      { sha: null, lastSyncedAt: null, status: 'idle', statusText: '미연결' },
      loadJsonStorage(STORAGE_KEYS.SYNC_META, {})
    ),
    composerType: 'today',
    composerIcon: '',
    composerIconCat: 'furniture',
    stickerDrawerOpen: false,
    stickerDrawerCat: 'furniture',
  };

  function getActiveCalMode() {
    if (state.prefs.calMode === 'month' || state.prefs.calMode === 'week') {
      return state.prefs.calMode;
    }
    return window.innerWidth < 768 ? 'week' : 'month';
  }

  function saveDataLocal() {
    saveJsonStorage(STORAGE_KEYS.DATA, state.data);
  }

  function savePrefsLocal() {
    saveJsonStorage(STORAGE_KEYS.PREFS, state.prefs);
  }

  function saveSyncConfigLocal() {
    saveJsonStorage(STORAGE_KEYS.SYNC_CONFIG, state.syncConfig);
  }

  function saveSyncMetaLocal() {
    saveJsonStorage(STORAGE_KEYS.SYNC_META, state.syncMeta);
  }

  /* ========================================================================
     5. DOM References
     ======================================================================== */
  const el = {
    html: document.documentElement,
    metaThemeColor: document.getElementById('metaThemeColor'),
    fontSelectDesktop: document.getElementById('fontSelectDesktop'),
    themePills: document.querySelectorAll('[data-theme-choice]'),
    fontChoicePills: document.querySelectorAll('[data-font-choice]'),
    btnStyleModal: document.getElementById('btnStyleModal'),
    styleModalBackdrop: document.getElementById('styleModalBackdrop'),
    btnCloseStyleModal: document.getElementById('btnCloseStyleModal'),

    btnSyncModal: document.getElementById('btnSyncModal'),
    syncStatusDot: document.getElementById('syncStatusDot'),
    syncModalBackdrop: document.getElementById('syncModalBackdrop'),
    btnCloseSyncModal: document.getElementById('btnCloseSyncModal'),
    syncForm: document.getElementById('syncForm'),
    syncOwner: document.getElementById('syncOwner'),
    syncRepo: document.getElementById('syncRepo'),
    syncBranch: document.getElementById('syncBranch'),
    syncPath: document.getElementById('syncPath'),
    syncToken: document.getElementById('syncToken'),
    syncStatusText: document.getElementById('syncStatusText'),
    btnTestSync: document.getElementById('btnTestSync'),
    btnNowSync: document.getElementById('btnNowSync'),
    btnExportJson: document.getElementById('btnExportJson'),
    btnImportJson: document.getElementById('btnImportJson'),
    importFileInput: document.getElementById('importFileInput'),

    calMonthTitle: document.getElementById('calMonthTitle'),
    btnModeMonth: document.getElementById('btnModeMonth'),
    btnModeWeek: document.getElementById('btnModeWeek'),
    btnCalPrev: document.getElementById('btnCalPrev'),
    btnCalToday: document.getElementById('btnCalToday'),
    btnCalNext: document.getElementById('btnCalNext'),
    btnCalPrevMobile: document.getElementById('btnCalPrevMobile'),
    btnCalNextMobile: document.getElementById('btnCalNextMobile'),
    calendarGrid: document.getElementById('calendarGrid'),

    btnStickerToggle: document.getElementById('btnStickerToggle'),
    stickerDrawer: document.getElementById('stickerDrawer'),
    stickerCategoryTabs: document.getElementById('stickerCategoryTabs'),
    stickerPaletteGrid: document.getElementById('stickerPaletteGrid'),

    memoDateLabel: document.getElementById('memoDateLabel'),
    memoTextarea: document.getElementById('memoTextarea'),

    selectedDateMain: document.getElementById('selectedDateMain'),
    selectedDateWeekday: document.getElementById('selectedDateWeekday'),
    btnDayPrev: document.getElementById('btnDayPrev'),
    btnDayToday: document.getElementById('btnDayToday'),
    btnDayNext: document.getElementById('btnDayNext'),

    attachedStickersBar: document.getElementById('attachedStickersBar'),

    todoComposerForm: document.getElementById('todoComposerForm'),
    btnTypeToday: document.getElementById('btnTypeToday'),
    btnTypeCarryover: document.getElementById('btnTypeCarryover'),
    btnTodoIconPicker: document.getElementById('btnTodoIconPicker'),
    todoIconPopover: document.getElementById('todoIconPopover'),
    todoIconCatTabs: document.getElementById('todoIconCatTabs'),
    btnTodoIconNone: document.getElementById('btnTodoIconNone'),
    todoIconGrid: document.getElementById('todoIconGrid'),
    todoInput: document.getElementById('todoInput'),

    countToday: document.getElementById('countToday'),
    countCarryover: document.getElementById('countCarryover'),
    listToday: document.getElementById('listToday'),
    listCarryover: document.getElementById('listCarryover'),
  };

  /* ========================================================================
     6. Core Todo, Memo, Sticker Domain Logic
     ======================================================================== */
  function isTodoVisibleOnDate(todo, dateKey) {
    if (!todo || todo.deleted) return false;
    if (todo.type === 'today') {
      return todo.date === dateKey;
    }
    if (todo.type === 'carryover') {
      if (dateKey < todo.date) return false;
      if (todo.completed && todo.completedDate && dateKey > todo.completedDate) {
        return false;
      }
      return true;
    }
    return false;
  }

  function isTodoCompletedOnDate(todo, dateKey) {
    if (!todo) return false;
    if (todo.type === 'today') {
      return Boolean(todo.completed);
    }
    if (todo.type === 'carryover') {
      return Boolean(todo.completed && todo.completedDate && dateKey >= todo.completedDate);
    }
    return false;
  }

  function getElapsedDays(todo, dateKey) {
    if (!todo || todo.type !== 'carryover') return 0;
    return Math.max(0, diffCalendarDays(dateKey, todo.date));
  }

  function sortTodosForDate(todos, dateKey) {
    return todos.slice().sort((a, b) => {
      const aStar = Boolean(a.starred);
      const bStar = Boolean(b.starred);
      if (aStar !== bStar) return aStar ? -1 : 1;

      const aComp = isTodoCompletedOnDate(a, dateKey);
      const bComp = isTodoCompletedOnDate(b, dateKey);
      if (aComp !== bComp) return aComp ? 1 : -1;

      if (aStar && bStar) {
        const aStarTs = Date.parse(a.starredAt || a.createdAt || 0) || 0;
        const bStarTs = Date.parse(b.starredAt || b.createdAt || 0) || 0;
        if (aStarTs !== bStarTs) return bStarTs - aStarTs;
      }

      const aCreate = Date.parse(a.createdAt || 0) || 0;
      const bCreate = Date.parse(b.createdAt || 0) || 0;
      return aCreate - bCreate;
    });
  }

  function getMemoEntry(dateKey) {
    const id = `memo_${dateKey}`;
    return state.data.memos.find((m) => m.id === id) || null;
  }

  function getMemoText(dateKey) {
    const entry = getMemoEntry(dateKey);
    if (!entry || entry.deleted) return '';
    return entry.text || '';
  }

  function getActiveStickersForDate(dateKey) {
    return state.data.stickers
      .filter((s) => !s.deleted && s.date === dateKey && STICKER_MAP.has(s.stickerId))
      .sort((a, b) => (Date.parse(a.createdAt || 0) || 0) - (Date.parse(b.createdAt || 0) || 0));
  }

  function getDaySummary(dateKey) {
    const visible = state.data.todos.filter((t) => isTodoVisibleOnDate(t, dateKey));
    const hasPending = visible.some((t) => !isTodoCompletedOnDate(t, dateKey));
    const allCompleted = visible.length > 0 && !hasPending;
    const hasMemo = getMemoText(dateKey).trim().length > 0;
    return { hasPending, allCompleted, hasMemo };
  }

  /* ========================================================================
     7. Theme & Font Application
     ======================================================================== */
  function applyThemeAndFont() {
    const theme = THEME_META_COLORS[state.prefs.theme] ? state.prefs.theme : 'peach';
    const font = ['gothic', 'dodum', 'gaegu', 'jua', 'serif'].includes(state.prefs.font)
      ? state.prefs.font
      : 'gothic';

    state.prefs.theme = theme;
    state.prefs.font = font;

    el.html.setAttribute('data-theme', theme);
    el.html.setAttribute('data-font', font);
    el.metaThemeColor.setAttribute('content', THEME_META_COLORS[theme]);

    if (el.fontSelectDesktop.value !== font) {
      el.fontSelectDesktop.value = font;
    }

    el.themePills.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.themeChoice === theme);
    });
    el.fontChoicePills.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.fontChoice === font);
    });
  }

  function setTheme(theme) {
    if (!THEME_META_COLORS[theme]) return;
    state.prefs.theme = theme;
    savePrefsLocal();
    applyThemeAndFont();
  }

  function setFont(font) {
    state.prefs.font = font;
    savePrefsLocal();
    applyThemeAndFont();
  }

  /* ========================================================================
     8. Rendering
     ======================================================================== */
  function renderDateHeader() {
    const { main, weekday } = formatHeaderDate(state.selectedDate);
    el.selectedDateMain.textContent = main;
    el.selectedDateWeekday.textContent = weekday;
  }

  function renderCalendar() {
    const mode = getActiveCalMode();
    el.btnModeMonth.classList.toggle('is-active', mode === 'month');
    el.btnModeWeek.classList.toggle('is-active', mode === 'week');

    const todayKey = getTodayKey();
    const frag = document.createDocumentFragment();

    if (mode === 'month') {
      el.calMonthTitle.textContent = `${state.calYear}년 ${state.calMonth}월`;
      const firstDay = new Date(state.calYear, state.calMonth - 1, 1, 12, 0, 0, 0);
      const startWeekday = firstDay.getDay();
      const daysInMonth = new Date(state.calYear, state.calMonth, 0).getDate();

      for (let i = 0; i < startWeekday; i += 1) {
        const empty = document.createElement('div');
        empty.className = 'cal-cell-empty';
        frag.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const key = `${state.calYear}-${pad2(state.calMonth)}-${pad2(day)}`;
        const wd = (startWeekday + day - 1) % 7;
        frag.appendChild(createCalendarDayButton(key, day, wd, todayKey));
      }
    } else {
      const anchor = parseDateNoon(state.calAnchorDate);
      const anchorWeekday = anchor.getDay();
      const sundayKey = addDays(state.calAnchorDate, -anchorWeekday);
      const midWeekKey = addDays(sundayKey, 3);
      const midDate = parseDateNoon(midWeekKey);
      el.calMonthTitle.textContent = `${midDate.getFullYear()}년 ${midDate.getMonth() + 1}월`;

      for (let i = 0; i < 7; i += 1) {
        const key = addDays(sundayKey, i);
        const dayNum = Number(key.slice(8, 10));
        frag.appendChild(createCalendarDayButton(key, dayNum, i, todayKey));
      }
    }

    el.calendarGrid.replaceChildren(frag);
  }

  function createCalendarDayButton(dateKey, dayNum, weekday, todayKey) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-day-btn';
    btn.dataset.date = dateKey;
    btn.setAttribute('aria-label', dateKey);

    if (weekday === 0) btn.classList.add('is-sun');
    if (weekday === 6) btn.classList.add('is-sat');
    if (dateKey === todayKey) btn.classList.add('is-today');
    if (dateKey === state.selectedDate) btn.classList.add('is-selected');

    const numEl = document.createElement('span');
    numEl.className = 'cal-day-num';
    numEl.textContent = String(dayNum);
    btn.appendChild(numEl);

    const summary = getDaySummary(dateKey);
    const indRow = document.createElement('span');
    indRow.className = 'cal-indicators';

    if (summary.hasPending) {
      const dot = document.createElement('span');
      dot.className = 'cal-dot dot-pending';
      indRow.appendChild(dot);
    } else if (summary.allCompleted) {
      const check = document.createElement('span');
      check.className = 'cal-check-dot';
      check.innerHTML = MINI_CHECK_SVG;
      indRow.appendChild(check);
    }

    if (summary.hasMemo) {
      const memoDot = document.createElement('span');
      memoDot.className = 'cal-dot dot-memo';
      indRow.appendChild(memoDot);
    }

    btn.appendChild(indRow);
    return btn;
  }

  function renderAttachedStickers() {
    const active = getActiveStickersForDate(state.selectedDate);
    if (active.length === 0) {
      el.attachedStickersBar.hidden = true;
      el.attachedStickersBar.replaceChildren();
      return;
    }

    const frag = document.createDocumentFragment();
    for (const entry of active) {
      const sticker = STICKER_MAP.get(entry.stickerId);
      if (!sticker) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'attached-sticker-btn';
      btn.dataset.stickerId = entry.stickerId;
      btn.title = `${sticker.name} 제거`;
      btn.setAttribute('aria-label', `${sticker.name} 제거`);
      btn.innerHTML = sticker.svg;
      const svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('width', '28');
        svg.setAttribute('height', '28');
      }
      frag.appendChild(btn);
    }

    el.attachedStickersBar.hidden = false;
    el.attachedStickersBar.replaceChildren(frag);
  }

  function renderStickerDrawer() {
    el.btnStickerToggle.setAttribute('aria-expanded', String(state.stickerDrawerOpen));
    el.stickerDrawer.hidden = !state.stickerDrawerOpen;
    if (!state.stickerDrawerOpen) return;

    const tabsFrag = document.createDocumentFragment();
    for (const cat of STICKER_CATEGORIES) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'sticker-cat-tab';
      if (cat.id === state.stickerDrawerCat) tab.classList.add('is-active');
      tab.dataset.catId = cat.id;
      tab.textContent = cat.label;
      tabsFrag.appendChild(tab);
    }
    el.stickerCategoryTabs.replaceChildren(tabsFrag);

    const attachedIds = new Set(getActiveStickersForDate(state.selectedDate).map((s) => s.stickerId));
    const gridFrag = document.createDocumentFragment();
    for (const item of STICKERS.filter((s) => s.category === state.stickerDrawerCat)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-pick-btn';
      if (attachedIds.has(item.id)) btn.classList.add('is-attached');
      btn.dataset.stickerId = item.id;
      btn.title = item.name;
      btn.setAttribute('aria-label', item.name);
      btn.innerHTML = `${item.svg}<span class="sticker-pick-name">${item.name}</span>`;
      const svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('width', '26');
        svg.setAttribute('height', '26');
      }
      gridFrag.appendChild(btn);
    }
    el.stickerPaletteGrid.replaceChildren(gridFrag);
  }

  function renderComposer() {
    el.btnTypeToday.classList.toggle('is-active', state.composerType === 'today');
    el.btnTypeCarryover.classList.toggle('is-active', state.composerType === 'carryover');

    const selectedSticker = state.composerIcon ? STICKER_MAP.get(state.composerIcon) : null;
    if (selectedSticker) {
      el.btnTodoIconPicker.innerHTML = selectedSticker.svg;
      const svg = el.btnTodoIconPicker.querySelector('svg');
      if (svg) {
        svg.setAttribute('width', '24');
        svg.setAttribute('height', '24');
      }
    } else {
      el.btnTodoIconPicker.innerHTML = EMPTY_ICON_SVG;
    }

    if (!el.todoIconPopover.hidden) {
      renderTodoIconPopover();
    }
  }

  function renderTodoIconPopover() {
    const tabsFrag = document.createDocumentFragment();
    for (const cat of STICKER_CATEGORIES) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'sticker-cat-tab';
      if (cat.id === state.composerIconCat) tab.classList.add('is-active');
      tab.dataset.catId = cat.id;
      tab.textContent = cat.label;
      tabsFrag.appendChild(tab);
    }
    el.todoIconCatTabs.replaceChildren(tabsFrag);

    const gridFrag = document.createDocumentFragment();
    for (const item of STICKERS.filter((s) => s.category === state.composerIconCat)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-pick-btn';
      if (state.composerIcon === item.id) btn.classList.add('is-selected');
      btn.dataset.stickerId = item.id;
      btn.title = item.name;
      btn.setAttribute('aria-label', item.name);
      btn.innerHTML = `${item.svg}<span class="sticker-pick-name">${item.name}</span>`;
      const svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('width', '24');
        svg.setAttribute('height', '24');
      }
      gridFrag.appendChild(btn);
    }
    el.todoIconGrid.replaceChildren(gridFrag);
  }

  function createTodoCardElement(todo, dateKey) {
    const completed = isTodoCompletedOnDate(todo, dateKey);
    const elapsedDays = getElapsedDays(todo, dateKey);

    const li = document.createElement('li');
    li.className = 'todo-card';
    li.dataset.todoId = todo.id;
    if (todo.type === 'carryover') li.classList.add('is-carryover');
    if (todo.starred) li.classList.add('is-starred');
    if (completed) li.classList.add('is-completed');

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'todo-check-btn';
    checkBtn.dataset.action = 'toggle-complete';
    checkBtn.setAttribute('aria-label', completed ? '완료 해제' : '완료');
    const checkBox = document.createElement('span');
    checkBox.className = 'todo-check-box';
    if (completed) checkBox.innerHTML = CHECK_SVG;
    checkBtn.appendChild(checkBox);
    li.appendChild(checkBtn);

    if (todo.icon && STICKER_MAP.has(todo.icon)) {
      const iconWrap = document.createElement('span');
      iconWrap.className = 'todo-item-icon';
      iconWrap.innerHTML = STICKER_MAP.get(todo.icon).svg;
      const svg = iconWrap.querySelector('svg');
      if (svg) {
        svg.setAttribute('width', '24');
        svg.setAttribute('height', '24');
      }
      li.appendChild(iconWrap);
    }

    const content = document.createElement('div');
    content.className = 'todo-content';

    const titleEl = document.createElement('span');
    titleEl.className = 'todo-title';
    titleEl.textContent = todo.title;
    content.appendChild(titleEl);

    if (elapsedDays > 0) {
      const badge = document.createElement('span');
      badge.className = 'elapsed-badge';
      badge.textContent = `+${elapsedDays}일`;
      content.appendChild(badge);
    }
    li.appendChild(content);

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const starBtn = document.createElement('button');
    starBtn.type = 'button';
    starBtn.className = 'todo-star-btn';
    if (todo.starred) starBtn.classList.add('is-active');
    starBtn.dataset.action = 'toggle-star';
    starBtn.setAttribute('aria-label', todo.starred ? '중요 해제' : '중요');
    starBtn.textContent = todo.starred ? '★' : '☆';
    actions.appendChild(starBtn);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'todo-delete-btn';
    delBtn.dataset.action = 'delete';
    delBtn.setAttribute('aria-label', '삭제');
    delBtn.textContent = '×';
    actions.appendChild(delBtn);

    li.appendChild(actions);
    return li;
  }

  function renderTodoLists() {
    const visibleToday = sortTodosForDate(
      state.data.todos.filter((t) => t.type === 'today' && isTodoVisibleOnDate(t, state.selectedDate)),
      state.selectedDate
    );
    const visibleCarryover = sortTodosForDate(
      state.data.todos.filter((t) => t.type === 'carryover' && isTodoVisibleOnDate(t, state.selectedDate)),
      state.selectedDate
    );

    el.countToday.textContent = String(visibleToday.length);
    el.countCarryover.textContent = String(visibleCarryover.length);

    const todayFrag = document.createDocumentFragment();
    for (const item of visibleToday) {
      todayFrag.appendChild(createTodoCardElement(item, state.selectedDate));
    }
    el.listToday.replaceChildren(todayFrag);

    const carryFrag = document.createDocumentFragment();
    for (const item of visibleCarryover) {
      carryFrag.appendChild(createTodoCardElement(item, state.selectedDate));
    }
    el.listCarryover.replaceChildren(carryFrag);
  }

  function renderMemo() {
    el.memoDateLabel.textContent = formatMemoDateLabel(state.selectedDate);
    const memoVal = getMemoText(state.selectedDate);
    if (document.activeElement !== el.memoTextarea || el.memoTextarea.value !== memoVal) {
      el.memoTextarea.value = memoVal;
    }
  }

  function renderSyncIndicators() {
    const configured = hasSyncConfig();
    el.syncStatusDot.classList.remove('is-ok', 'is-syncing', 'is-error');
    el.syncStatusText.classList.remove('is-ok', 'is-error');

    if (!configured) {
      el.syncStatusText.textContent = '미연결';
      return;
    }

    const st = state.syncMeta.status;
    if (st === 'ok') {
      el.syncStatusDot.classList.add('is-ok');
      el.syncStatusText.classList.add('is-ok');
    } else if (st === 'syncing') {
      el.syncStatusDot.classList.add('is-syncing');
    } else if (st === 'error') {
      el.syncStatusDot.classList.add('is-error');
      el.syncStatusText.classList.add('is-error');
    }

    el.syncStatusText.textContent = state.syncMeta.statusText || '연결됨';
  }

  function renderAll() {
    applyThemeAndFont();
    renderDateHeader();
    renderCalendar();
    renderAttachedStickers();
    renderStickerDrawer();
    renderComposer();
    renderTodoLists();
    renderMemo();
    renderSyncIndicators();
  }

  /* ========================================================================
     9. Navigation & User Interactions
     ======================================================================== */
  function selectDate(dateKey, syncCalendarView = true) {
    state.selectedDate = dateKey;
    if (syncCalendarView) {
      const [y, m] = dateKey.split('-').map(Number);
      state.calYear = y;
      state.calMonth = m;
      state.calAnchorDate = dateKey;
    }
    renderAll();
  }

  function stepSelectedDay(delta) {
    selectDate(addDays(state.selectedDate, delta), true);
  }

  function jumpToToday() {
    selectDate(getTodayKey(), true);
  }

  function stepCalendarPeriod(delta) {
    const mode = getActiveCalMode();
    if (mode === 'month') {
      const next = addMonths(state.calYear, state.calMonth, delta);
      state.calYear = next.year;
      state.calMonth = next.month;
      state.calAnchorDate = `${next.year}-${pad2(next.month)}-01`;
    } else {
      state.calAnchorDate = addDays(state.calAnchorDate, delta * 7);
      const [y, m] = state.calAnchorDate.split('-').map(Number);
      state.calYear = y;
      state.calMonth = m;
    }
    renderCalendar();
  }

  function addTodo(title, type, icon) {
    const trimmed = title.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    state.data.todos.push({
      id: createId('todo'),
      title: trimmed,
      type: type === 'carryover' ? 'carryover' : 'today',
      icon: icon || '',
      date: state.selectedDate,
      completed: false,
      completedDate: null,
      starred: false,
      starredAt: null,
      createdAt: now,
      updatedAt: now,
      deleted: false,
      deletedAt: null,
    });
    saveDataLocal();
    renderCalendar();
    renderTodoLists();
    scheduleGitHubPush();
  }

  function toggleTodoComplete(todoId) {
    const item = state.data.todos.find((t) => t.id === todoId && !t.deleted);
    if (!item) return;
    const currentlyDone = isTodoCompletedOnDate(item, state.selectedDate);
    if (currentlyDone) {
      item.completed = false;
      item.completedDate = null;
    } else {
      item.completed = true;
      item.completedDate = state.selectedDate;
    }
    item.updatedAt = new Date().toISOString();
    saveDataLocal();
    renderCalendar();
    renderTodoLists();
    scheduleGitHubPush();
  }

  function toggleTodoStar(todoId) {
    const item = state.data.todos.find((t) => t.id === todoId && !t.deleted);
    if (!item) return;
    const now = new Date().toISOString();
    item.starred = !item.starred;
    item.starredAt = item.starred ? now : null;
    item.updatedAt = now;
    saveDataLocal();
    renderTodoLists();
    scheduleGitHubPush();
  }

  function deleteTodo(todoId) {
    const item = state.data.todos.find((t) => t.id === todoId && !t.deleted);
    if (!item) return;
    const now = new Date().toISOString();
    item.deleted = true;
    item.deletedAt = now;
    item.updatedAt = now;
    saveDataLocal();
    renderCalendar();
    renderTodoLists();
    scheduleGitHubPush();
  }

  function toggleStickerForSelectedDate(stickerId) {
    if (!STICKER_MAP.has(stickerId)) return;
    const id = `stk_${state.selectedDate}_${stickerId}`;
    const now = new Date().toISOString();
    let entry = state.data.stickers.find((s) => s.id === id);
    if (!entry) {
      entry = {
        id,
        date: state.selectedDate,
        stickerId,
        createdAt: now,
        updatedAt: now,
        deleted: false,
        deletedAt: null,
      };
      state.data.stickers.push(entry);
    } else if (entry.deleted) {
      entry.deleted = false;
      entry.deletedAt = null;
      entry.updatedAt = now;
    } else {
      entry.deleted = true;
      entry.deletedAt = now;
      entry.updatedAt = now;
    }

    saveDataLocal();
    renderAttachedStickers();
    renderStickerDrawer();
    scheduleGitHubPush();
  }

  function updateMemoForSelectedDate(rawText) {
    const id = `memo_${state.selectedDate}`;
    const now = new Date().toISOString();
    const hasContent = rawText.trim().length > 0;
    let entry = state.data.memos.find((m) => m.id === id);

    if (!entry) {
      if (!hasContent) return;
      state.data.memos.push({
        id,
        date: state.selectedDate,
        text: rawText,
        updatedAt: now,
        deleted: false,
        deletedAt: null,
      });
    } else {
      entry.text = rawText;
      entry.updatedAt = now;
      if (!hasContent) {
        entry.deleted = true;
        entry.deletedAt = now;
      } else {
        entry.deleted = false;
        entry.deletedAt = null;
      }
    }

    saveDataLocal();
    renderCalendar();
    scheduleGitHubPush();
  }

  /* ========================================================================
     10. GitHub Private Repo Sync, UTF-8 Base64, Conflict Merge & Backup
     ======================================================================== */
  function base64EncodeUtf8(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function base64DecodeUtf8(base64) {
    const clean = (base64 || '').replace(/\s+/g, '');
    if (!clean) return '';
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function getNormalizedSyncConfig() {
    return {
      owner: (state.syncConfig.owner || '').trim(),
      repo: (state.syncConfig.repo || '').trim(),
      branch: (state.syncConfig.branch || '').trim() || 'main',
      path: (state.syncConfig.path || '').trim().replace(/^\/+/, '') || 'data.json',
      token: (state.syncConfig.token || '').trim(),
    };
  }

  function hasSyncConfig() {
    const cfg = getNormalizedSyncConfig();
    return Boolean(cfg.owner && cfg.repo && cfg.token);
  }

  function encodeRepoPath(filePath) {
    return filePath
      .split('/')
      .filter(Boolean)
      .map(encodeURIComponent)
      .join('/');
  }

  function buildContentsUrl(cfg, withRef) {
    const base = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(
      cfg.repo
    )}/contents/${encodeRepoPath(cfg.path)}`;
    return withRef ? `${base}?ref=${encodeURIComponent(cfg.branch)}` : base;
  }

  function buildGitHubHeaders(token, includeContentType = false) {
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (includeContentType) {
      headers['Content-Type'] = 'application/json';
    }
    return headers;
  }

  function mergeEntityLists(localList, remoteList) {
    const map = new Map();
    const combined = [...(remoteList || []), ...(localList || [])];
    for (const item of combined) {
      if (!item || !item.id) continue;
      const existing = map.get(item.id);
      if (!existing) {
        map.set(item.id, { ...item });
      } else {
        const existingTs = Date.parse(existing.updatedAt || existing.deletedAt || 0) || 0;
        const itemTs = Date.parse(item.updatedAt || item.deletedAt || 0) || 0;
        if (itemTs > existingTs) {
          map.set(item.id, { ...item });
        } else if (itemTs === existingTs && item.deleted && !existing.deleted) {
          map.set(item.id, { ...item });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => a.id.localeCompare(b.id));
  }

  function mergeDatasets(localData, remoteData) {
    const local = normalizeData(localData);
    const remote = normalizeData(remoteData);
    return {
      version: 1,
      todos: mergeEntityLists(local.todos, remote.todos),
      memos: mergeEntityLists(local.memos, remote.memos),
      stickers: mergeEntityLists(local.stickers, remote.stickers),
    };
  }

  function canonicalSerialize(data) {
    const norm = normalizeData(data);
    return JSON.stringify({
      version: 1,
      todos: norm.todos.slice().sort((a, b) => a.id.localeCompare(b.id)),
      memos: norm.memos.slice().sort((a, b) => a.id.localeCompare(b.id)),
      stickers: norm.stickers.slice().sort((a, b) => a.id.localeCompare(b.id)),
    });
  }

  async function githubGetRemote(cfg) {
    const res = await fetch(buildContentsUrl(cfg, true), {
      method: 'GET',
      cache: 'no-store',
      headers: buildGitHubHeaders(cfg.token, false),
    });

    if (res.status === 404) {
      return { exists: false, sha: null, data: createEmptyData() };
    }

    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson && errJson.message) msg = `${res.status}: ${errJson.message}`;
      } catch {
        // Ignore parse failure
      }
      const err = new Error(msg);
      err.status = res.status;
      throw err;
    }

    const json = await res.json();
    let parsed = createEmptyData();
    if (json && json.content) {
      const decoded = base64DecodeUtf8(json.content);
      if (decoded.trim()) {
        parsed = normalizeData(JSON.parse(decoded));
      }
    }
    return {
      exists: true,
      sha: json.sha || null,
      data: parsed,
    };
  }

  async function githubPutRemote(cfg, dataObj, sha) {
    const contentText = JSON.stringify(normalizeData(dataObj), null, 2);
    const body = {
      message: `sync: ${new Date().toISOString()}`,
      content: base64EncodeUtf8(contentText),
      branch: cfg.branch,
    };
    if (sha) body.sha = sha;

    const res = await fetch(buildContentsUrl(cfg, false), {
      method: 'PUT',
      headers: buildGitHubHeaders(cfg.token, true),
      body: JSON.stringify(body),
    });

    let json = null;
    try {
      json = await res.json();
    } catch {
      json = null;
    }

    return { ok: res.ok, status: res.status, json };
  }

  function formatTimeShort(dateObj) {
    return `${pad2(dateObj.getHours())}:${pad2(dateObj.getMinutes())}:${pad2(dateObj.getSeconds())}`;
  }

  function setSyncStatus(status, text, shaOverride) {
    state.syncMeta.status = status;
    state.syncMeta.statusText = text;
    if (status === 'ok') {
      state.syncMeta.lastSyncedAt = new Date().toISOString();
    }
    if (shaOverride !== undefined) {
      state.syncMeta.sha = shaOverride;
    }
    saveSyncMetaLocal();
    renderSyncIndicators();
  }

  let syncDebounceTimer = null;
  let syncQueuePromise = Promise.resolve();

  function enqueueSyncTask(fn) {
    syncQueuePromise = syncQueuePromise.then(fn, fn);
    return syncQueuePromise;
  }

  async function pushWithConflictRetry(cfg, forceCreate = false) {
    let sha = state.syncMeta.sha;
    let remote = null;

    if (!sha) {
      remote = await githubGetRemote(cfg);
      sha = remote.sha;
      if (remote.exists) {
        state.data = mergeDatasets(state.data, remote.data);
        saveDataLocal();
        renderAll();
      }
    }

    const hasLocalEntries =
      state.data.todos.length > 0 || state.data.memos.length > 0 || state.data.stickers.length > 0;
    if (!sha && !hasLocalEntries && !forceCreate) {
      setSyncStatus('ok', `대기 중 · ${formatTimeShort(new Date())}`, null);
      return;
    }

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const putRes = await githubPutRemote(cfg, state.data, sha);
      if (putRes.ok) {
        const nextSha = putRes.json && putRes.json.content ? putRes.json.content.sha : sha;
        setSyncStatus('ok', `동기화 완료 · ${formatTimeShort(new Date())}`, nextSha);
        return;
      }

      if (putRes.status === 409 || putRes.status === 422) {
        const latest = await githubGetRemote(cfg);
        sha = latest.sha;
        state.data = mergeDatasets(state.data, latest.data);
        saveDataLocal();
        renderAll();
        continue;
      }

      const msg = (putRes.json && putRes.json.message) || `HTTP ${putRes.status}`;
      throw new Error(msg);
    }

    throw new Error('충돌 재시도 초과');
  }

  async function pullAndMergeFromGitHub({ forcePush = false } = {}) {
    if (!hasSyncConfig()) return;
    const cfg = getNormalizedSyncConfig();
    return enqueueSyncTask(async () => {
      if (!hasSyncConfig()) return;
      setSyncStatus('syncing', '동기화 중...');
      try {
        const remote = await githubGetRemote(cfg);
        const merged = mergeDatasets(state.data, remote.data);
        const localChanged = canonicalSerialize(merged) !== canonicalSerialize(state.data);
        const remoteDiffers =
          !remote.exists || canonicalSerialize(merged) !== canonicalSerialize(remote.data);

        state.data = merged;
        state.syncMeta.sha = remote.sha;
        if (localChanged) {
          saveDataLocal();
          renderAll();
        } else {
          saveSyncMetaLocal();
        }

        const hasEntries =
          merged.todos.length > 0 || merged.memos.length > 0 || merged.stickers.length > 0;

        if ((remoteDiffers && (remote.exists || hasEntries)) || forcePush) {
          await pushWithConflictRetry(cfg, forcePush);
        } else {
          setSyncStatus('ok', `동기화 완료 · ${formatTimeShort(new Date())}`, remote.sha);
        }
      } catch (err) {
        setSyncStatus('error', `동기화 실패 (${err.message || '오류'})`);
      }
    });
  }

  function scheduleGitHubPush() {
    if (!hasSyncConfig()) return;
    if (syncDebounceTimer) clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(() => {
      syncDebounceTimer = null;
      const cfg = getNormalizedSyncConfig();
      enqueueSyncTask(async () => {
        if (!hasSyncConfig()) return;
        setSyncStatus('syncing', '저장 중...');
        try {
          await pushWithConflictRetry(cfg, false);
        } catch (err) {
          setSyncStatus('error', `저장 실패 (${err.message || '오류'})`);
        }
      });
    }, 1000);
  }

  async function testGitHubConnection() {
    const cfg = readSyncInputs();
    if (!cfg.owner || !cfg.repo || !cfg.token) {
      setSyncStatus('error', '아이디, 저장소명, 토큰 필요');
      return;
    }

    setSyncStatus('syncing', '연결 확인 중...');
    try {
      const repoRes = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`,
        {
          method: 'GET',
          cache: 'no-store',
          headers: buildGitHubHeaders(cfg.token, false),
        }
      );

      if (!repoRes.ok) {
        setSyncStatus('error', `연결 실패 (HTTP ${repoRes.status})`);
        return;
      }

      const fileRes = await fetch(buildContentsUrl(cfg, true), {
        method: 'GET',
        cache: 'no-store',
        headers: buildGitHubHeaders(cfg.token, false),
      });

      if (fileRes.status === 200) {
        setSyncStatus('ok', '연결 성공 · 파일 확인됨');
      } else if (fileRes.status === 404) {
        setSyncStatus('ok', '연결 성공 · 첫 저장 시 생성');
      } else {
        setSyncStatus('error', `파일 확인 실패 (HTTP ${fileRes.status})`);
      }
    } catch {
      setSyncStatus('error', '네트워크 오류');
    }
  }

  function exportJsonBackup() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      ...normalizeData(state.data),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rainy-todo-backup-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importJsonBackupFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const imported = normalizeData(parsed);
        state.data = mergeDatasets(state.data, imported);
        saveDataLocal();
        renderAll();
        setSyncStatus(hasSyncConfig() ? 'ok' : 'idle', '백업 병합 완료');
        scheduleGitHubPush();
      } catch {
        setSyncStatus('error', 'JSON 형식 오류');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  /* ========================================================================
     11. Modals & Event Wiring
     ======================================================================== */
  function readSyncInputs() {
    return {
      owner: el.syncOwner.value.trim(),
      repo: el.syncRepo.value.trim(),
      branch: el.syncBranch.value.trim() || 'main',
      path: el.syncPath.value.trim().replace(/^\/+/, '') || 'data.json',
      token: el.syncToken.value.trim(),
    };
  }

  function openSyncModal() {
    el.syncOwner.value = state.syncConfig.owner || '';
    el.syncRepo.value = state.syncConfig.repo || '';
    el.syncBranch.value = state.syncConfig.branch || 'main';
    el.syncPath.value = state.syncConfig.path || 'data.json';
    el.syncToken.value = state.syncConfig.token || '';
    renderSyncIndicators();
    el.syncModalBackdrop.hidden = false;
  }

  function closeSyncModal() {
    el.syncModalBackdrop.hidden = true;
  }

  function openStyleModal() {
    el.styleModalBackdrop.hidden = false;
  }

  function closeStyleModal() {
    el.styleModalBackdrop.hidden = true;
  }

  function bindEvents() {
    // Theme & Font
    el.fontSelectDesktop.addEventListener('change', (e) => setFont(e.target.value));
    el.themePills.forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.dataset.themeChoice));
    });
    el.fontChoicePills.forEach((btn) => {
      btn.addEventListener('click', () => setFont(btn.dataset.fontChoice));
    });

    el.btnStyleModal.addEventListener('click', openStyleModal);
    el.btnCloseStyleModal.addEventListener('click', closeStyleModal);
    el.styleModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.styleModalBackdrop) closeStyleModal();
    });

    // Sync Modal & Backup
    el.btnSyncModal.addEventListener('click', openSyncModal);
    el.btnCloseSyncModal.addEventListener('click', closeSyncModal);
    el.syncModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.syncModalBackdrop) closeSyncModal();
    });

    el.syncForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.syncConfig = readSyncInputs();
      state.syncMeta.sha = null;
      saveSyncConfigLocal();
      if (hasSyncConfig()) {
        pullAndMergeFromGitHub({ forcePush: false });
      } else {
        setSyncStatus('idle', '미연결', null);
      }
      closeSyncModal();
    });

    el.btnTestSync.addEventListener('click', () => {
      state.syncConfig = readSyncInputs();
      saveSyncConfigLocal();
      testGitHubConnection();
    });

    el.btnNowSync.addEventListener('click', () => {
      state.syncConfig = readSyncInputs();
      state.syncMeta.sha = null;
      saveSyncConfigLocal();
      if (hasSyncConfig()) {
        pullAndMergeFromGitHub({ forcePush: true });
      } else {
        setSyncStatus('error', '아이디, 저장소명, 토큰 필요');
      }
    });

    el.btnExportJson.addEventListener('click', exportJsonBackup);
    el.btnImportJson.addEventListener('click', () => {
      el.importFileInput.value = '';
      el.importFileInput.click();
    });
    el.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      importJsonBackupFile(file);
    });

    // Date Navigation & Calendar
    el.btnDayPrev.addEventListener('click', () => stepSelectedDay(-1));
    el.btnDayToday.addEventListener('click', jumpToToday);
    el.btnDayNext.addEventListener('click', () => stepSelectedDay(1));

    el.btnCalPrev.addEventListener('click', () => stepCalendarPeriod(-1));
    el.btnCalNext.addEventListener('click', () => stepCalendarPeriod(1));
    el.btnCalPrevMobile.addEventListener('click', () => stepCalendarPeriod(-1));
    el.btnCalNextMobile.addEventListener('click', () => stepCalendarPeriod(1));
    el.btnCalToday.addEventListener('click', jumpToToday);

    el.btnModeMonth.addEventListener('click', () => {
      state.prefs.calMode = 'month';
      const [y, m] = state.selectedDate.split('-').map(Number);
      state.calYear = y;
      state.calMonth = m;
      savePrefsLocal();
      renderCalendar();
    });

    el.btnModeWeek.addEventListener('click', () => {
      state.prefs.calMode = 'week';
      state.calAnchorDate = state.selectedDate;
      savePrefsLocal();
      renderCalendar();
    });

    el.calendarGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.cal-day-btn');
      if (!btn || !btn.dataset.date) return;
      selectDate(btn.dataset.date, true);
    });

    // Attached Stickers & Sticker Drawer
    el.attachedStickersBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.attached-sticker-btn');
      if (!btn || !btn.dataset.stickerId) return;
      toggleStickerForSelectedDate(btn.dataset.stickerId);
    });

    el.btnStickerToggle.addEventListener('click', () => {
      state.stickerDrawerOpen = !state.stickerDrawerOpen;
      renderStickerDrawer();
    });

    el.stickerCategoryTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.sticker-cat-tab');
      if (!tab || !tab.dataset.catId) return;
      state.stickerDrawerCat = tab.dataset.catId;
      renderStickerDrawer();
    });

    el.stickerPaletteGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.sticker-pick-btn');
      if (!btn || !btn.dataset.stickerId) return;
      toggleStickerForSelectedDate(btn.dataset.stickerId);
    });

    // To-Do Composer & Icon Popover
    el.btnTypeToday.addEventListener('click', () => {
      state.composerType = 'today';
      renderComposer();
    });

    el.btnTypeCarryover.addEventListener('click', () => {
      state.composerType = 'carryover';
      renderComposer();
    });

    el.btnTodoIconPicker.addEventListener('click', (e) => {
      e.stopPropagation();
      el.todoIconPopover.hidden = !el.todoIconPopover.hidden;
      el.btnTodoIconPicker.setAttribute('aria-expanded', String(!el.todoIconPopover.hidden));
      if (!el.todoIconPopover.hidden) {
        renderTodoIconPopover();
      }
    });

    el.todoIconPopover.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    el.todoIconCatTabs.addEventListener('click', (e) => {
      e.stopPropagation();
      const tab = e.target.closest('.sticker-cat-tab');
      if (!tab || !tab.dataset.catId) return;
      state.composerIconCat = tab.dataset.catId;
      renderTodoIconPopover();
    });

    el.btnTodoIconNone.addEventListener('click', () => {
      state.composerIcon = '';
      el.todoIconPopover.hidden = true;
      el.btnTodoIconPicker.setAttribute('aria-expanded', 'false');
      renderComposer();
    });

    el.todoIconGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.sticker-pick-btn');
      if (!btn || !btn.dataset.stickerId) return;
      state.composerIcon = btn.dataset.stickerId;
      el.todoIconPopover.hidden = true;
      el.btnTodoIconPicker.setAttribute('aria-expanded', 'false');
      renderComposer();
    });

    document.addEventListener('click', (e) => {
      if (!el.todoIconPopover.hidden && !e.target.closest('.icon-picker-wrap')) {
        el.todoIconPopover.hidden = true;
        el.btnTodoIconPicker.setAttribute('aria-expanded', 'false');
      }
    });

    el.todoComposerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = el.todoInput.value;
      if (!value.trim()) return;
      addTodo(value, state.composerType, state.composerIcon);
      el.todoInput.value = '';
      el.todoInput.focus();
    });

    // To-Do Lists Delegated Clicks
    const handleTodoListClick = (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const card = btn.closest('.todo-card');
      if (!card || !card.dataset.todoId) return;
      const id = card.dataset.todoId;
      const action = btn.dataset.action;
      if (action === 'toggle-complete') toggleTodoComplete(id);
      else if (action === 'toggle-star') toggleTodoStar(id);
      else if (action === 'delete') deleteTodo(id);
    };

    el.listToday.addEventListener('click', handleTodoListClick);
    el.listCarryover.addEventListener('click', handleTodoListClick);

    // Memo Auto-save
    el.memoTextarea.addEventListener('input', (e) => {
      updateMemoForSelectedDate(e.target.value);
    });

    // Tab visibility sync & resize responsive calendar fallback
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && hasSyncConfig()) {
        pullAndMergeFromGitHub({ forcePush: false });
      }
    });

    window.addEventListener('resize', () => {
      if (state.prefs.calMode === null) {
        renderCalendar();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.todoIconPopover.hidden) {
          el.todoIconPopover.hidden = true;
          el.btnTodoIconPicker.setAttribute('aria-expanded', 'false');
        }
        closeStyleModal();
        closeSyncModal();
      }
    });
  }

  /* ========================================================================
     12. Init
     ======================================================================== */
  bindEvents();
  renderAll();
  if (hasSyncConfig()) {
    pullAndMergeFromGitHub({ forcePush: false });
  }
})();

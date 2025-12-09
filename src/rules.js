export const RULES = [
  {
    id: "otocne-falcove",
    name: "Otočné falcové",
    unit: "cm",
    width: [
      { id: "so", label: "Stavební otvor", offset: -10 },
      { id: "falc-dvere", label: "Rozměr ve falci dveře", offset: -2 },
      { id: "falc-kov", label: "Rozměr ve falci kovová zárubeň", offset: -3 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -5 },
    ],
    height: [
      { id: "so", label: "Stavební otvor", offset: -5 },
      { id: "falc-dvere", label: "Rozměr ve falci dveře", offset: 0 },
      { id: "falc-kov", label: "Rozměr ve falci kovová zárubeň", offset: -1.5 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -1.5 },
    ],
  },

  {
    id: "otocne-bezfalcove",
    name: "Otočné bezfalcové",
    unit: "cm",
    width: [
      { id: "so", label: "Stavební otvor", offset: -10 },
      { id: "falc-obl", label: "Rozměr ve falci obložková zárubeň", offset: -3 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -2.3 },
    ],
    height: [
      { id: "so", label: "Stavební otvor", offset: -5 },
      { id: "falc-obl", label: "Rozměr ve falci obložková zárubeň", offset: -1.2 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -0.2 },
    ],
  },

  {
    id: "otocne-falcove-ooz-oozs",
    name: "Otočné falcové do OOZ/OOZS",
    unit: "cm",
    width: [
      { id: "rd", label: "Rozměr ve falci kov. zárubně (RD)", offset: -3 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -5 },
    ],
    height: [
      { id: "rd", label: "Rozměr ve falci kov. zárubně (RD)", offset: -1.5 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -1.5 },
    ],
  },

  {
    id: "posuvne-zed-se-slepou-oblozkou",
    name: "Posuvné – zeď vč. slepé obložky",
    unit: "cm",
    width: [
      { id: "so", label: "Stavební otvor", offset: -10 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -9 },
    ],
    height: [
      { id: "so", label: "Stavební otvor", offset: -5 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -1.5 },
    ],
  },

  {
    id: "posuvne-zed-bez-slepe-oblozky",
    name: "Posuvné – zeď bez slepé obložky",
    unit: "cm",
    width: [
      { id: "so", label: "Stavební otvor", offset: 0 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -9 },
    ],
    height: [
      { id: "so", label: "Stavební otvor", offset: 0 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -1.5 },
    ],
  },

  {
    id: "posuvne-do-pouzdra-1kridle",
    name: "Posuvné – do pouzdra (1křídlé)",
    unit: "cm",
    width: [
      { id: "so", label: "Stavební otvor po zabudování pouzdra", offset: -6 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -5 },
    ],
    height: [
      { id: "so", label: "Stavební otvor po zabudování pouzdra", offset: -5 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -1.5 },
    ],
  },

  {
    id: "posuvne-do-pouzdra-2kridle",
    name: "Posuvné – do pouzdra (2křídlé)",
    unit: "cm",
    width: [
      { id: "so", label: "Stavební otvor po zabudování pouzdra", offset: -6 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -5 },
    ],
    height: [
      { id: "so", label: "Stavební otvor po zabudování pouzdra", offset: -5 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -1.5 },
    ],
  },

  {
    id: "posuvne-patriot",
    name: "Posuvné – PATRIOT",
    unit: "cm",
    width: [
      { id: "pruchod", label: "Stavební otvor = průchod", offset: 0 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -9 },
    ],
    height: [
      { id: "pruchod", label: "Stavební otvor = průchod", offset: 0 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -13.2 },
    ],
  },

  {
    id: "posuvne-hidden",
    name: "Posuvné – HIDDEN",
    unit: "cm",
    width: [
      { id: "pruchod", label: "Stavební otvor = průchod", offset: 0 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -27 },
    ],
    height: [
      { id: "pruchod", label: "Stavební otvor = průchod", offset: 0 },
      { id: "kridlo", label: "Celkový rozměr křídla", offset: -10 },
    ],
  },

  {
    id: "norma-din",
    name: "Norma DIN",
    unit: "mm",
    width: [{ id: "kridlo", label: "Celkový rozměr křídla", offset: -45 }],
    height: [{ id: "kridlo", label: "Celkový rozměr křídla", offset: -15 }],
  },
];

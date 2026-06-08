export interface ApiLandingPage {
  id: string;
  headText: string;
  headParagraph: string;
  pageTitle: string;
  isActive: boolean;
  order: number;
}

export interface ApiPageBrand {
  id: string;
  name: string;
  logo: string;
  bonusText: string;
  link: string;
  isMobile: boolean;
  order: number;
  rating?: number;
  isBonusTextOverridden?: boolean;
  overrideBonusText?: string;
  overrideLink?: string;
}

export const mockLandingPages: ApiLandingPage[] = [
  {
    id: "lp-1",
    headText: "Melhores sites de casino online em Portugal — junho de 2026",
    headParagraph: "Descubra destinos de jogo online de elite com ofertas de bónus excecionais.",
    pageTitle: "Melhores sites de casino online em Portugal — junho de 2026",
    isActive: true,
    order: 1,
  },
];

export const mockPartners: ApiPageBrand[] = [
  {
    id: "brand-1",
    name: "Bwin Casino",
    logo: "/bwin_logo.svg",
    bonusText: "Bónus de Boas-Vindas Exclusivo",
    link: "https://www.bwin.pt/pt/engage/lan/casino/generic?wm=5522822",
    isMobile: false,
    order: 1,
    rating: 9.9,
  },
];

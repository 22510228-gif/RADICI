export type Language = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type PlaceCategory = 'city' | 'village';

export interface CityOrVillage {
  id: string;
  category: PlaceCategory;
  name: LocalizedText;
  district: LocalizedText;
  lat: number;
  lng: number;
  geography: LocalizedText;
  history: LocalizedText;
  landmarks: LocalizedText[];
  image?: string;
  depopulationDate?: LocalizedText;
  population1948?: number;
  elevationOrCoast?: LocalizedText;
}

export interface TimelineEra {
  id: string;
  period: LocalizedText;
  yearLabel: string;
  title: LocalizedText;
  summary: LocalizedText;
  keyEvents: LocalizedText[];
  significance: LocalizedText;
}

export type TruthTab = 'massacres' | 'heroism';

export interface TruthRecord {
  id: string;
  tab: TruthTab;
  title: LocalizedText;
  date: LocalizedText;
  location: LocalizedText;
  martyrsCount?: LocalizedText;
  summary: LocalizedText;
  documentationNote: LocalizedText;
  sensitiveVisual: boolean;
  visualCaption: LocalizedText;
  visualPattern: 'archival_smoke' | 'olive_seal' | 'medical_lantern' | 'coastal_memory' | 'stone_key';
}

export interface TatreezMotif {
  id: string;
  name: LocalizedText;
  region: LocalizedText;
  meaning: LocalizedText;
  colors: string[];
  patternType: 'cypress' | 'moon' | 'canaanite_star' | 'necklace';
}

export interface DishItem {
  id: string;
  name: LocalizedText;
  origin: LocalizedText;
  story: LocalizedText;
  ingredients: LocalizedText[];
  preparation: LocalizedText;
  image?: string;
}

export interface ArtFigure {
  id: string;
  category: 'music' | 'literature' | 'dance';
  name: LocalizedText;
  role: LocalizedText;
  years?: string;
  excerpt: LocalizedText;
  legacy: LocalizedText;
}

export interface NatureRegion {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  elevation: LocalizedText;
  highlights: LocalizedText[];
  description: LocalizedText;
  image?: string;
  paletteGradient: string;
}

export type StoryCategory = 'village' | 'steadfastness' | 'nakba' | 'message';

export interface StoryComment {
  id: string;
  authorName: string;
  authorOrigin: string;
  text: string;
  createdAt: string;
}

export interface CommunityStory {
  id: string;
  title: string;
  category: StoryCategory;
  authorName: string;
  authorOrigin: string;
  content: string;
  imageDataUrl?: string;
  witnessCount: number;
  witnessedByMe?: boolean;
  createdAt: string;
  comments: StoryComment[];
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  origin: string;
}

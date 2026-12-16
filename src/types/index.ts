export type PageRoute =
  | 'home'
  | 'collections'
  | 'product'
  | 'about'
  | 'quote'
  | 'contact'
  | 'privacy'
  | 'terms';

export type CollectionCategory =
  | 'Wool'
  | 'Hand-Knotted'
  | 'Hand-Tufted'
  | 'Modern'
  | 'Traditional'
  | 'Contemporary'
  | 'Cotton'
  | 'Jute'
  | 'Natural Fibre'
  | 'Flatweave'
  | 'Geometric'
  | 'Custom'
  | 'Luxury Hotel';

export interface CollectionMeta {
  name: CollectionCategory;
  subtitle: string;
  image: string;
}

export interface ColourSwatch {
  name: string;
  hex: string;
}

export interface RugProduct {
  id: string;
  slug: string;
  name: string;
  category: CollectionCategory;
  categories?: CollectionCategory[];
  designCode?: string;
  shapeFormat?: string;
  edgeFinish?: string;
  shortDescription: string;
  fullDescription: string;
  galleryImages: string[];
  material: string;
  technique: string;
  weaveStyle: 'hand-knotted' | 'hand-tufted' | 'flatweave' | 'braided-natural' | 'hospitality-custom';
  availableSizes: string;
  sizePresets: string[];
  colourOptions: ColourSwatch[];
  customisationOptions: string;
  technicalDetailsNote: string;
  featured?: boolean;
}

export interface QuotePrefill {
  productName?: string;
  materialPreference?: string;
  requiredDimensions?: string;
  customDesignRequirements?: string;
}

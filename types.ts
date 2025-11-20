export interface CatalogItem {
  title: string;
  description: string;
  features?: string[];
  imageUrl: string;
}

export interface CatalogCategory {
  id: string;
  title: string;
  description: string;
  items: CatalogItem[];
}

export interface Service {
  title: string;
  description: string;
  iconName: string;
}
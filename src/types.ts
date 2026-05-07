export type ProductColor = 'Black' | 'Graphite' | 'Olive';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  badges: string[];
  details: string[];
  specs: string[];
  image: string;
  imageSrc?: string;
  imagePosition?: string;
  silhouette: string;
};

export type CartItem = {
  product: Product;
  size: string;
  color: ProductColor;
  quantity: number;
};

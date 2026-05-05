export interface ProductDetails {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  price: number;
  qty: number;
  category: string;
  shop: {
    id: string;
    name: string;
    about: string;
    image_url?: string;
    mall: {
      id: string;
      name: string;
      location: string;
    } | null;
  } | null;
}

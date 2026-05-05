export interface Product {
  readonly id: string;
  name: string;
  imageUrl: string;
  imagePublicId: string;
  description: string;
  price: number;
  qty: number;
  category:
    | "electronics"
    | "fashion"
    | "home_living"
    | "beauty"
    | "grocery"
    | "toys"
    | "other";
  shopId: string;
  createdAt: Date;
}

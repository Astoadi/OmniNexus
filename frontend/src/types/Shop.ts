export interface Shop {
  shopId: string;
  shopName: string;
  shopAbout: string;
  shopImage?: string;
  shopStatus: "pending" | "approved" | "rejected";
  createdAt: Date;
  mallName?: string;
  mallLocation?: string;
  mallId: string;
}

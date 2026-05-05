export interface InventoryStat {
  shopId: string;
  shopName: string;
  category: string;
  totalStock: number;
  productCount: number;
}

export interface PurchaseIntent {
  shopName: string;
  productName: string;
  stockQty: number;
  inCartQty: number;
}
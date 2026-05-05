export interface MallRevenueStat {
  mallName: string;
  shopName: string;
  potentialRevenue: number;
}

export interface MallShopMix {
  mallName: string;
  category: string;
  count: number;
}

export interface MallAnalyticsResponse {
  revenueStats: MallRevenueStat[];
  shopMix: MallShopMix[];
}

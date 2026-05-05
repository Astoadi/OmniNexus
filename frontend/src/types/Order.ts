export interface OrderItem {
  id: string;
  quantity: number;
  price: string;
  product: {
    name: string;
    image: string;
  };
}

export interface Order {
  id: string;
  totalAmount: string;
  status: "pending" | "confirmed" | "cancelled";
  type: "normal" | "prebook";
  createdAt: string;
  orderItems: OrderItem[];
}

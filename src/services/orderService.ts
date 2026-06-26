import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

export type PaymentMethod = "gcash" | "maya" | "cod";

export type PaymentStatus = "pending" | "paid" | "cod" | "failed";

/* 🌱 Order Status */
export type OrderStatus =
  | "placed"
  | "confirmed"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "refunded";

/* 🌱 Order Interface */
export interface Order {
  id?: string;

  customer: {
    name: string;
    phone: string;
    address: string;
    city?: string;
    notes?: string;
  };

  items: any[];

  subtotal: number;
  shipping: number;
  total: number;

  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentProof?: string;

  status: OrderStatus;

  createdAt: any;
}

/* 🌱 Create Order */
export const createOrder = async (data: Omit<Order, "id" | "createdAt">) => {
  const ref = await addDoc(collection(db, "orders"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return ref.id;
};
/* 🌱 Friendly Status Labels (UI mapping) */
export const statusLabel: Record<OrderStatus, string> = {
  placed: "Order Placed 🌱",
  confirmed: "Confirmed ✅",
  packed: "Packed 📦",
  shipped: "Shipped 🚚",
  out_for_delivery: "Out for Delivery 🛵",
  delivered: "Delivered 🪴",
  cancelled: "Cancelled ❌",
  refunded: "Refunded 💸",
};
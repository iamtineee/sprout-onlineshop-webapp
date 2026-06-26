import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

/* 🌱 Analytics Type */
export interface DashboardAnalytics {
  totalProducts: number;
  totalOrders: number;
  revenue: number;
  pendingPayments: number;
  codOrders: number;
  gcashOrders: number;
  monthlyRevenue: Record<string, number>;

  // 🌱 NEW
  totalWaitlist: number;
  monthlyWaitlist: Record<string, number>;
}

/* 🌱 Fetch dashboard analytics */
export const getDashboardAnalytics = async (): Promise<DashboardAnalytics> => {
  const pSnap = await getDocs(collection(db, "products"));
  const oSnap = await getDocs(collection(db, "orders"));
  const wSnap = await getDocs(collection(db, "waitlist")); // ⭐ NEW

  const products = pSnap.docs.map(d => ({ id: d.id, ...d.data() as any }));
  const orders = oSnap.docs.map(d => ({ id: d.id, ...d.data() as any }));
  const waitlist = wSnap.docs.map(d => ({ id: d.id, ...d.data() as any }));

  /* ⭐ Metrics */
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const totalWaitlist = waitlist.length; // ⭐ NEW

  const revenue = orders
    .filter(o => o.status === "delivered")
    .reduce((sum: number, o) => sum + (o.total || 0), 0);

  const pendingPayments = orders.filter(o => o.paymentStatus === "pending").length;
  const codOrders = orders.filter(o => o.paymentMethod === "cod").length;
  const gcashOrders = orders.filter(o => o.paymentMethod === "gcash").length;

  /* ⭐ Monthly revenue */
  const monthlyRevenue: Record<string, number> = {};

  orders.forEach(o => {
    if (!o.createdAt?.seconds) return;

    const date = new Date(o.createdAt.seconds * 1000);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;

    if (!monthlyRevenue[key]) monthlyRevenue[key] = 0;
    if (o.status === "delivered") monthlyRevenue[key] += o.total || 0;
  });

  /* ⭐ Monthly waitlist growth */
  const monthlyWaitlist: Record<string, number> = {};

  waitlist.forEach(w => {
    if (!w.createdAt?.seconds) return;

    const date = new Date(w.createdAt.seconds * 1000);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;

    if (!monthlyWaitlist[key]) monthlyWaitlist[key] = 0;
    monthlyWaitlist[key] += 1;
  });

  return {
    totalProducts,
    totalOrders,
    revenue,
    pendingPayments,
    codOrders,
    gcashOrders,
    monthlyRevenue,

    // 🌱 NEW
    totalWaitlist,
    monthlyWaitlist,
  };
};
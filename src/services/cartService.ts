import { ref, computed, watch } from "vue";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
  size?: string;   // 👈 add
}

interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  images?: string[];
  size?: string;   // 👈 allow variant data
  qty?: number;    // 👈 allow custom qty
}

/* 🌱 Global cart */
const cart = ref<CartItem[]>([]);
export const isCartOpen = ref(false);

/* 🌱 Drawer */
export const toggleCart = () => (isCartOpen.value = !isCartOpen.value);
export const openCart = () => (isCartOpen.value = true);
export const closeCart = () => (isCartOpen.value = false);

/* 🌱 Add */
export const addToCart = (product: Product) => {
  const firstImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : product.image || "https://via.placeholder.com/300x300?text=SPROUT";

  const qty = product.qty ?? 1;

  const existing = cart.value.find(
    (i) => i.id === product.id && i.size === product.size
  );

  if (existing) existing.qty += qty;
  else
    cart.value.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: firstImage,
      qty,
      size: product.size,
    });

  openCart();
};

/* 🌱 Remove */
const removeFromCart = (id: string) => {
  cart.value = cart.value.filter((i) => i.id !== id);
};

/* 🌱 Update */
const updateQty = (id: string, type: "inc" | "dec") => {
  const item = cart.value.find((i) => i.id === id);
  if (!item) return;

  if (type === "inc") item.qty++;
  else item.qty = Math.max(1, item.qty - 1);
};

/* 🌱 Persistence */
const loadCart = () => {
  const stored = localStorage.getItem("sprout_cart");
  if (stored) cart.value = JSON.parse(stored);
};

watch(
  cart,
  (val) => localStorage.setItem("sprout_cart", JSON.stringify(val)),
  { deep: true }
);

export const cartTotal = computed(() =>
  cart.value.reduce((acc, item) => acc + item.price * item.qty, 0)
);

export const cartCount = computed(() =>
  cart.value.reduce((acc, item) => acc + item.qty, 0)
);

export const clearCart = () => {
  cart.value = [];
  localStorage.removeItem("sprout_cart");
};

export { cart, removeFromCart, updateQty, loadCart };
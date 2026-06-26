<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import PageLayout from "../layouts/PageLayout.vue";
import { cart, cartTotal, clearCart } from "../services/cartService";
import { createOrder } from "../services/orderService";

const router = useRouter();
const paymentMethod = ref<"gcash" | "maya" | "cod">("gcash");
/* 🌱 Form */
const form = ref({
  name: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
});

/* 🌱 UI state */
const loading = ref(false);

/* 🌱 Shipping */
const shipping = 100;
const grandTotal = computed(() => cartTotal.value + shipping);

/* 🌱 Place order */
const placeOrder = async () => {
  if (!form.value.name || !form.value.phone || !form.value.address) {
    alert("Please complete shipping details 🌱");
    return;
  }

  if (!cart.value.length) {
    alert("Cart is empty 🌱");
    return;
  }

  try {
    loading.value = true;

    const orderId = await createOrder({
      customer: form.value,
      items: cart.value,
      subtotal: cartTotal.value,
      shipping,
      total: grandTotal.value,

      paymentMethod: paymentMethod.value,
      paymentStatus: paymentMethod.value === "cod" ? "cod" : "pending",

      status: "placed",
    });

    clearCart();

    /* ⭐ Redirect to thank you page */
    router.push(`/thank-you/${orderId}`);
  } catch (err) {
    console.error(err);
    alert("Order failed 🌱");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <PageLayout>
    <div class="max-w-6xl mx-auto p-4 sm:p-6">
      <h1 class="text-2xl sm:text-3xl font-bold mb-6 text-[#513a33]">
        Checkout 🌱
      </h1>


      <div class="grid md:grid-cols-2 gap-8">

        <!-- 🌱 LEFT — Order Summary -->
        <div class="bg-white rounded-2xl shadow-sm p-4">
          <h2 class="font-semibold mb-4 text-[#513a33]">Your Growth Picks</h2>

          <div v-for="item in cart" :key="item.id" class="flex gap-3 mb-4">
            <img :src="item.image" class="w-16 h-16 rounded-lg object-cover" />

            <div class="flex-1">
              <p class="font-medium">{{ item.name }}</p>
              <p class="text-sm text-gray-500">Qty: {{ item.qty }}</p>
            </div>

            <div class="font-semibold">
              ₱{{ item.price * item.qty }}
            </div>
          </div>

          <hr class="my-4 border-gray-200 border-1" />

          <div class="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>₱{{ cartTotal }}</span>
          </div>

          <div class="flex justify-between text-sm">
            <span>Shipping</span>
            <span>₱100</span>
          </div>

          <div class="flex justify-between font-bold text-lg mt-2">
            <span>Total</span>
            <span>₱{{ grandTotal }}</span>
          </div>
        </div>

        <!-- 🌱 RIGHT — Shipping Form -->
        <div class="bg-white rounded-2xl shadow-sm p-4">
          <h2 class="font-semibold mb-4 text-[#513a33]">Shipping Details</h2>

          <div class="space-y-3">
            <input v-model="form.name" placeholder="Full Name" class="w-full border border-gray-200 rounded-lg p-2" />

            <input v-model="form.phone" placeholder="Phone Number"
              class="w-full border border-gray-200 rounded-lg p-2" />

            <input v-model="form.address" placeholder="Address" class="w-full border border-gray-200 rounded-lg p-2" />

            <input v-model="form.city" placeholder="City" class="w-full border border-gray-200 rounded-lg p-2" />

            <textarea v-model="form.notes" placeholder="Notes (optional)"
              class="w-full border border-gray-200 rounded-lg p-2" />
            <div class="mt-4">
              <p class="font-semibold mb-2 text-[#513a33]">Payment Method</p>

              <div class="space-y-2">
                <label class="flex gap-2 items-center">
                  <input type="radio" value="gcash" v-model="paymentMethod" />
                  GCash
                </label>

                <label class="flex gap-2 items-center">
                  <input type="radio" value="maya" v-model="paymentMethod" />
                  Maya
                </label>

                <label class="flex gap-2 items-center">
                  <input type="radio" value="cod" v-model="paymentMethod" />
                  Cash on Delivery
                </label>
              </div>

              <p class="text-xs text-gray-400 mt-2">
                COD orders may be verified before fulfillment 🌱
              </p>
            </div>
          </div>

          <button @click="placeOrder" :disabled="loading" class="mt-6 w-full rounded-full px-6 py-3 border-2 border-[#9fd54d]
         text-[#513a33] hover:bg-[#9fd54d] hover:text-white transition
         disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="loading">Placing order...</span>
            <span v-else>Place Order 🌿</span>
          </button>
        </div>
      </div>
    </div>
  </PageLayout>
</template>
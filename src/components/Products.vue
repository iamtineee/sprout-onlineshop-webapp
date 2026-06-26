<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { getProducts } from "../services/productService";

/* Product type */
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images?: string[];
}

/* State */
const products = ref<Product[]>([]);
const loading = ref(true);

/* Fetch products */
onMounted(async () => {
  try {
    const data = await getProducts();

    products.value = data.map((p: any) => ({
      id: p.id,
      name: p.name || "Untitled Design",
      description: p.description || "",
      price: p.price || 0,
      images: p.images || [],
    }));
  } catch (err) {
    console.error("Failed to fetch products:", err);
  } finally {
    loading.value = false;
  }
});

/* Featured products (first 3) */
const featured = computed(() =>
  products.value.slice(0, 3).map((p) => ({
    id: p.id,
    name: p.name,
    tagline: p.description,
    price: new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(p.price),
    image: p.images?.[0] || "/placeholder.png",
  }))
);
</script>

<template>
  <section v-reveal id="shop" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-12">
        <p class="text-sm uppercase tracking-widest text-[#784420]/60 mb-3">
          Collection
        </p>

        <h2 class="text-3xl md:text-4xl font-semibold text-[#513a33]">
          Featured Products
        </h2>
      </div> <!-- Loading -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        <div v-for="i in 3" :key="i" class="animate-pulse bg-white rounded-3xl shadow-sm overflow-hidden">
          <div class="h-80 bg-gray-200"></div>
          <div class="p-6 space-y-3">
            <div class="h-5 bg-gray-200 rounded w-2/3"></div>
            <div class="h-4 bg-gray-200 rounded w-full"></div>
            <div class="h-5 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      </div>
      <!-- 🌱 Empty State -->
      <div v-else-if="featured.length === 0" class="text-center py-24">
        <h3 class="text-2xl font-semibold text-[#a38c81] mb-4">
          Our garden is still growing 🌱
        </h3>

        <p class="text-[#a38c81] max-w-md mx-auto leading-relaxed">
          Our first growth reminders will appear here soon.
        </p>
      </div>

      <!-- Products -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 mb-12">
        <div v-for="product in featured" :key="product.id"
          class="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
          <!-- Image -->
          <div class="relative overflow-hidden">
            <img :src="product.image" :alt="product.name"
              class="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" />

            <!-- subtle gradient overlay -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition">
            </div>
          </div>

          <!-- Info -->
          <div class="p-7 flex flex-col">
            <h3 class="text-xl font-semibold text-[#513a33] mb-1">
              {{ product.name }}
            </h3>

            <p class="text-sm text-[#784420]/80 mb-5 italic leading-relaxed">
              {{ product.tagline }}
            </p>

            <div class="flex items-center justify-between mt-auto">
              <span class="text-[#9fd54d] font-semibold text-lg">
                {{ product.price }}
              </span>

              <router-link :to="`/product/${product.id}`"
                class="text-sm font-medium text-[#513a33] hover:text-[#9fd54d] transition">
                Wear & Grow →
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- 🌿 CTA -->
      <div class="text-center mt-6">
        <router-link to="/shop"
          class="inline-block px-8 py-3 font-medium text-[#513a33] border border-[#9fd54d] rounded-full hover:bg-[#9fd54d] hover:text-white transition-all duration-300">
          Explore All Designs →
        </router-link>
      </div>

    </div>
  </section>
</template>
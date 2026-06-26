<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { getProducts } from "../services/productService";
import StickyNavbar from "../components/Navbar.vue";
import MyFooter from "../components/Footer.vue";
import ShopHero from "../components/ShopHero.vue";
import { useHead } from "@vueuse/head";

useHead({
    title: "Shop Meaningful Apparel | SPROUT Apparel – Wear to Grow",
    meta: [
        {
            name: "description",
            content:
                "Shop meaningful apparel from SPROUT. Wearable reminders of growth with plantable packaging designed to create a mindful post-purchase experience."
        },

        // Open Graph
        { property: "og:title", content: "SPROUT Apparel – Wear to Grow" },
        {
            property: "og:description",
            content:
                "Discover meaningful apparel designed to inspire personal growth with plantable packaging."
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://sproutwearph.web.app/shop" },
    ]
});

const products = ref<any[]>([]);
const loading = ref(true);
const selectedCategory = ref("All");

onMounted(async () => {
    try {
        products.value = await getProducts();
    } finally {
        loading.value = false;
    }
});

const categories = computed(() => {
    const cats = new Set(products.value.map((p) => p.category));
    return ["All", ...cats];
});

const filteredProducts = computed(() => {
    if (selectedCategory.value === "All") return products.value;
    return products.value.filter((p) => p.category === selectedCategory.value);
});

</script>

<template>
    <StickyNavbar />

    <!-- ⭐ Shop Hero -->
    <ShopHero />

    <!-- ⭐ Products Section -->
    <section v-reveal id="products" class="py-20 bg-white min-h-screen">
        <div class="max-w-7xl mx-auto px-6">

            <!-- Category Filter -->
            <div class="flex flex-wrap justify-center gap-3 mb-12">
                <button v-for="cat in categories" :key="cat" @click="selectedCategory = cat" :class="[
                    'px-4 py-2 rounded-full border text-sm transition',
                    selectedCategory === cat
                        ? 'bg-[#9fd54d] text-white border-[#9fd54d]'
                        : 'border-[#9fd54d] text-[#513a33] hover:bg-[#9fd54d] hover:text-white'
                ]">
                    {{ cat }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="loading" class="text-center">Loading products...</div>
            <!-- 🌱 Empty State -->
            <div v-else-if="filteredProducts.length === 0" class="text-center py-24">
                <h3 class="text-2xl font-semibold text-[#a38c81] mb-4">
                    Our garden is still growing 🌱
                </h3>

                <p class="text-[#a38c81] max-w-md mx-auto leading-relaxed">
                    Our first growth reminders will appear here soon.
                </p>
            </div>
            <!-- Product Grid -->
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                <div v-for="p in filteredProducts" :key="p.id"
                    class="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300">
                    <!-- ⭐ Image clickable -->
                    <router-link :to="`/product/${p.id}`">
                        <div class="relative overflow-hidden">
                            <img :src="p.images?.[0]" :alt="`${p.name} by SPROUT Apparel – Wear to Grow`"
                                class="w-full h-80 object-cover transition-transform duration-500 hover:scale-110" />
                        </div>
                    </router-link>

                    <div class="p-6 flex flex-col">
                        <!-- ⭐ Title clickable -->
                        <router-link :to="`/product/${p.id}`">
                            <h3 class="text-xl font-bold text-[#513a33] mb-1 hover:text-[#9fd54d] transition">
                                {{ p.name }}
                            </h3>
                        </router-link>

                        <p class="text-sm text-[#784420]/80 mb-4 italic line-clamp-2">
                            {{ p.description }}
                        </p>

                        <span class="text-[#9fd54d] font-bold text-lg">₱{{ p.price }}</span>

                        <router-link :to="`/product/${p.id}`"
                            class="mt-4 px-6 py-3 text-sm font-semibold text-[#513a33] border-2 border-[#9fd54d] rounded-full hover:bg-[#9fd54d] hover:text-white transition-all duration-300 w-max text-center">
                            View & Grow 🌱
                        </router-link>
                    </div>
                </div>
            </div>

        </div>
    </section>

    <MyFooter />
</template>
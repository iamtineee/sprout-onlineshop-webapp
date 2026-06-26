<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase.ts";
import { addToCart } from "../services/cartService";
import PageLayout from "../layouts/PageLayout.vue";

/* 🌱 Route */
const route = useRoute();
const product = ref<any>(null);

/* 🌱 Variants */
const selectedSize = ref<string>("M");
const quantity = ref<number>(1);

/* 🌱 Firestore fetch */
onMounted(async () => {
    const id = route.params.id as string;
    const snap = await getDoc(doc(db, "products", id));
    if (snap.exists()) product.value = { id: snap.id, ...snap.data() };
});

/* 🌱 Images fallback logic */
const images = computed(() => {
    if (!product.value) return [];

    if (product.value.images?.length) return product.value.images;
    if (product.value.image) return [product.value.image];

    return ["https://via.placeholder.com/600x600?text=SPROUT"];
});

/* 🌱 Add to cart */
const handleAdd = () => {
    addToCart({
        ...product.value,
        size: selectedSize.value,
        qty: quantity.value,
    });
};
</script>

<template>
    <PageLayout>
        <div v-if="product" class="max-w-6xl mx-auto px-6 py-10">
            <div class="grid md:grid-cols-2 gap-10">

                <!-- 🌱 Image -->
                <div>
                    <img :src="images[0]" :alt="product.name" class="w-full rounded-3xl shadow-md object-cover" />
                </div>

                <!-- 🌱 Info -->
                <div class="flex flex-col">
                    <h1 class="text-3xl md:text-4xl font-bold text-[#513a33]">
                        {{ product.name }}
                    </h1>

                    <p class="text-xl text-[#784420] mt-2">
                        ₱{{ product.price }}
                    </p>

                    <p class="mt-4 text-gray-600 leading-relaxed">
                        {{ product.description || "Wear to Grow journey with purpose." }}
                    </p>

                    <!-- ⭐ Size -->
                    <div class="mt-6">
                        <h3 class="font-semibold mb-2 text-[#513a33]">Size</h3>
                        <div class="flex gap-3">
                            <button v-for="s in ['S', 'M', 'L', 'XL']" :key="s" @click="selectedSize = s" :class="[
                                'px-4 py-2 rounded-full border transition',
                                selectedSize === s
                                    ? 'bg-[#9fd54d] text-white border-[#9fd54d]'
                                    : 'border-gray-300 hover:border-[#9fd54d]'
                            ]">
                                {{ s }}
                            </button>
                        </div>
                    </div>

                    <!-- ⭐ Qty -->
                    <div class="mt-6 flex items-center gap-4">
                        <h3 class="font-semibold text-[#513a33]">Qty</h3>

                        <div class="flex items-center border rounded-full px-3 py-1">
                            <button @click="quantity = Math.max(1, quantity - 1)">-</button>
                            <span class="mx-3">{{ quantity }}</span>
                            <button @click="quantity++">+</button>
                        </div>
                    </div>

                    <!-- ⭐ CTA -->
                    <button @click="handleAdd" class="mt-8 rounded-full px-8 py-4 border-2 border-[#9fd54d] text-[#513a33]
                 hover:bg-[#9fd54d] hover:text-white transition text-lg font-semibold">
                        Wear & Grow 🌱
                    </button>
                </div>
            </div>
        </div>

        <!-- ⭐ Loading -->
        <div v-else class="text-center py-20 text-gray-400">
            Loading product...
        </div>
    </PageLayout>
</template>
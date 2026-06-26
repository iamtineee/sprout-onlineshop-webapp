<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
} from "../../services/productService";
import { uploadImages } from "../../services/storageService";
import AdminLayout from "../../layouts/AdminLayout.vue";

const loading = ref(false);
const products = ref<any[]>([]);

const editing = ref(false);
const selected = ref<any>(null);

const openMenu = ref<string | null>(null);

const toggleMenu = (id: string) => {
    openMenu.value = openMenu.value === id ? null : id;
};

const closeMenu = () => (openMenu.value = null);

onMounted(() => window.addEventListener("click", closeMenu));
onBeforeUnmount(() => window.removeEventListener("click", closeMenu));

const product = ref({
    name: "",
    description: "",
    price: 0,
    images: [] as string[],
    category: "",
    stock: 0,
    isActive: true,
});

const files = ref<File[]>([]);

const handleFiles = (e: any) => {
    files.value = Array.from(e.target.files);
};

const fetchProducts = async () => {
    products.value = await getProducts();
};

const submit = async () => {
    loading.value = true;

    const urls = files.value.length
        ? await uploadImages(files.value)
        : product.value.images;

    product.value.images = urls;

    if (editing.value && selected.value) {
        await updateProduct(selected.value.id, product.value);
    } else {
        await addProduct(product.value);
    }

    resetForm();
    await fetchProducts();
    loading.value = false;
};

const edit = (p: any) => {
    editing.value = true;
    selected.value = p;
    product.value = { ...p };
};

const remove = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    await fetchProducts();
};

const resetForm = () => {
    editing.value = false;
    selected.value = null;
    product.value = {
        name: "",
        description: "",
        price: 0,
        images: [],
        category: "",
        stock: 0,
        isActive: true,
    };
    files.value = [];
};

onMounted(fetchProducts);
</script>

<template>
    <AdminLayout>
        <div class="max-w-xl mx-auto py-20">
            <h1 class="text-2xl font-bold mb-8">Add Product</h1>

            <!-- Name -->
            <div class="mb-4">
                <label class="block text-sm font-medium mb-1">Product Name</label>
                <input v-model="product.name" class="input w-full" placeholder="Sprout Tee – Growth" />
            </div>

            <!-- Price -->
            <div class="mb-4">
                <label class="block text-sm font-medium mb-1">Price (PHP)</label>
                <input v-model.number="product.price" type="number" class="input w-full" placeholder="599" />
            </div>

            <!-- Category -->
            <div class="mb-4">
                <label class="block text-sm font-medium mb-1">Category</label>
                <input v-model="product.category" class="input w-full" placeholder="T-shirt" />
            </div>

            <!-- Stock -->
            <div class="mb-4">
                <label class="block text-sm font-medium mb-1">Stock</label>
                <input v-model.number="product.stock" type="number" class="input w-full" placeholder="20" />
            </div>

            <!-- Description -->
            <div class="mb-4">
                <label class="block text-sm font-medium mb-1">Description</label>
                <textarea v-model="product.description" class="input w-full" rows="4"
                    placeholder="Growth-themed eco tee with plantable packaging" />
            </div>

            <!-- Images -->
            <div class="mb-6">
                <label class="block text-sm font-medium mb-1">Product Images</label>
                <input type="file" multiple @change="handleFiles" class="input w-full" />
                <p class="text-xs text-gray-500 mt-1">You can upload multiple images</p>
            </div>

            <!-- Submit -->
            <button @click="submit" :disabled="loading" class="mt-4 inline-block px-6 py-3 text-sm font-semibold text-[#513a33] border-2 border-[#9fd54d] rounded-full hover:bg-[#9fd54d] hover:text-white transition-all duration-300 w-max">
                {{ loading ? "Saving..." : editing ? "Update Product ✏️" : "Save Product 🌱" }}
            </button>
        </div>
        <!-- ⭐ PRODUCT LIST -->
        <div class="max-w-5xl mx-auto mt-16">
            <h2 class="text-xl font-bold mb-6">Products List</h2>

            <div v-if="!products.length" class="text-gray-500 text-sm">
                No products yet
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="p in products" :key="p.id" class="border rounded-xl p-4 bg-white shadow-sm relative">
                    <!-- 🌱 3 DOT MENU -->
                    <div class="absolute top-3 right-3">
                        <button @click.stop="toggleMenu(p.id)"
                            class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">
                            ⋮
                        </button>

                        <div v-if="openMenu === p.id"
                            class="absolute right-0 mt-2 w-28 bg-white shadow-lg rounded-lg border text-sm overflow-hidden z-10">
                            <button @click="edit(p); openMenu = null" @click.stop="toggleMenu(p.id)"
                                class="block w-full text-left px-3 py-2 hover:bg-gray-100">
                                ✏️ Edit
                            </button>

                            <button @click="remove(p.id); openMenu = null" @click.stop="toggleMenu(p.id)"
                                class="block w-full text-left px-3 py-2 text-red-500 hover:bg-gray-100">
                                🗑 Delete
                            </button>
                        </div>
                    </div>

                    <!-- IMAGE -->
                    <img :src="p.images?.[0]" class="w-full h-40 object-cover rounded-lg mb-3" />

                    <!-- INFO -->
                    <h3 class="font-semibold">{{ p.name }}</h3>
                    <p class="text-xs text-gray-500 mb-2">{{ p.category }}</p>

                    <div class="flex justify-between text-sm">
                        <span>₱{{ p.price }}</span>
                        <span class="text-gray-400">Stock: {{ p.stock }}</span>
                    </div>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>
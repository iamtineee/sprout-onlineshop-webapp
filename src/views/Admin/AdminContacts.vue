<script setup lang="ts">
import { ref, onMounted } from "vue"
import AdminLayout from "../../layouts/AdminLayout.vue";
import {
    getContactMessages,
    deleteContactMessage,
    type ContactMessage
} from "../../services/contactService"

const contacts = ref<ContactMessage[]>([])
const loading = ref(true)
const selected = ref<ContactMessage | null>(null)

const fetchContacts = async () => {
    loading.value = true
    contacts.value = await getContactMessages()
    loading.value = false
}

const handleDelete = async (id: string) => {
    await deleteContactMessage(id)
    contacts.value = contacts.value.filter(c => c.id !== id)
}

onMounted(fetchContacts)
</script>

<template>
    <AdminLayout>
        <section class="p-10">

            <h1 class="text-3xl font-bold text-[#4B3B35] mb-10">
                Contact Messages
            </h1>

            <!-- Loading -->
            <p v-if="loading" class="text-gray-400">
                Loading messages...
            </p>

            <!-- Empty -->
            <p v-else-if="contacts.length === 0" class="text-gray-400">
                No messages yet 🌱
            </p>

            <!-- Message List -->
            <div v-else class="space-y-4">
                <div v-for="contact in contacts" :key="contact.id"
                    class="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer"
                    @click="selected = contact">
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="font-semibold text-[#4B3B35]">
                                {{ contact.name }}
                            </p>
                            <p class="text-sm text-gray-500">
                                {{ contact.email }}
                            </p>
                        </div>

                        <button @click.stop="handleDelete(contact.id!)" class="text-red-400 hover:text-red-600 text-sm">
                            Delete
                        </button>
                    </div>

                    <p class="text-gray-400 text-sm mt-2 line-clamp-2">
                        {{ contact.message }}
                    </p>
                </div>
            </div>

            <!-- Modal -->
            <div v-if="selected" class="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50"
                @click.self="selected = null">
                <div class="bg-white max-w-lg w-full p-8 rounded-2xl shadow-lg">
                    <h2 class="text-xl font-bold text-[#4B3B35] mb-2">
                        {{ selected.name }}
                    </h2>

                    <p class="text-sm text-gray-500 mb-4">
                        {{ selected.email }}
                    </p>

                    <p class="text-gray-600 whitespace-pre-line">
                        {{ selected.message }}
                    </p>

                    <button class="mt-6 px-5 py-2 bg-[#9FD54D] text-white rounded-full hover:bg-[#84c032]"
                        @click="selected = null">
                        Close
                    </button>
                </div>
            </div>

        </section>
    </AdminLayout>
</template>
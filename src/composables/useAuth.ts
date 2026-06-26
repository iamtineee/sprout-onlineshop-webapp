import { ref } from "vue";
import { observeAuth } from "../services/authService.ts";

const user = ref<any>(null);
const loading = ref(true);

observeAuth((u: any) => {
  user.value = u;
  loading.value = false;
});

export const useAuth = () => {
  return { user, loading };
};
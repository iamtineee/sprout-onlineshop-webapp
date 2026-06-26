import { createApp } from 'vue'
import App from './App.vue'
import { createHead } from "@vueuse/head"
import router from './router'
import './style.css'
import { library } from "@fortawesome/fontawesome-svg-core";
import { faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";
import {
  faSeedling,
  faRecycle,
  faEarthAsia,
  faHeart,
  faEnvelope,
  faShirt, 
  faUsers
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { loadCart } from "./services/cartService";
import { reveal } from "./directives/reveal"

loadCart();
library.add(faInstagram, faFacebook);
library.add(faSeedling, faRecycle, faEarthAsia, faHeart, faEnvelope, faShirt, faUsers);
const app = createApp(App);
const head = createHead()
app.use(head)
app.component("font-awesome-icon", FontAwesomeIcon);
app.directive("reveal", reveal)
app.use(router)
app.mount('#app')

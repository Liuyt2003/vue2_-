import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import './plugins/element.js'
import 'normalize.css'
import '@/assets/css/base.css'
import api from './api'
import JsonExcel from 'vue-json-excel'
import './permission'
Vue.component('downloadExcel', JsonExcel)

import BreadCrumb from './components/Breadcrumb/BreadCrumb.vue'
Vue.component('Breadcrumb',BreadCrumb)


import "vue-easytable/libs/theme-default/index.css";
import VueEasytable from "vue-easytable";

Vue.use(VueEasytable);




Vue.prototype.$api=api;
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')

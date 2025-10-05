import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/views/layout/Index.vue'
import Login from '@/views/login/Index.vue'
import Home from '@/views/home/Home.vue'



// import Order from '@/views/order/index.vue'
// import OrderList from '@/views/order/list/Index.vue'


const Product=()=>import('@/views/product/Index.vue')
const List=()=>import('@/views/product/list/Index.vue')
const Category=()=>import('@/views/product/category/Index.vue')
const ProductPage=()=>import('@/views/product/list/ProductPage.vue')
const Order=()=>import('@/views/order/index.vue')
const OrderList=()=>import('@/views/order/list/Index.vue')
const Collect=()=>import('@/views/order/collect/Index.vue')
const Advert=()=>import('@/views/advert/Index.vue')
const AdvertList=()=>import('@/views/advert/list/Index.vue')
const contract=()=>import('@/views/order/contract/Index.vue')

const SystemMangement=()=>import('@/views/SystemManage/index.vue')
const sysde=()=>import("@/views/SystemManage/department/index.vue")
const sysrole=()=>import('@/views/SystemManage/role/index.vue')


Vue.use(VueRouter)

const routes = [{
  path:'/',
  component:Layout,
    meta:{
        title:"首页",
        isLogin:true
      },
  children:[
    {
      path:'/',
      name:'home',
      component:Home,
        meta:{
        title:"首页"
      },
    },
    {
      path:'/product',
      name:'product',
      component:Product,
      redirect:"/product/list",
      meta:{
        title:"产品管理"
      },
      children:[
        {
          path:'list',
          name:'list',
          component:List,
            meta:{
        title:"产品列表"
      },
        },
        
        {
          path:'category',
          name:'category',
          component:Category,
            meta:{
        title:"产品分类"
      },
        },
        {
          path:"product-page",
          name:"ProductPage",
          component:ProductPage,
          meta:{
            activeMenu:'/product/list',
            title:'商品详情'
          }
        }

      ]
    },


    {
      path:'/order',
      name:'order',
      component:Order,
      redirect:"/order/orderList",
        meta:{
        title:"订单管理"
      },
      children:[
        {
          path:"orderlist",
          name:"orderlist",
          component:OrderList,
            meta:{
        title:"订单列表"
      },
        },{
          path:"collect",
          name:"collect",
          component:Collect,
            meta:{
        title:"汇总清单"
      },
        },
        {
          path:"contract",
          name:"contract",
          component:contract,
          meta:{
            title:'订单合同'
          }
        }
      ],
    },
    {
  path:'/advert',
  name:'advert',
  component:Advert,
  meta:{
    title:'广告管理'
  },
  children:[
    {
      path:"advertlist",
      name:"advertlist",
      component:AdvertList,
      meta:{
        title:"广告列表"
      }

    }
  ]
},
{
  path:'/sys',
  name:SystemMangement,
  component:SystemMangement,
  children:[
    {
      path:'sysde',
      name:"sysde",
      component:sysde
    },
    {
      path:'sysrole',
      name:'sysrole',
      component:sysrole
    }
  ]
}




    
  ],
},
{
  path:'/login',
  name:'login',
  component:Login
}

]

const router = new VueRouter({
  routes
})

export default router

import router from '@/router'
import store from "@/store"
router.beforeEach((to,from,next)=>{
  if(to.matched.some(ele=>ele.meta.isLogin)){
    if(store.state.login.userinfo.token){
        if(!store.state.menu.dyMenuList.length){
            store.dispatch('menu/getMenuList')
        }
      next()
    }else{
      next('/login')
    }
  }
  else{
    next()
  }
 

})
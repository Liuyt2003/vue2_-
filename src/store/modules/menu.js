import {permission} from '@/api/index'


import {menu} from '@/router/menu'
import router,{baseRoutes} from '@/router/index'
export default{
    namespaced:true,
    state:{
       dyMenuList:[]
       
    },
    mutations:{
      setMenuList(state,payload){
        state.dyMenuList=payload
      },
      removeMenuList(state){
        state.dyMenuList=[]
      }
    },
    actions:{
       async getMenuList({commit,rootState}){
        console.log('rootState.login.userinfo.token',rootState.login.userinfo.token);
        
           let res=await permission({token:rootState.login.userinfo.token})
           console.log('后端返回的导航菜单内容------',res.data);
           console.log('前端定义的导航菜单内容-------',menu);
           
           
        }
    }
}
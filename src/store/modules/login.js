export default{
    namespaced:true,
    state:{
        userinfo:{
            username:'',
            token:''
        }
       
    },
    mutations:{
       setUser(state,payload){
        state.userinfo=payload
       },
       removeUser(state,payload){
        state.userinfo={
            username:"",
            token:"",
        }
       }
    }
}
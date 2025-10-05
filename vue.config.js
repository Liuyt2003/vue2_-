const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
   devServer: {
    proxy: {
      "/api": {//360帮
        target: "http://localhost:7788/",
        // ws: true,
        changeOrigin: true,
        pathRewrite:{
          '^/api':''
        }
      },
      
      
    },
    client:{
      overlay:false
    }
  },

})

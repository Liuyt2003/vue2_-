<template>
  <div>
    <div class="header">
      <div class="open">
        <span
          v-if="!isCollapse"
          class="iconfont icon-right-indent"
          @click="changeMenu"
        ></span>
        <span
          v-else
          class="iconfont icon-left-indent"
          @click="changeMenu"
        ></span>
        <div class="user-group">
          <span>欢迎 {{ userinfo.username }}</span> |
          <span class="el-icon-switch-button icon" @click="loginout"></span>
        </div>
      </div>
    </div>

    <div class="wrapper">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";

export default {
  props: ["isCollapse"],
  data() {
    return {};
  },
  computed: {
    ...mapState("login", ["userinfo"]),
  },
  methods: {
    changeMenu() {
      this.$emit("changeShow");
    },
    loginout() {
      localStorage.removeItem("info");
      this.$router.push("/login");
    },
  },
};
</script>

<style lang="less" scoped>
// .header {
//   height: 50px;
//   background: #1e78bf;
//   color: #fff;
//   list-style: 50px;
//   display: flex;
//   .open {
//     flex: 1;
//     .iconfont {
//       font-size: 22px;
//       cursor: pointer;
//     }
//   }
// }
// .wrapper {
//   padding: 10px;
// }
.header {
  height: 50px;
  background: #1e78bf;
  color: #fff;
  line-height: 50px;
  display: flex;

  .open {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;

    .iconfont {
      font-size: 22px;
      cursor: pointer;
    }

    .icon {
      font-size: 20px;
      cursor: pointer;
      margin-left: auto; /* 这个也可以让图标靠右 */
    }
  }
}

.wrapper {
  padding: 10px;
}
</style>

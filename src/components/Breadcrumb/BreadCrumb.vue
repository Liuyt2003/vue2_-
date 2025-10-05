<template>
  <el-breadcrumb separator="/">
    <!-- <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item> -->
    <el-breadcrumb-item
      v-for="item in navs"
      :key="item.path"
      :to="{ path: item.path }"
      >{{ item.meta.title }}</el-breadcrumb-item
    >
    <!-- <el-breadcrumb-item><a href="/">活动管理</a></el-breadcrumb-item>
    <el-breadcrumb-item>活动列表</el-breadcrumb-item>
    <el-breadcrumb-item>活动详情</el-breadcrumb-item> -->
  </el-breadcrumb>
</template>

<script>
export default {
  computed: {
    navs() {
      let routes = this.$route.matched;
      return routes;
    },
  },
  created() {
    console.log(this.$route);
  },
};
</script>

<style lang="less" scoped>
.bread {
  margin-bottom: 10px;
}
</style>

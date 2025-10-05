<template>
  <el-tree
    :props="props"
    :load="loadNode"
    lazy
    @node-click="clickHandle"
    accordion
  >
  </el-tree>
</template>

<script>
export default {
  data() {
    return {
      props: {
        label: "name",
        children: "zones",
        isLeaf: "leaf",
      },
      treeData: [],
    };
  },
  methods: {
    clickHandle(data, node) {
      this.$emit("sendTreeData", data);
    },
    loadNode(node, resolve) {
      if (node.level === 0) {
        this.$api.selectItemCategoryByParentId().then((res) => {
          if (res.data.status == 200) {
            this.treeData = res.data.result;
            return resolve(this.treeData);
          } else {
            return resolve([]);
          }
        });
      }
      if (node.level >= 1) {
        this.$api
          .selectItemCategoryByParentId({ type: node.data.cid })
          .then((res) => {
            if (res.data.status == 200) {
              this.treeData = res.data.result;
              return resolve(this.treeData);
            } else {
              return resolve([]);
            }
          });
      }
    },
    // async selectItemCategoryByParentId(type) {
    //   let res = await this.$api.selectItemCategoryByParentId({ type });
    //   console.log("tree", res.data);
    // },
  },
};
</script>

<style></style>

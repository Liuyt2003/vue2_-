<template>
  <ve-table :columns="columns" :table-data="tableData" />
</template>

<script>
export default {
  data() {
    return {
      columns: [
        { field: "name", key: "a", title: "广告商", align: "center" },
        { field: "date", key: "b", title: "日期", align: "center" },
        { field: "hobby", key: "c", title: "服务范围", align: "center" },
        { field: "address", key: "d", title: "地址" },
      ],
      tableData: [
        {
          name: "美团",
          date: "2021-05-20",
          hobby: "外卖",
          address: "上海路",
        },
        {
          name: "拼多多",
          date: "2019-06-20",
          hobby: "生鲜",
          address: "郑州路",
        },
        {
          name: "菜鸟",
          date: "2020-07-20",
          hobby: "蔬菜",
          address: "济南路",
        },
        {
          name: "山姆",
          date: "2023-08-20",
          hobby: "美食",
          address: "青岛路",
        },
        {
          name: "711",
          date: "2021-09-20",
          hobby: "盒饭",
          address: "北京路",
        },
      ],
    };
  },
};
</script>

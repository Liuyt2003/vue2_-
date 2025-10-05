<template>
  <div>
    <Breadcrumb></Breadcrumb>
    <div class="header">
      <div class="form">
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
          <el-form-item label="预定编号">
            <el-input
              v-model="formInline.name"
              size="small"
              placeholder="产品名称"
            ></el-input>
          </el-form-item>
          <el-form-item label="预定时间">
            <el-date-picker
              type="date"
              size="small"
              placeholder="选择日期"
              v-model="formInline.date"
            ></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="small">查询</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="group">
        <el-button size="small" type="warning" @click="orderCollect"
          >订单汇总</el-button
        >

        <download-excel
          class="export-excel-wrapper"
          :data="DetailsForm"
          :fields="json_fields"
          :header="title"
          name="订单列表.xls"
        >
          <!-- 上面可以自定义自己的样式，还可以引用其他组件button -->
          <el-button size="small" type="warning">导出</el-button>
        </download-excel>
      </div>
    </div>
    <div class="content">
      <el-table
        :data="tableData"
        border
        style="width: 100%"
        cell-class-name="table-center"
        header-cell-class-name="active-header"
        @select="select"
      >
        <el-table-column type="selection" width="55" :selectable="selectable">
        </el-table-column>
        <el-table-column prop="code" label="订单编号">
          <template slot-scope="scope">
            <span
              @click="OrderDecs(scope.row)"
              style="color: blue; cursor: pointer"
              >{{ scope.row.code }}</span
            >
          </template>
        </el-table-column>
        <el-table-column prop="ordername" label="下单人"> </el-table-column>
        <el-table-column prop="company" label="所属单位"> </el-table-column>
        <el-table-column prop="phone" label="联系电话"> </el-table-column>
        <el-table-column prop="yudingTime" label="预定时间">
          <!-- <template slot-scope="scope">
            {{ dayjs(scope.row.yudingTime).format("YYYY-MM-DD") }}
          </template> -->
        </el-table-column>
        <el-table-column prop="price" label="订单总价格"> </el-table-column>
        <el-table-column prop="huizongStatus" label="汇总状态">
          <!-- <template slot-scope="scope">
            {{ scope.row.huizongStatus == 1 ? "未汇总" : "已汇总" }}
          </template> -->
        </el-table-column>
      </el-table>
      <Pagination
        :total="total"
        :pageSize="pageSize"
        @CurrentChange="CurrentChange"
      ></Pagination>
    </div>
    <OrderDecs ref="child"></OrderDecs>
  </div>
</template>

<script>
import dayjs from "dayjs";
import Pagination from "@/components/pagination/Pagination.vue";
import OrderDecs from "./OrderDecs.vue";
export default {
  components: {
    Pagination,
    OrderDecs,
  },
  data() {
    return {
      formInline: {},
      tableData: [],
      total: 10,
      pageSize: 1,
      ids: [],
      DetailsForm: [],
      json_fields: {
        订单编号: {
          field: "code",
          callback: (value) => {
            return "&nbsp;" + value;
          },
        },
        下单人: "ordername",
        所属单位: "company",
        联系电话: "phone",
        预定时间: "yudingTime",
        订单总价格: "price",
        汇总状态: "huizongStatus",
      },
      title: "采购系统订单列表",
    };
  },
  methods: {
    dayjs,

    OrderDecs() {
      this.$refs.child.drawer = true;
    },
    orderCollect() {
      if (this.ids.length >= 2) {
        this.$api.changeStatus({ ids: this.ids.join(",") }).then((res) => {
          console.log("汇总了----", res.data);
          if (res.data.status === 200) {
            this.$message({
              type: "success",
              message: "汇总成功",
            });
            this.orderList(1);
          }
        });
      } else {
        this.$alert("汇总订单至少需要两条订单信息", "汇总订单", {
          confirmButtonText: "确定",
          callback: (action) => {
            this.$message({
              type: "info",
              message: `取消汇总`,
            });
          },
        });
      }
    },
    select(selection, row) {
      console.log(selection, row);
      let arr = [];
      selection.forEach((element) => {
        arr.push(element.id);
      });
      this.ids = arr;
      this.DetailsForm = selection;
    },
    CurrentChange(page) {
      this.orderList(page);
    },
    selectable(row, index) {
      if (row.huizongStatus == "未汇总") {
        return true;
      } else {
        return false;
      }
    },
    async orderList(page) {
      let res = await this.$api.orderList({ page });
      console.log("订单列表---", res.data);
      if (res.data.status == 200) {
        // this.tableData = res.data.data;
        let arr = res.data.data;
        arr.forEach((ele) => {
          ele.huizongStatus = ele.huizongStatus == 1 ? "未汇总" : "已汇总";
          ele.yudingTime = dayjs(ele.yudingTime).format("YYYY-MM-DD");
        });
        this.tableData = arr;
        this.total = res.data.total;
        this.pageSize = res.data.pageSize;
      } else {
        this.tableData = [];
        this.total = 1;
        this.pageSize = 1;
      }
    },
  },
  created() {
    this.orderList(1);
  },
};
</script>

<style lang="less" scoped>
.header {
  background: #fff;
  margin-bottom: 20px;
  padding: 10px;
  .el-form-item {
    margin-bottom: 16px;
  }
  .group {
    border: 1px solid #eee;
    padding: 8px;
  }
}
.content {
  background: #fff;
  /deep/ .active-header {
    color: #333;
    text-align: center;
  }
  /deep/ .table-center {
    text-align: center;
  }
  .pagination {
    padding: 10px;
  }
}
.export-excel-wrapper {
  display: inline-block;
  margin-left: 10px;
}
button {
  padding-left: 30px;
  padding-right: 30px;
}
</style>

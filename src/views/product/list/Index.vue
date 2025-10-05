<template>
  <div>
    <Breadcrumb></Breadcrumb>
    <div class="header">
      <div class="form">
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
          <el-form-item label="产品名称">
            <el-input
              v-model="formInline.name"
              @blur="blur"
              size="small"
              placeholder="产品名称"
            ></el-input>
          </el-form-item>
          <el-form-item label="添加时间">
            <el-date-picker
              type="date"
              size="small"
              placeholder="选择日期"
              v-model="formInline.date"
            ></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSubmit" size="small"
              >查询</el-button
            >
          </el-form-item>
        </el-form>
      </div>
      <div class="group">
        <!-- <el-button
          size="small"
          type="warning"
          icon="el-icon-plus"
          @click="toProductPage"
          >添加商品</el-button
        > -->
        <el-button
          size="small"
          type="danger"
          icon="el-icon-delete"
          @click="deleteAll"
          >批量删除</el-button
        >
      </div>
    </div>
    <div class="content">
      <el-table
        :data="tableData"
        style="width: 100%"
        border
        cell-class-name="table-center"
        header-cell-class-name="active-header"
        @select="selectHandle"
        @select-all="selectHandle"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="id" label="商品编号" width="120">
        </el-table-column>
        <el-table-column prop="title" label="商品名称" width="120">
          <template slot-scope="scope">
            <span
              style="color: blue; cursor: pointer"
              @click="handleLook(scope.$index, scope.row)"
              >{{ scope.row.title }}</span
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="price"
          label="商品价格"
          width="120"
          show-overflow-tooltip
        >
        </el-table-column>
        <el-table-column prop="category" label="商品类目" width="120">
        </el-table-column>
        <el-table-column label="添加时间">
          <template slot-scope="scope">
            <span>{{
              moment(scope.row.create_time).format("YYYY-MM-DD HH:mm:ss")
            }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="sellPoint"
          label="商品卖点"
          show-overflow-tooltip
        >
        </el-table-column>
        <el-table-column label="商品描述" show-overflow-tooltip>
          <template slot-scope="scope">
            <span>{{ removeHTMLTag(scope.row.descs) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template slot-scope="scope">
            <el-button
              size="mini"
              @click="handleEdit(scope.$index, scope.row)"
              type="primary"
              icon="el-icon-edit"
              >编辑</el-button
            >
            <el-button
              size="mini"
              type="danger"
              @click="handleDelete(scope.$index, scope.row)"
              icon="el-icon-delete"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <Pagination
          :total="total"
          :pageSize="pageSize"
          @CurrentChange="CurrentChange"
        ></Pagination>
      </div>
    </div>
  </div>
</template>

<script>
import Pagination from "@/components/pagination/Pagination.vue";
import moment from "moment";
import { removeHTMLTag } from "@/utils/common.js";
import { mapMutations } from "vuex";
export default {
  components: {
    Pagination,
  },
  data() {
    return {
      formInline: {
        name: "",
        date: "",
      },
      tableData: [],
      total: 10,
      pageSize: 1,
      current: 1,
      ids: [],
    };
  },
  methods: {
    moment,
    removeHTMLTag,
    ...mapMutations("product", ["changeRowData", "changeTitle"]),
    deleteAll() {
      console.log("ids-----", this.ids);
      let idStr = this.ids.join(",");

      this.$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$api.batchDelete({ ids: idStr }).then((res) => {
            console.log("批量删除-----", res.data);
            if (res.data.status === 200) {
              this.$message({
                type: "success",
                message: "删除成功",
              });
              let maxPage = Math.ceil(this.total / this.pageSize);

              console.log("最大页码数-----", maxPage);
              let len = this.ids.length;
              console.log("选中的个数-----", len);
              if (maxPage == this.current) {
                let num =
                  this.total % this.pageSize == 0
                    ? this.pageSize
                    : this.total % this.pageSize;
                console.log("最后一页数据条数----", num);
                if (num === len) {
                  this.current = this.current - 1 > 0 ? this.current - 1 : 1;
                }
              }
              this.projectList(this.current);
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });

      // console.log(idStr);
    },
    selectHandle(selection) {
      console.log("selection------", selection);
      let arr = [];
      selection.forEach((element) => {
        arr.push(element.id);
      });
      this.ids = arr;
    },
    toProductPage() {
      console.log("添加跳转页面");
      this.$router.push("/product/product-page");
    },
    onSubmit() {
      console.log("submit!", this.formInline.name);
      this.search(this.formInline.name);
    },
    handleLook(index, row) {
      this.changeRowData(row);
      this.changeTitle("详情");
      this.$router.push("/product/product-page");
    },
    handleEdit(index, row) {
      console.log(index, row);
      this.changeRowData(row);
      this.changeTitle("编辑");
      this.$router.push("/product/product-page");
    },
    handleDelete(index, row) {
      console.log(index, row);
      this.$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          // this.$message({
          //   type: "success",
          //   message: "删除成功!",
          // });
          this.deleteItemById(row.id);
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    CurrentChange(val) {
      console.log("--val--页码", val);
      this.current = val;
      this.projectList(val);
    },
    blur() {
      if (!this.formInline.name) {
        this.projectList(1);
      }
    },
    async projectList(page) {
      let res = await this.$api.projectList({ page });
      console.log("产品列表数据", res.data);
      this.tableData = res.data.data;
      this.total = res.data.total;
      this.pageSize = res.data.pageSize;
    },
    async search(search) {
      if (!search) {
        return;
      }
      let res = await this.$api.search({ search });
      console.log("搜索数据", res.data);
      if (res.data.status === 200) {
        this.tableData = res.data.result;
        this.total = res.data.result.length;
        this.pageSize = res.data.result.length;
      } else {
        this.tableData = [];
        this.total = 1;
        this.pageSize = 1;
      }
    },
    async deleteItemById(id) {
      let res = await this.$api.deleteItemById({ id });
      console.log("删除", res.data);
      if (res.data.status === 200) {
        this.$message({
          type: "success",
          message: "删除成功",
        });
        if (this.total % this.pageSize === 1) {
          this.current = this.current - 1 > 0 ? this.current - 1 : 1;
        }
        this.projectList(this.current);
      }
    },
  },
  created() {
    this.projectList(1);
    console.log(
      "获取当前时间",
      new Date(),
      moment().format("YYYY-MM-DD hh:mm:ss")
    );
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
</style>

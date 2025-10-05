<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="4"
        ><div class="nav">
          <div class="title">产品类型表</div>
          <div class="tree">
            <TreeProduct @sendTreeData="sendTreeData"></TreeProduct>
          </div></div
      ></el-col>
      <el-col :span="20"
        ><div class="wrapper">
          <div class="my-title">产品{{ title }}</div>
          <el-form
            :model="ruleForm"
            :rules="rules"
            ref="ruleForm"
            label-width="100px"
            class="demo-ruleForm"
          >
            <el-form-item label="所属分类" prop="category">
              <span>{{ ruleForm.category }}</span>
            </el-form-item>

            <el-form-item label="商品名称" prop="title">
              <el-input v-model="ruleForm.title" size="small"></el-input>
            </el-form-item>
            <el-form-item label="商品价格" prop="price">
              <el-input v-model="ruleForm.price" size="small"></el-input>
            </el-form-item>
            <el-form-item label="商品数量" prop="num">
              <el-input v-model="ruleForm.num" size="small"></el-input>
            </el-form-item>
            <el-form-item label="商品卖点" prop="sellPoint">
              <el-input v-model="ruleForm.sellPoint" size="small"></el-input>
            </el-form-item>
            <el-form-item label="上传图片" prop="image">
              <UploadImg
                @sendImg="sendImg"
                size="small"
                ref="uploadImg"
                :fileList="fileList"
              ></UploadImg>
            </el-form-item>
            <el-form-item label="商品描述" prop="descs">
              <WangEditor
                @sendWangEditor="sendWangEditor"
                ref="wangEditor"
              ></WangEditor>
            </el-form-item>

            <el-form-item label="首页轮播推进" prop="isShow">
              <el-switch
                v-model="ruleForm.isShow"
                active-color="#13ce66"
                inactive-color="#ff4949"
              ></el-switch>
            </el-form-item>
            <el-form-item label="是否推荐商品" prop="isShow">
              <el-switch
                v-model="ruleForm.isShow"
                active-color="#13ce66"
                inactive-color="#ff4949"
              ></el-switch>
            </el-form-item>
            <el-form-item label="是否上架商品" prop="isShow">
              <el-switch
                v-model="ruleForm.isShow"
                active-color="#13ce66"
                inactive-color="#ff4949"
              ></el-switch>
            </el-form-item>

            <el-form-item>
              <el-button
                type="primary"
                @click="submitForm('ruleForm')"
                v-show="title != '详情'"
                >保存</el-button
              >
              <el-button @click="resetForm('ruleForm')" v-show="title != '详情'"
                >重置</el-button
              >
              <el-button @click="closePage">取消</el-button>
            </el-form-item>
          </el-form>
        </div></el-col
      >
    </el-row>
  </div>
</template>

<script>
import { mapState } from "vuex";
import TreeProduct from "./TreeProduct.vue";
import UploadImg from "./UploadImg.vue";
import WangEditor from "./WangEditor.vue";
export default {
  components: {
    TreeProduct,
    UploadImg,
    WangEditor,
  },
  computed: {
    ...mapState("product", ["rowData", "title"]),
  },
  data() {
    return {
      fileList: [],
      ruleForm: {
        id: "",
        title: "",
        num: "",
        price: "",
        sellPoint: "",
        image: [],
        descs: "",
        category: "",
        cid: "",
        isShow: true,
      },
      rules: {
        title: [{ required: true, message: "请输入名称", trigger: "blur" }],
        num: [{ required: true, message: "请输入数量", trigger: "blur" }],
        price: [{ required: true, message: "请输入价格", trigger: "blur" }],
        category: [{ required: true, message: "请选择", trigger: "blur" }],
      },
    };
  },
  methods: {
    closePage() {
      this.$router.push("/product/list");
    },
    sendTreeData(val) {
      this.ruleForm.category = val.name;
      this.ruleForm.cid = val.cid;
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let {
            id,
            title,
            num,
            price,
            sellPoint,
            image,
            descs,
            category,
            cid,
          } = this.ruleForm;
          if (this.title == "添加") {
            console.log("添加商品", this.ruleForm);
          } else {
            console.log("修改商品-----", this.ruleForm);
            this.updateTbItem({
              id,
              title,
              image: JSON.stringify(image),
              sellPoint,
              price,
              cid,
              category,
              num,
              descs,
            });
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    async updateTbItem(params) {
      let res = await this.$api.updateTbItem(params);
      console.log("修改", res.data);
      if (res.data.status === 200) {
        this.$message({
          message: "恭喜你，修改成功",
          type: "success",
        });
        this.$router.push("/product/list");
      }
    },
    resetForm(formName) {
      if (this.title == "添加") {
        this.$refs[formName].resetFields();
        this.$refs.uploadImg.clear();
        // this.$refs.wangEditor.html = "";
        this.$refs.wangEditor.editor.clear();
      } else {
        console.log("编辑this.ruleForm----", this.ruleForm);
        console.log("编辑this.rowData", this.rowData);
        let rowData = JSON.parse(JSON.stringify(this.rowData));
        this.ruleForm = rowData;
        this.ruleForm.isShow = true;
        let imgs = rowData.image;
        let arr = JSON.parse(imgs);
        console.log("arr-----", arr);
        this.ruleForm.image = arr;
        this.fileList = [];
        arr.forEach((ele) => {
          this.fileList.push({ name: "", url: ele });
        });
        console.log("this.fileList-----", this.fileList);
        console.log("wangEditor------", this.$refs.wangEditor);
        this.$nextTick(() => {
          this.$refs.wangEditor.html = rowData.descs;
        });
      }
    },
    sendImg(val) {
      console.log("val--------", val);
      this.ruleForm.image.push(val);
    },
    sendWangEditor(val) {
      console.log("介绍商品描述", val);

      this.ruleForm.descs = val;
    },
  },
  mounted() {
    if (this.title == "编辑" || this.title === "详情") {
      // let rowData = JSON.parse(JSON.stringify(this.rowData));
      this.ruleForm = JSON.parse(JSON.stringify(this.rowData));
      this.ruleForm.isShow = true;
      let imgs = this.ruleForm.image;
      let arr = JSON.parse(imgs);
      console.log("arr-----", arr);
      this.ruleForm.image = arr;

      arr.forEach((ele) => {
        this.fileList.push({ name: "", url: ele });
      });
      console.log("this.fileList-----", this.fileList);
      console.log("wangEditor------", this.$refs.wangEditor);
      this.$nextTick(() => {
        this.$refs.wangEditor.html = this.rowData.descs;
      });
    }
  },
};
</script>

<style lang="less" scoped>
.nav {
  height: 600px;
  background: #fff;
  .title {
    background: skyblue;
    padding: 20px;
    color: #fff;
  }
  .tree {
    padding: 20px;
  }
}
.wrapper {
  //height: 800px;
  background: #fff;
  .my-title {
    background: #eee;
    padding: 14px;
    color: #333;
    font-weight: bold;
    // margin-bottom: 30px;
  }
  .demo-ruleForm {
    padding: 20px;
  }
}
</style>

<template>
  <div>
    <el-button @click="printHandle">打印</el-button>
    <!-- <div>当前页码{{ currentPage }}/{{ pageCount }}</div>
    <pdf
      src="/2_try.pdf"
      @num-pages="pageCount = $event"
      @page-loaded="currentPage = $event"
    ></pdf> -->
    <Pagination
      :total="total"
      :pageSize="pageSize"
      @CurrentChange="CurrentChange"
    ></Pagination>
    <pdf :src="src" :page="page" ref="myPdf"></pdf>
  </div>
</template>

<script>
import pdf from "vue-pdf";
import Pagination from "@/components/pagination/Pagination.vue";
var loadingTask = pdf.createLoadingTask("/2_try.pdf");
export default {
  components: {
    pdf,
    Pagination,
  },
  data() {
    return {
      currentPage: 0,
      pageCount: 0,
      src: loadingTask,
      numPages: undefined,
      page: 1,
      total: 1,
      pageSize: 1,
    };
  },
  mounted() {
    this.src.promise.then((pdf) => {
      this.numPages = pdf.numPages;
      this.total = pdf.numPages;
    });
  },
  methods: {
    CurrentChange(page) {
      this.page = page;
    },
    printHandle() {
      this.$refs.myPdf.print();
    },
  },
};
</script>

<style scoped>
/* .try2 {
  height: 80vh;
} */
</style>

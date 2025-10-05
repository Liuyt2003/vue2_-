const base={
    totalInfo:'/api/home/dataCount',
    orderinfo:'/api/home/orderinfo',
    format:'/api/home/format',
    projectList:"/api/goods/projectList",
    search:"/api/goods/search",
    deleteItemById:'/api/goods/deleteItemById',
selectItemCategoryByParentId:"/api/goods/itemCategory/selectItemCategoryByParentId",
uploadUrl:'/api/upload',
batchDelete:"/api/goods/batchDelete",
updateTbItem:"/api/goods/item/updateTbItem",
itemCategory:"/api/itemCategory",
insertItemCategory:"/api/itemCategory/insertItemCategory",
deleteContentCategoryById:"/api/content/deleteContentCategoryById",
updateCategory:"/api/itemCategory/updateCategory",
insertCategory:"/api/itemCategory/insertCategory",
orderList:"/api/order/list",
changeStatus:"/api/order/changeStatus",
collect:"/api/order/collect",
cancel:"/api/order/cancel",
getDetail:"/api/order/list/detail",

login:"/api/login",
permission:"/api/permission"

}
export const host='http://localhost:7788';
export const uploadUrl='/api/upload';
export default base

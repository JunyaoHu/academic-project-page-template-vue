<script setup>
import { ElTable } from 'element-plus/es/components/table/index.mjs'
import { ElTableColumn } from 'element-plus/es/components/table/index.mjs'
import 'element-plus/theme-chalk/el-table.css'
import { tableData } from './results'
const columns = {model:'Model',params:'Params',value_a:'Value A',value_b:'Value B'}
function sortValue(row, key) {
  return key === 'model' ? row[key] : parseFloat(row[key])
}
</script>
<template>
  <div>
    <el-table :data="tableData" stripe>
      <el-table-column v-for="(label,key) in columns" :key="key" :label="label" :prop="key"
        :sort-by="row => sortValue(row,key)" sortable min-width="110" />
    </el-table>
    <div class="caption">Illustrative data · Select a column to sort</div>
  </div>
</template>

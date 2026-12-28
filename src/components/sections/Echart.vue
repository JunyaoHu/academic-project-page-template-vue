<script setup>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { TooltipComponent, GridComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { tableData } from './results'

use([CanvasRenderer, BarChart, TooltipComponent, GridComponent, LegendComponent])
const option = {
  color: ['#205bf5', '#92baff'],
  tooltip: { trigger: 'axis' },
  legend: { bottom: 0 },
  grid: { left: 42, right: 12, top: 18, bottom: 60 },
  xAxis: { type: 'category', data: tableData.map(row => row.model) },
  yAxis: { type: 'value' },
  series: ['a','b'].map(key => ({
    type: 'bar', name: 'Value ' + key.toUpperCase(),
    itemStyle: { borderRadius: [5,5,0,0] },
    barMaxWidth: 42,
    data: tableData.map(row => Number(row['value_' + key]))
  }))
}
</script>
<template>
  <v-chart style="height:320px" :option="option" autoresize />
  <small>Illustrative data</small>
</template>

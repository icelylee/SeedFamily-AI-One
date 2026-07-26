<script setup lang="ts">
/**
 * 家庭仪表盘
 * 用途：展示统计卡片 + ECharts 可视化
 */
import { onMounted, ref } from 'vue';
import { dashboardOverviewApi } from '@/api/common';
import { useEcharts } from '@/hooks/useEcharts';

const counters = ref<Record<string, number>>({});
const pieRef = ref<HTMLElement | null>(null);
const barRef = ref<HTMLElement | null>(null);
const { setOption: setPie } = useEcharts(pieRef);
const { setOption: setBar } = useEcharts(barRef);

onMounted(async () => {
  const data = await dashboardOverviewApi();
  counters.value = data.counters;
  setPie({
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: ['35%', '65%'],
        data: data.practicePie,
      },
    ],
  });
  setBar({
    tooltip: { trigger: 'axis' },
    legend: { data: ['收入', '支出'] },
    xAxis: { type: 'category', data: data.wealthTrend.map((i) => i.date) },
    yAxis: { type: 'value' },
    series: [
      { name: '收入', type: 'bar', data: data.wealthTrend.map((i) => i.income) },
      { name: '支出', type: 'bar', data: data.wealthTrend.map((i) => i.expense) },
    ],
  });
});
</script>

<template>
  <div>
    <h2 class="page-title">家庭仪表盘</h2>
    <el-row :gutter="12">
      <el-col :span="4" v-for="(val, key) in counters" :key="key">
        <div class="page-card stat">
          <div class="label">{{ key }}</div>
          <div class="num">{{ val }}</div>
        </div>
      </el-col>
    </el-row>
    <el-row :gutter="12" style="margin-top: 12px">
      <el-col :span="12">
        <div class="page-card">
          <h3>实践分布</h3>
          <div ref="pieRef" style="height: 320px" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="page-card">
          <h3>近7日财富趋势</h3>
          <div ref="barRef" style="height: 320px" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.stat .label {
  color: #909399;
  font-size: 13px;
}
.stat .num {
  margin-top: 8px;
  font-size: 24px;
  font-weight: 700;
  color: #2f6f4e;
}
h3 {
  margin: 0 0 8px;
  font-size: 16px;
}
</style>

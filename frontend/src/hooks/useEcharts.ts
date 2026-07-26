import * as echarts from 'echarts';
import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';

/**
 * ECharts 初始化钩子
 * 用途：页面挂载时创建图表，卸载时销毁，避免内存泄漏
 */
export function useEcharts(elRef: Ref<HTMLElement | null>) {
  const chart = ref<echarts.ECharts | null>(null);

  function setOption(option: echarts.EChartsOption): void {
    if (!chart.value) return;
    chart.value.setOption(option, true);
  }

  function resize(): void {
    chart.value?.resize();
  }

  onMounted(() => {
    if (!elRef.value) return;
    chart.value = echarts.init(elRef.value);
    window.addEventListener('resize', resize);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize);
    chart.value?.dispose();
    chart.value = null;
  });

  return { chart, setOption, resize };
}

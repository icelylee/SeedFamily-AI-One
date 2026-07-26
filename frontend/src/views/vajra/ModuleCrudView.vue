<script setup lang="ts">
/**
 * 金刚体系通用 CRUD 页面骨架
 * 用途：四力量/种子四步骤/知识库/商业种子共用入口说明页
 */
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => String(route.meta.title || '业务模块'));
const moduleKey = computed(() => String(route.meta.module || ''));

const tips: Record<string, string> = {
  'four-power': '接口前缀 /api/four-power ，字段含 regretPower/relyPower/remedyPower/resolvePower',
  'seed-step': '接口前缀 /api/seed-steps ，四步骤：发心-方法-行动-复盘',
  knowledge: '接口前缀 /api/knowledge ，支持家庭知识沉淀',
  'business-seed': '接口前缀 /api/business-seeds ，记录商业种子投入与收获',
};
</script>

<template>
  <div class="page-card">
    <h2 class="page-title">{{ title }}</h2>
    <el-alert type="success" :closable="false" show-icon>
      <p>本页为可运行骨架页，后端 CRUD 已就绪。</p>
      <p>{{ tips[moduleKey] || '请查看 docs/接口调用说明.md' }}</p>
      <p>可参考「六时书」页面复制表单与表格交互。</p>
    </el-alert>
  </div>
</template>

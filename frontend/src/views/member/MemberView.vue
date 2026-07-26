<script setup lang="ts">
/**
 * 家庭成员管理页
 * 用途：查看成员列表（管理员可扩展新增）
 */
import { onMounted, ref } from 'vue';
import { membersApi } from '@/api/common';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const list = ref<Array<Record<string, unknown>>>([]);

onMounted(async () => {
  list.value = await membersApi();
});
</script>

<template>
  <div class="page-card">
    <h2 class="page-title">家庭成员</h2>
    <el-alert
      v-if="!userStore.familyId"
      type="warning"
      title="当前未绑定家庭，请先到「我的家庭」创建或加入"
      :closable="false"
      style="margin-bottom: 12px"
    />
    <el-table :data="list" stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="displayName" label="姓名" />
      <el-table-column prop="role" label="角色" width="100" />
      <el-table-column prop="ageGroup" label="年龄段" width="100" />
      <el-table-column prop="relation" label="关系" width="120" />
    </el-table>
  </div>
</template>

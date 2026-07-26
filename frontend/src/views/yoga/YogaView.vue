<script setup lang="ts">
/**
 * 妮古玛瑜伽 + 冥想打卡页面
 */
import { onMounted, reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { yogaApi } from '@/api/common';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const list = ref<Array<Record<string, unknown>>>([]);
const form = reactive({
  memberId: userStore.user?.memberId || 0,
  checkinDate: new Date().toISOString().slice(0, 10),
  practiceType: 'niguma_yoga',
  durationMinutes: 30,
  feeling: '',
  reviewLog: '',
});

async function load(): Promise<void> {
  const data = await yogaApi.list({ page: 1, pageSize: 50 });
  list.value = data.list as Array<Record<string, unknown>>;
}

async function create(): Promise<void> {
  await yogaApi.create({ ...form });
  ElMessage.success('打卡成功');
  form.feeling = '';
  form.reviewLog = '';
  await load();
}

onMounted(() => {
  void load();
});
</script>

<template>
  <el-row :gutter="12">
    <el-col :span="8">
      <div class="page-card">
        <h2 class="page-title">今日打卡</h2>
        <el-form label-width="90px">
          <el-form-item label="成员ID">
            <el-input-number v-model="form.memberId" :min="1" />
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="form.practiceType">
              <el-option label="妮古玛瑜伽" value="niguma_yoga" />
              <el-option label="冥想" value="meditation" />
            </el-select>
          </el-form-item>
          <el-form-item label="时长(分)">
            <el-input-number v-model="form.durationMinutes" :min="1" />
          </el-form-item>
          <el-form-item label="感受">
            <el-input v-model="form.feeling" />
          </el-form-item>
          <el-form-item label="复盘日志">
            <el-input v-model="form.reviewLog" type="textarea" :rows="4" />
          </el-form-item>
          <el-button type="primary" @click="create">提交打卡</el-button>
        </el-form>
      </div>
    </el-col>
    <el-col :span="16">
      <div class="page-card">
        <h2 class="page-title">打卡记录</h2>
        <el-table :data="list" stripe>
          <el-table-column prop="checkinDate" label="日期" width="120" />
          <el-table-column prop="practiceType" label="类型" width="140" />
          <el-table-column prop="durationMinutes" label="时长" width="90" />
          <el-table-column prop="feeling" label="感受" />
          <el-table-column prop="reviewLog" label="复盘" />
        </el-table>
      </div>
    </el-col>
  </el-row>
</template>

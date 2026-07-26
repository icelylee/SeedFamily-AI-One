<script setup lang="ts">
/**
 * 六时书页面骨架
 * 用途：演示完整 CRUD 交互（列表 + 新建）
 */
import { onMounted, reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { sixTimeApi } from '@/api/common';
import { useUserStore } from '@/stores/user';

interface SixTimeRow {
  id: number;
  recordDate: string;
  timeSlot: string;
  content: string;
  mood?: string;
}

const userStore = useUserStore();
const list = ref<SixTimeRow[]>([]);
const total = ref(0);
const dialogVisible = ref(false);
const form = reactive({
  memberId: userStore.user?.memberId || 0,
  recordDate: new Date().toISOString().slice(0, 10),
  timeSlot: 'morning',
  content: '',
  mood: '',
});

async function load(): Promise<void> {
  const data = await sixTimeApi.list({ page: 1, pageSize: 20 });
  list.value = data.list as SixTimeRow[];
  total.value = data.total;
}

async function create(): Promise<void> {
  if (!form.memberId) {
    ElMessage.warning('请先确保已加入家庭并拥有成员ID');
    return;
  }
  await sixTimeApi.create({ ...form });
  ElMessage.success('已保存');
  dialogVisible.value = false;
  await load();
}

onMounted(() => {
  void load();
});
</script>

<template>
  <div class="page-card">
    <div class="toolbar">
      <h2 class="page-title">六时书记录</h2>
      <el-button type="primary" @click="dialogVisible = true">新建记录</el-button>
    </div>
    <el-table :data="list" stripe>
      <el-table-column prop="recordDate" label="日期" width="120" />
      <el-table-column prop="timeSlot" label="时段" width="120" />
      <el-table-column prop="mood" label="情绪" width="100" />
      <el-table-column prop="content" label="内容" />
    </el-table>
    <div class="footer">共 {{ total }} 条</div>

    <el-dialog v-model="dialogVisible" title="新建六时书" width="520px">
      <el-form label-width="90px">
        <el-form-item label="成员ID">
          <el-input-number v-model="form.memberId" :min="1" />
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker v-model="form.recordDate" type="date" value-format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item label="时段">
          <el-select v-model="form.timeSlot">
            <el-option label="黎明" value="dawn" />
            <el-option label="上午" value="morning" />
            <el-option label="中午" value="noon" />
            <el-option label="下午" value="afternoon" />
            <el-option label="傍晚" value="evening" />
            <el-option label="夜晚" value="night" />
          </el-select>
        </el-form-item>
        <el-form-item label="情绪">
          <el-input v-model="form.mood" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" type="textarea" :rows="4" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="create">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer {
  margin-top: 12px;
  color: #909399;
}
</style>

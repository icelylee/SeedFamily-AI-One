<script setup lang="ts">
/**
 * 我的家庭页
 * 用途：查看已加入家庭、创建/加入家庭
 */
import { onMounted, reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import request from '@/utils/request';
import { familiesMineApi } from '@/api/common';
import { switchFamilyApi } from '@/api/auth';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const list = ref<Array<Record<string, unknown>>>([]);
const createForm = reactive({ name: '', description: '' });
const joinForm = reactive({ code: '' });

async function load(): Promise<void> {
  list.value = await familiesMineApi();
}

async function createFamily(): Promise<void> {
  await request.post('/families', createForm);
  ElMessage.success('家庭已创建');
  await load();
}

async function joinFamily(): Promise<void> {
  await request.post('/families/join', joinForm);
  ElMessage.success('已加入家庭');
  await load();
}

async function switchTo(familyId: number): Promise<void> {
  const res = await switchFamilyApi(familyId);
  userStore.setAuth(res.accessToken, res.user);
  ElMessage.success('已切换家庭上下文');
}

onMounted(() => {
  void load();
});
</script>

<template>
  <el-row :gutter="12">
    <el-col :span="14">
      <div class="page-card">
        <h2 class="page-title">我的家庭</h2>
        <el-table :data="list">
          <el-table-column prop="name" label="名称" />
          <el-table-column prop="code" label="邀请码" width="140" />
          <el-table-column prop="myRole" label="我的角色" width="100" />
          <el-table-column label="操作" width="140">
            <template #default="{ row }">
              <el-button size="small" @click="switchTo(Number(row.id))">切换</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-col>
    <el-col :span="10">
      <div class="page-card" style="margin-bottom: 12px">
        <h3>创建家庭</h3>
        <el-input v-model="createForm.name" placeholder="家庭名称" style="margin-bottom: 8px" />
        <el-input v-model="createForm.description" placeholder="简介" style="margin-bottom: 8px" />
        <el-button type="primary" @click="createFamily">创建</el-button>
      </div>
      <div class="page-card">
        <h3>邀请码加入</h3>
        <el-input v-model="joinForm.code" placeholder="家庭邀请码" style="margin-bottom: 8px" />
        <el-button type="success" @click="joinFamily">加入</el-button>
      </div>
    </el-col>
  </el-row>
</template>

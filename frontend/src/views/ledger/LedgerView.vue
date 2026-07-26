<script setup lang="ts">
/**
 * 综合台账页
 * 用途：财富/人际/亲子/学习四个模块快速入口
 */
import { reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { learningApi, parentingApi, relationshipApi, wealthApi } from '@/api/common';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const active = ref('wealth');
const memberId = ref(userStore.user?.memberId || 1);

const wealthForm = reactive({
  type: 'expense',
  category: '生活',
  amount: '0',
  title: '',
});

async function saveWealth(): Promise<void> {
  await wealthApi.create({
    memberId: memberId.value,
    recordDate: new Date().toISOString().slice(0, 10),
    ...wealthForm,
  });
  ElMessage.success('记账成功');
}

async function saveRelation(): Promise<void> {
  await relationshipApi.create({
    memberId: memberId.value,
    personName: '好友',
    relationType: '朋友',
    eventDate: new Date().toISOString().slice(0, 10),
    content: '今日一次有意义的互动',
  });
  ElMessage.success('人际记录已保存');
}

async function saveParenting(): Promise<void> {
  await parentingApi.create({
    parentMemberId: memberId.value,
    childMemberId: memberId.value,
    recordDate: new Date().toISOString().slice(0, 10),
    theme: '亲子陪伴',
    content: '一起阅读与对话',
  });
  ElMessage.success('亲子记录已保存');
}

async function saveLearning(): Promise<void> {
  await learningApi.create({
    memberId: memberId.value,
    recordDate: new Date().toISOString().slice(0, 10),
    subject: '能断金刚',
    durationMinutes: 40,
    content: '学习打卡',
    reflection: '持续精进',
  });
  ElMessage.success('学习打卡成功');
}
</script>

<template>
  <div class="page-card">
    <h2 class="page-title">综合台账</h2>
    <el-tabs v-model="active">
      <el-tab-pane label="财富记账" name="wealth">
        <el-form label-width="80px" style="max-width: 480px">
          <el-form-item label="类型">
            <el-select v-model="wealthForm.type">
              <el-option label="收入" value="income" />
              <el-option label="支出" value="expense" />
            </el-select>
          </el-form-item>
          <el-form-item label="分类">
            <el-input v-model="wealthForm.category" />
          </el-form-item>
          <el-form-item label="金额">
            <el-input v-model="wealthForm.amount" />
          </el-form-item>
          <el-form-item label="标题">
            <el-input v-model="wealthForm.title" />
          </el-form-item>
          <el-button type="primary" @click="saveWealth">保存</el-button>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="人际关系" name="relation">
        <el-button type="primary" @click="saveRelation">快速新增一条示例记录</el-button>
      </el-tab-pane>
      <el-tab-pane label="亲子记录" name="parenting">
        <el-button type="primary" @click="saveParenting">快速新增一条示例记录</el-button>
      </el-tab-pane>
      <el-tab-pane label="学习打卡" name="learning">
        <el-button type="primary" @click="saveLearning">快速新增一条示例记录</el-button>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

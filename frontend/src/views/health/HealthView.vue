<script setup lang="ts">
/**
 * 健康管理聚合页
 * 用途：膳食 / 睡眠 / 运动三个子模块入口与快速创建
 */
import { reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { dietApi, exerciseApi, sleepApi } from '@/api/common';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const active = ref('diet');
const memberId = ref(userStore.user?.memberId || 1);

const dietForm = reactive({
  mealType: 'breakfast',
  foodItems: '',
  calories: 0,
  waterMl: 200,
});

const sleepForm = reactive({
  bedtime: '',
  wakeTime: '',
  quality: 4,
});

const exerciseForm = reactive({
  exerciseType: '散步',
  durationMinutes: 30,
  intensity: 'medium',
  ageGroup: 'adult',
});

async function saveDiet(): Promise<void> {
  await dietApi.create({
    memberId: memberId.value,
    recordDate: new Date().toISOString().slice(0, 10),
    ...dietForm,
  });
  ElMessage.success('膳食已记录');
}

async function saveSleep(): Promise<void> {
  await sleepApi.create({
    memberId: memberId.value,
    sleepDate: new Date().toISOString().slice(0, 10),
    ...sleepForm,
  });
  ElMessage.success('睡眠已记录');
}

async function saveExercise(): Promise<void> {
  await exerciseApi.create({
    memberId: memberId.value,
    recordDate: new Date().toISOString().slice(0, 10),
    ...exerciseForm,
  });
  ElMessage.success('运动已打卡');
}
</script>

<template>
  <div class="page-card">
    <h2 class="page-title">全年龄段健康管理</h2>
    <el-alert
      type="info"
      :closable="false"
      title="覆盖成人/儿童/老人日常健康记录，不包含罕见病诊疗场景"
      style="margin-bottom: 12px"
    />
    <el-form inline>
      <el-form-item label="成员ID">
        <el-input-number v-model="memberId" :min="1" />
      </el-form-item>
    </el-form>
    <el-tabs v-model="active">
      <el-tab-pane label="膳食记录" name="diet">
        <el-form label-width="90px" style="max-width: 520px">
          <el-form-item label="餐次">
            <el-select v-model="dietForm.mealType">
              <el-option label="早餐" value="breakfast" />
              <el-option label="午餐" value="lunch" />
              <el-option label="晚餐" value="dinner" />
              <el-option label="加餐" value="snack" />
            </el-select>
          </el-form-item>
          <el-form-item label="食物">
            <el-input v-model="dietForm.foodItems" type="textarea" />
          </el-form-item>
          <el-form-item label="卡路里">
            <el-input-number v-model="dietForm.calories" :min="0" />
          </el-form-item>
          <el-form-item label="饮水ml">
            <el-input-number v-model="dietForm.waterMl" :min="0" />
          </el-form-item>
          <el-button type="primary" @click="saveDiet">保存膳食</el-button>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="睡眠追踪" name="sleep">
        <el-form label-width="90px" style="max-width: 520px">
          <el-form-item label="入睡">
            <el-date-picker v-model="sleepForm.bedtime" type="datetime" value-format="YYYY-MM-DDTHH:mm:ss" />
          </el-form-item>
          <el-form-item label="起床">
            <el-date-picker v-model="sleepForm.wakeTime" type="datetime" value-format="YYYY-MM-DDTHH:mm:ss" />
          </el-form-item>
          <el-form-item label="质量">
            <el-rate v-model="sleepForm.quality" />
          </el-form-item>
          <el-button type="primary" @click="saveSleep">保存睡眠</el-button>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="运动打卡" name="exercise">
        <el-form label-width="90px" style="max-width: 520px">
          <el-form-item label="类型">
            <el-input v-model="exerciseForm.exerciseType" />
          </el-form-item>
          <el-form-item label="时长">
            <el-input-number v-model="exerciseForm.durationMinutes" :min="1" />
          </el-form-item>
          <el-form-item label="强度">
            <el-select v-model="exerciseForm.intensity">
              <el-option label="低" value="low" />
              <el-option label="中" value="medium" />
              <el-option label="高" value="high" />
            </el-select>
          </el-form-item>
          <el-form-item label="年龄段">
            <el-select v-model="exerciseForm.ageGroup">
              <el-option label="儿童" value="child" />
              <el-option label="成人" value="adult" />
              <el-option label="老人" value="elder" />
            </el-select>
          </el-form-item>
          <el-button type="primary" @click="saveExercise">保存运动</el-button>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

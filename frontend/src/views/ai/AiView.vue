<script setup lang="ts">
/**
 * AI 核心页面
 * 用途：全局对话、生成家庭方案、查看每日复盘
 */
import { onMounted, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { aiChatApi, aiDailyReviewsApi, aiGeneratePlanApi } from '@/api/common';

interface ChatItem {
  role: 'user' | 'assistant';
  content: string;
}

const input = ref('');
const conversationId = ref<number | undefined>();
const messages = ref<ChatItem[]>([]);
const reviews = ref<Array<Record<string, unknown>>>([]);

async function send(): Promise<void> {
  if (!input.value.trim()) return;
  const text = input.value.trim();
  messages.value.push({ role: 'user', content: text });
  input.value = '';
  const res = await aiChatApi({ conversationId: conversationId.value, message: text });
  conversationId.value = res.conversationId;
  messages.value.push({ role: 'assistant', content: res.reply });
}

async function generatePlan(): Promise<void> {
  await aiGeneratePlanApi({ planType: 'weekly', focus: '健康+亲子+金刚实践' });
  ElMessage.success('家庭方案已生成，可在后端 family-plans 接口查看');
}

async function loadReviews(): Promise<void> {
  reviews.value = await aiDailyReviewsApi();
}

onMounted(() => {
  void loadReviews();
});
</script>

<template>
  <el-row :gutter="12">
    <el-col :span="14">
      <div class="page-card chat">
        <h2 class="page-title">全局对话助手</h2>
        <div class="messages">
          <div v-for="(m, idx) in messages" :key="idx" class="msg" :class="m.role">
            <strong>{{ m.role === 'user' ? '我' : 'AI' }}：</strong>
            <span>{{ m.content }}</span>
          </div>
        </div>
        <div class="composer">
          <el-input
            v-model="input"
            type="textarea"
            :rows="3"
            placeholder="问问家庭智慧管家..."
            @keydown.ctrl.enter="send"
          />
          <el-button type="primary" style="margin-top: 8px" @click="send">发送</el-button>
        </div>
      </div>
    </el-col>
    <el-col :span="10">
      <div class="page-card" style="margin-bottom: 12px">
        <h2 class="page-title">AI 家庭方案</h2>
        <el-button type="success" @click="generatePlan">生成个性化周方案</el-button>
      </div>
      <div class="page-card">
        <h2 class="page-title">每日自动复盘</h2>
        <el-empty v-if="!reviews.length" description="暂无复盘，晚上22:00定时任务会生成" />
        <el-timeline v-else>
          <el-timeline-item v-for="item in reviews" :key="String(item.id)" :timestamp="String(item.reviewDate)">
            {{ item.summary }}
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-col>
  </el-row>
</template>

<style scoped>
.chat {
  min-height: 620px;
  display: flex;
  flex-direction: column;
}
.messages {
  flex: 1;
  background: #f7faf8;
  border-radius: 8px;
  padding: 12px;
  overflow: auto;
  margin-bottom: 12px;
}
.msg {
  margin-bottom: 10px;
  line-height: 1.6;
}
.msg.user {
  color: #303133;
}
.msg.assistant {
  color: #2f6f4e;
}
</style>

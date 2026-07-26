<script setup lang="ts">
/**
 * 登录/注册页
 * 用途：获取 JWT，并可选创建家庭
 */
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { loginApi, registerApi } from '@/api/auth';
import { useUserStore } from '@/stores/user';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const mode = ref<'login' | 'register'>('login');

const form = reactive({
  username: '',
  password: '',
  nickname: '',
  familyName: '',
});

async function submit(): Promise<void> {
  if (!form.username || !form.password) {
    ElMessage.warning('请输入用户名和密码');
    return;
  }
  const result =
    mode.value === 'login'
      ? await loginApi({ username: form.username, password: form.password })
      : await registerApi({
          username: form.username,
          password: form.password,
          nickname: form.nickname || form.username,
          familyName: form.familyName || undefined,
        });
  userStore.setAuth(result.accessToken, result.user);
  ElMessage.success(mode.value === 'login' ? '登录成功' : '注册成功');
  const redirect = (route.query.redirect as string) || '/dashboard';
  await router.replace(redirect);
}
</script>

<template>
  <div class="login-page">
    <div class="panel">
      <h1>SeedFamily</h1>
      <p class="sub">种子家庭智慧管家</p>
      <el-form label-position="top" @submit.prevent>
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password placeholder="至少6位" />
        </el-form-item>
        <template v-if="mode === 'register'">
          <el-form-item label="昵称">
            <el-input v-model="form.nickname" placeholder="可选" />
          </el-form-item>
          <el-form-item label="家庭名称（注册即创建家庭）">
            <el-input v-model="form.familyName" placeholder="例如：种子之家" />
          </el-form-item>
        </template>
        <el-button type="primary" style="width: 100%" @click="submit">
          {{ mode === 'login' ? '登录' : '注册并进入' }}
        </el-button>
        <el-button text style="width: 100%; margin-top: 8px" @click="mode = mode === 'login' ? 'register' : 'login'">
          {{ mode === 'login' ? '没有账号？去注册' : '已有账号？去登录' }}
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 20% 20%, #d9efe3 0, transparent 40%),
    radial-gradient(circle at 80% 0%, #e8f1ff 0, transparent 35%),
    linear-gradient(160deg, #f7faf8, #eef3f0);
}
.panel {
  width: 400px;
  background: rgba(255, 255, 255, 0.92);
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(31, 59, 44, 0.12);
}
h1 {
  margin: 0;
  color: #2f6f4e;
  font-size: 28px;
}
.sub {
  margin: 6px 0 20px;
  color: #6b7c72;
}
</style>

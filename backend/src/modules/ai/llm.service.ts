import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

/**
 * 大模型消息结构（OpenAI 兼容）
 */
export interface LlmMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LlmChatResult {
  content: string;
  model: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
}

/**
 * 统一大模型调用封装
 * 用途：屏蔽第三方 LLM 差异，业务层只依赖本服务
 * 配置：LLM_BASE_URL / LLM_API_KEY / LLM_MODEL
 */
@Injectable()
export class LlmService {
  private readonly logger = new Logger(LlmService.name);
  private readonly http: AxiosInstance;
  private readonly model: string;

  constructor(private readonly config: ConfigService) {
    const baseURL = this.config.get<string>('LLM_BASE_URL', 'https://api.openai.com/v1');
    const apiKey = this.config.get<string>('LLM_API_KEY', '');
    const timeout = this.config.get<number>('LLM_TIMEOUT_MS', 60000);
    this.model = this.config.get<string>('LLM_MODEL', 'gpt-4o-mini');

    this.http = axios.create({
      baseURL,
      timeout,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * 聊天补全
   * 用途：全局对话、每日复盘、家庭方案生成
   */
  async chat(messages: LlmMessage[], temperature = 0.7): Promise<LlmChatResult> {
    const apiKey = this.config.get<string>('LLM_API_KEY', '');
    if (!apiKey || apiKey.startsWith('sk-your')) {
      // 未配置真实 Key 时返回本地模拟，保证本地可演示跑通
      const lastUser = [...messages].reverse().find((m) => m.role === 'user');
      return {
        content: `【本地模拟回复】已收到：${lastUser?.content?.slice(0, 200) || ''}。请在 .env 配置 LLM_API_KEY 以启用真实大模型。`,
        model: 'mock-local',
      };
    }

    try {
      const { data } = await this.http.post<{
        choices: Array<{ message: { content: string } }>;
        model: string;
        usage?: {
          prompt_tokens?: number;
          completion_tokens?: number;
          total_tokens?: number;
        };
      }>('/chat/completions', {
        model: this.model,
        messages,
        temperature,
      });

      const content = data.choices?.[0]?.message?.content || '';
      return {
        content,
        model: data.model || this.model,
        usage: {
          promptTokens: data.usage?.prompt_tokens,
          completionTokens: data.usage?.completion_tokens,
          totalTokens: data.usage?.total_tokens,
        },
      };
    } catch (error) {
      const msg = error instanceof Error ? error.message : '未知错误';
      this.logger.error(`LLM 调用失败: ${msg}`);
      throw new ServiceUnavailableException(`大模型服务暂不可用: ${msg}`);
    }
  }
}

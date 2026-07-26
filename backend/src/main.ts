import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

/**
 * 应用启动入口
 * 用途：初始化全局管道、过滤器、拦截器与 CORS
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const prefix = config.get<string>('APP_PREFIX', 'api');
  app.setGlobalPrefix(prefix);

  // 参数校验：白名单 + 自动转换
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      // 更新接口允许缺省字段
      skipMissingProperties: false,
    }),
  );

  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  // 本地前后端分离开发跨域
  app.enableCors({
    origin: true,
    credentials: true,
  });

  const port = config.get<number>('APP_PORT', 3000);
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`SeedFamily Backend running at http://127.0.0.1:${port}/${prefix}`);
}

void bootstrap();

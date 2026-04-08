import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import helmet from 'helmet';
import { ConsoleLogger } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import compression from 'compression';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule,{
    logger: new ConsoleLogger({
      prefix: "ApiGateway",
      logLevels: ['error', 'warn', 'log']
    })
  });
  app.use(helmet())
  app.use(cookieParser())
  app.use(compression())
  app.enableCors()
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

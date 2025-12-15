import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import * as compression from 'compression';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Security
  app.use(helmet());
  app.use(compression());

  // CORS
  app.enableCors({
    origin: configService.get('NODE_ENV') === 'production' 
      ? configService.get('FRONTEND_URL', '') 
      : true,
    credentials: true,
  });

  // Global prefix
  const apiPrefix = configService.get('API_PREFIX', '/api/v1');
  app.setGlobalPrefix(apiPrefix);

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global interceptors and filters
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  // Swagger documentation
  if (configService.get('NODE_ENV') !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Student Management System API')
      .setDescription('Comprehensive API for managing students, courses, attendance, and more')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('Authentication', 'User authentication and authorization')
      .addTag('Users', 'User management endpoints')
      .addTag('Departments', 'Department management')
      .addTag('Courses', 'Course management')
      .addTag('Subjects', 'Subject management')
      .addTag('Timetable', 'Schedule management')
      .addTag('Attendance', 'Attendance tracking')
      .addTag('Marks', 'Grades and marks')
      .addTag('Assignments', 'Assignment management')
      .addTag('Notices', 'Notice board')
      .addTag('Events', 'Event management')
      .addTag('Fees', 'Fee management')
      .addTag('Notes', 'Study materials')
      .addTag('Support', 'Support ticket system')
      .addTag('Audit', 'Audit logs')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(`${apiPrefix}/docs`, app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }

  const port = configService.get('API_PORT', 3000);
  await app.listen(port);
  
  console.log(`🚀 Student Management API is running on: http://localhost:${port}${apiPrefix}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}${apiPrefix}/docs`);
}

bootstrap();

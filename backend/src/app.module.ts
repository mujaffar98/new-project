import { ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';

// Database
import { PrismaModule } from './prisma/prisma.module';

// Core Modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { CoursesModule } from './modules/courses/courses.module';
import { SubjectsModule } from './modules/subjects/subjects.module';
import { TimetableModule } from './modules/timetable/timetable.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { MarksModule } from './modules/marks/marks.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { NoticesModule } from './modules/notices/notices.module';
import { EventsModule } from './modules/events/events.module';
import { FeesModule } from './modules/fees/fees.module';
import { NotesModule } from './modules/notes/notes.module';
import { SupportTicketsModule } from './modules/support-tickets/support-tickets.module';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module';

// Guards
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: undefined, // Add Joi validation schema if needed
    }),

    // Rate Limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => [
        {
          name: 'short',
          ttl: parseInt(configService.get('RATE_LIMIT_TTL', '15')) * 1000,
          limit: parseInt(configService.get('RATE_LIMIT_LIMIT', '100')),
        },
      ],
    }),

    // Event Emitter for audit logging
    EventEmitterModule.forRoot(),

    // Database
    PrismaModule,

    // Application Modules
    AuthModule,
    UsersModule,
    DepartmentsModule,
    CoursesModule,
    SubjectsModule,
    TimetableModule,
    AttendanceModule,
    MarksModule,
    AssignmentsModule,
    NoticesModule,
    EventsModule,
    FeesModule,
    NotesModule,
    SupportTicketsModule,
    AuditLogsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}

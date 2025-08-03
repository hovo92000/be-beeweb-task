import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { WorkspacesModule } from './workspaces/workspaces.module';
import { User } from './entities/user.entity';
import { Workspace } from './entities/workspace.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [User, Workspace],
      synchronize: true, // turn off in prod
    }),
    AuthModule,
    UsersModule,
    WorkspacesModule,
  ],
})
export class AppModule {}
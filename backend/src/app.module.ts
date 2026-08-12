import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
   MongooseModule.forRoot(
   process.env.MONGODB_URI as string,
),
    TasksModule,
  ],
})
export class AppModule {}
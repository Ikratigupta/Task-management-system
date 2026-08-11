import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TaskDocument = HydratedDocument<Task>;

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({
    enum: ['To Do', 'Doing', 'Completed', 'On Hold'],
    default: 'To Do',
  })
  status: string;

  @Prop({
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium',
  })
  priority: string;

  @Prop({ default: '' })
  dueDate: string;

  @Prop({ default: '' })
  member: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
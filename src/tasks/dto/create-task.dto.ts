import { IsString, IsUUID, IsOptional, IsBoolean } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsUUID()
  projectId: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}

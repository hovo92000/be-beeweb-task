import { IsNotEmpty, Matches } from 'class-validator';

export class CreateWorkspaceDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @Matches(/^[a-z0-9\-]+$/, { message: 'Slug must be lowercase alphanumeric or hyphens' })
  slug: string;
}
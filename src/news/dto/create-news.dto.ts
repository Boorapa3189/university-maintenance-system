import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';

export class CreateNewsDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    content: string;

    @IsString()
    @IsOptional()
    type?: string;

    @IsString()
    @IsOptional()
    author?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
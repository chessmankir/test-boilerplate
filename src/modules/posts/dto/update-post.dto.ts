import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdatePostDto {
    @ApiPropertyOptional({
        example: 'Обнолвение поста',
        description: 'Обновлённое название поста',
    })
    @IsOptional()
    @IsString()
    @MinLength(3)
    title?: string;

    @ApiPropertyOptional({
        example: 'Длинный обновленный текст',
        description: 'Обновлённый текст поста',
    })
    @IsOptional()
    @IsString()
    @MinLength(10)
    text?: string;
}

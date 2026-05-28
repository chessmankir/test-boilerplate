import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

import { IsValidCommentText } from '../validators/comment-text.validator';

export class UpdateCommentDto {
    @ApiPropertyOptional({
        example: 1,
        description: 'ID поста',
    })
    @IsOptional()
    @IsInt()
    postId?: number;

    @ApiPropertyOptional({
        example: 'Очень хороший комментарий с подробным отзывом',
        description: 'Текст комментария',
    })
    @IsOptional()
    @IsString()
    @IsValidCommentText()
    text?: string;

    @ApiPropertyOptional({
        example: 5,
        description: 'Оценка от 1 до 5',
    })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    rating?: number;

    @ApiPropertyOptional({
        example: 'Валера',
        description: 'Автор комментария',
    })
    @IsOptional()
    @IsString()
    author?: string;
}

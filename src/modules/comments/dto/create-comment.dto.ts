import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';

import { IsValidCommentText } from '../validators/comment-text.validator';

export class CreateCommentDto {
    @ApiProperty({
        example: 1,
        description: 'ID поста',
    })
    @IsInt()
    postId: number;

    @ApiProperty({
        example: 'Очень хороший комментарий с подробным отзывом',
        description: 'Текст комментария. Для оценок 2-4 обязателен минимум 10 символов',
        required: false,
    })
    @IsOptional()
    @IsString()
    @IsValidCommentText()
    text?: string;

    @ApiProperty({
        example: 5,
        description: 'Оценка от 1 до 5',
    })
    @IsInt()
    @Min(1)
    @Max(5)
    rating: number;

    @ApiProperty({
        example: 'Валерия',
        description: 'Автор комментария',
    })
    @IsString()
    @IsNotEmpty()
    author: string;
}

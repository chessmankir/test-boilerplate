import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';
import { IsValidCommentText } from '../validators/comment-text.validator';

export class CreateCommentDto {
    @IsInt()
    postId: number;

    @IsOptional()
    @IsString()
    @IsValidCommentText()
    text?: string;

    @IsInt()
    @Min(1)
    @Max(5)
    rating: number;

    @IsString()
    @IsNotEmpty()
    author: string;
}

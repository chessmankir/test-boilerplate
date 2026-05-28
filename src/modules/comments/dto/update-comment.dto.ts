import { IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';
import { IsValidCommentText } from '../validators/comment-text.validator';

export class UpdateCommentDto {
    @IsOptional()
    @IsInt()
    postId?: number;

    @IsOptional()
    @IsString()
    @IsValidCommentText()
    text?: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    rating?: number;

    @IsOptional()
    @IsString()
    author?: string;
}

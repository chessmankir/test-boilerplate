import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreatePostDto {
    @ApiProperty({
        example: 'Обсуждение книг',
        description: 'Название поста',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    title: string;

    @ApiProperty({
        example: 'Сегодня собираемся обсуждать книни в  18:00',
        description: 'Текст поста',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    text: string;
}

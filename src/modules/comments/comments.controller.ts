import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './comments.model';

@ApiTags('Comments')
@Controller('api/comments')
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) {}

    @ApiOperation({ summary: 'Создать комментарий' })
    @ApiBody({ type: CreateCommentDto })
    @ApiResponse({ status: 201, description: 'Комментарий создан' })
    @Post()
    public async create(@Body() dto: CreateCommentDto): Promise<Comment> {
        return this.commentsService.create(dto);
    }

    @ApiOperation({ summary: 'Получить все комментарии' })
    @ApiResponse({ status: 200, description: 'Список комментариев' })
    @Get()
    public async findAll(): Promise<Comment[]> {
        return this.commentsService.findAll();
    }

    @ApiOperation({ summary: 'Получить комментарии по ID поста' })
    @ApiParam({ name: 'postId', example: 1 })
    @ApiResponse({ status: 200, description: 'Комментарии поста' })
    @Get('post/:postId')
    public async findAllByPostID(@Param('postId') postId: string): Promise<Comment[]> {
        return this.commentsService.findAllByPostID(Number(postId));
    }

    @ApiOperation({ summary: 'Получить комментарий по ID' })
    @ApiParam({ name: 'id', example: '665f1e7a2c4a8b0012345678' })
    @ApiResponse({ status: 200, description: 'Комментарий найден' })
    @ApiResponse({ status: 404, description: 'Комментарий не найден' })
    @Get(':id')
    public async findOne(@Param('id') id: string): Promise<Comment> {
        return this.commentsService.findOne(id);
    }

    @ApiOperation({ summary: 'Обновить комментарий' })
    @ApiParam({ name: 'id', example: '665f1e7a2c4a8b0012345678' })
    @ApiBody({ type: UpdateCommentDto })
    @ApiResponse({ status: 200, description: 'Комментарий обновлён' })
    @ApiResponse({ status: 404, description: 'Комментарий не найден' })
    @Put(':id')
    public async update(@Param('id') id: string, @Body() dto: UpdateCommentDto): Promise<Comment> {
        return this.commentsService.update(id, dto);
    }

    @ApiOperation({ summary: 'Удалить комментарий' })
    @ApiParam({ name: 'id', example: '665f1e7a2c4a8b0012345678' })
    @ApiResponse({ status: 200, description: 'Комментарий удалён' })
    @ApiResponse({ status: 404, description: 'Комментарий не найден' })
    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        return this.commentsService.delete(id);
    }
}

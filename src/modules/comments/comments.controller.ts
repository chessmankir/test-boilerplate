import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './comments.model';

@Controller('api/comments')
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) {}

    @Post()
    public async create(@Body() dto: CreateCommentDto): Promise<Comment> {
        return this.commentsService.create(dto);
    }

    @Get()
    public async findAll(): Promise<Comment[]> {
        return this.commentsService.findAll();
    }

    @Get('post/:postId')
    public async findAllByPostID(@Param('postId') postId: string): Promise<Comment[]> {
        return this.commentsService.findAllByPostID(Number(postId));
    }

    @Get(':id')
    public async findOne(@Param('id') id: string): Promise<Comment> {
        return this.commentsService.findOne(id);
    }

    @Put(':id')
    public async update(@Param('id') id: string, @Body() dto: UpdateCommentDto): Promise<Comment> {
        return this.commentsService.update(id, dto);
    }

    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        return this.commentsService.delete(id);
    }
}

import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { Post as PostModel } from './posts.model';
import { UpdatePostDto } from './dto/update-post.dto';

@ApiTags('Posts')
@Controller('api/posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @ApiOperation({ summary: 'Создать пост' })
    @ApiBody({ type: CreatePostDto })
    @ApiResponse({ status: 201, description: 'Пост создан' })
    @Post()
    public async create(@Body() dto: CreatePostDto): Promise<PostModel> {
        return this.postsService.create(dto);
    }

    @ApiOperation({ summary: 'Получить все посты' })
    @ApiResponse({ status: 200, description: 'Список постов' })
    @Get()
    public async findAll(): Promise<PostModel[]> {
        return this.postsService.findAll();
    }

    @ApiOperation({ summary: 'Получить пост по ID' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Пост найден' })
    @ApiResponse({ status: 404, description: 'Пост не найден' })
    @Get(':id')
    public async findOne(@Param('id') id: string): Promise<PostModel> {
        return this.postsService.findOne(Number(id));
    }

    @ApiOperation({ summary: 'Обновить пост' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiBody({ type: UpdatePostDto })
    @ApiResponse({ status: 200, description: 'Пост обновлён' })
    @ApiResponse({ status: 404, description: 'Пост не найден' })
    @Put(':id')
    public async update(@Param('id') id: string, @Body() dto: UpdatePostDto): Promise<PostModel> {
        return this.postsService.update(Number(id), dto);
    }

    @ApiOperation({ summary: 'Удалить пост' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Пост удалён' })
    @ApiResponse({ status: 404, description: 'Пост не найден' })
    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        return this.postsService.delete(Number(id));
    }
}

import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { Post as PostModel } from './posts.model';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('api/posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @Post()
    public async create(@Body() dto: CreatePostDto): Promise<PostModel> {
        return this.postsService.create(dto);
    }

    @Get()
    public async findAll(): Promise<PostModel[]> {
        return this.postsService.findAll();
    }

    @Get(':id')
    public async findOne(@Param('id') id: string): Promise<PostModel> {
        return this.postsService.findOne(Number(id));
    }

    @Put(':id')
    public async update(
        @Param('id') id: string,
        @Body() dto: UpdatePostDto,
    ): Promise<PostModel> {
        return this.postsService.update(Number(id), dto);
    }

    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        return this.postsService.delete(Number(id));
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Post } from './posts.model';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsRepository {
    constructor(
        @InjectRepository(Post)
        private readonly postModel: Repository<Post>
    ) {}

    public async createPost(dto: CreatePostDto): Promise<Post> {
        const post = this.postModel.create(dto);
        return this.postModel.save(post);
    }

    public async findAll(): Promise<Post[]> {
        return this.postModel.find();
    }

    public async findOne(id: number): Promise<Post> {
        const post = await this.postModel.findOne({ where: { id } });

        if (!post) {
            throw new NotFoundException('Post not found');
        }

        return post;
    }

    public async updatePost(id: number, dto: UpdatePostDto): Promise<Post> {
        const post = await this.findOne(id);
        Object.assign(post, dto);
        return this.postModel.save(post);
    }

    public async deletePost(id: number): Promise<void> {
        const post = await this.findOne(id);
        await this.postModel.remove(post);
    }
}

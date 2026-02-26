import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { News, NewsDocument } from './news.schema';
import { CreateNewsDto } from './dto/create-news.dto';

@Injectable()
export class NewsService {
    constructor(@InjectModel(News.name) private newsModel: Model<NewsDocument>) { }

    async create(createNewsDto: CreateNewsDto): Promise<News> {
        const createdNews = new this.newsModel(createNewsDto);
        return createdNews.save();
    }

    async findAll(): Promise<News[]> {
        // ดึงข่าวทั้งหมด เรียงจากใหม่ไปเก่า (createdAt: -1)
        return this.newsModel.find().sort({ createdAt: -1 }).exec();
    }

    async findOne(id: string): Promise<News> {
        const news = await this.newsModel.findById(id).exec();
        if (!news) {
            throw new NotFoundException(`ไม่พบข่าวสารรหัส ${id}`);
        }
        return news;
    }

    async update(id: string, updateData: Partial<CreateNewsDto>): Promise<News> {
        const updatedNews = await this.newsModel
            .findByIdAndUpdate(id, updateData, { new: true })
            .exec();
        if (!updatedNews) {
            throw new NotFoundException(`ไม่พบข่าวสารรหัส ${id}`);
        }
        return updatedNews;
    }

    async remove(id: string): Promise<any> {
        const deletedNews = await this.newsModel.findByIdAndDelete(id).exec();
        if (!deletedNews) {
            throw new NotFoundException(`ไม่พบข่าวสารรหัส ${id}`);
        }
        return { message: 'ลบข่าวสารเรียบร้อยแล้ว' };
    }
}
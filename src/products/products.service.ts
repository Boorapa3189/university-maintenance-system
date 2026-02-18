import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import type { Express } from 'express';
import { promises as fs } from 'fs'; // ✅ เพิ่มสำหรับลบไฟล์

// ✅ สร้างฟังก์ชันลบไฟล์แบบปลอดภัย
async function safeUnlinkByRelativePath(filePath: string) {
  try {
    await fs.unlink(filePath);
  } catch (err) {
    // ถ้าไฟล์ไม่มี ไม่ต้อง throw error
  }
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) { }

  private toPublicImagePath(filePath: string): string {
    const normalized = filePath.replace(/\\/g, '/');
    return normalized
      .replace(/^\.?\/?uploads\//, '')
      .replace(/^uploads\//, '');
  }

  private toDiskPathFromImageUrl(imageUrl: string): string {
    const uploadRoot = (process.env.UPLOAD_DEST || './uploads').replace(/\\/g, '/');
    const normalizedRoot = uploadRoot.replace(/^\.\/+/, '').replace(/\/+$/, '');
    return `${normalizedRoot}/${imageUrl}`;
  }

  // --- Create ---
  async create(createProductDto: CreateProductDto, file?: Express.Multer.File): Promise<Product> {
    return this.createWithFile(createProductDto, file);
  }

  async findAll(query: {
    keyword?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: 'price_asc' | 'price_desc' | 'newest';
  } = {}): Promise<Product[]> {
    const filter: any = {};

    if (query.keyword?.trim()) {
      filter.name = { $regex: query.keyword.trim(), $options: 'i' };
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      filter.price = {};
      if (query.minPrice !== undefined) filter.price.$gte = query.minPrice;
      if (query.maxPrice !== undefined) filter.price.$lte = query.maxPrice;
    }

    let sort: any = { createdAt: -1 };
    if (query.sort === 'price_asc') sort = { price: 1 };
    if (query.sort === 'price_desc') sort = { price: -1 };
    if (query.sort === 'newest') sort = { createdAt: -1 };

    return this.productModel.find(filter).sort(sort).exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const updatedProduct = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();

    if (!updatedProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return updatedProduct;
  }

  // ✅ Update รองรับไฟล์
  async updateWithFile(
    id: string,
    dto: UpdateProductDto,
    file?: Express.Multer.File,
    removeImage: boolean = false,
  ): Promise<Product> {
    const existing = await this.productModel.findById(id).exec();
    if (!existing) throw new NotFoundException(`Product with ID ${id} not found`);

    const newDiskPath = file?.path?.replace(/\\/g, '/');
    const newImageUrl = newDiskPath ? this.toPublicImagePath(newDiskPath) : undefined;

    const shouldDeleteOld = (removeImage || !!newImageUrl) && !!existing.imageUrl;

    const $set: any = { ...dto };
    const $unset: any = {};

    if (newImageUrl) {
      $set.imageUrl = newImageUrl;
    } else if (removeImage) {
      $unset.imageUrl = '';
    }

    try {
      if (shouldDeleteOld) {
        const oldDisk = this.toDiskPathFromImageUrl(existing.imageUrl);
        await safeUnlinkByRelativePath(oldDisk);
      }

      const updated = await this.productModel
        .findByIdAndUpdate(
          id,
          Object.keys($unset).length ? { $set, $unset } : { $set },
          { new: true },
        )
        .exec();

      if (!updated) throw new NotFoundException(`Product with ID ${id} not found`);
      return updated;
    } catch (err) {
      if (newDiskPath) await safeUnlinkByRelativePath(newDiskPath);
      throw new InternalServerErrorException('Update product failed');
    }
  }

  async createWithFile(dto: CreateProductDto, file?: Express.Multer.File) {
    const diskPath = file?.path?.replace(/\\/g, '/');
    const imageUrl = diskPath ? this.toPublicImagePath(diskPath) : undefined;

    try {
      return await this.productModel.create({
        ...dto,
        ...(imageUrl ? { imageUrl } : {}),
      });
    } catch (err) {
      if (diskPath) await safeUnlinkByRelativePath(diskPath);
      throw new InternalServerErrorException('Create product failed');
    }
  }

  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();

    if (!deletedProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    if (deletedProduct.imageUrl) {
      const diskPath = this.toDiskPathFromImageUrl(deletedProduct.imageUrl);
      await safeUnlinkByRelativePath(diskPath);
    }

    return deletedProduct;
  }
}
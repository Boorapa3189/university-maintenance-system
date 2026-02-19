// src/products/products.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsService } from './maintenance.service';
import { ProductsController } from './maintenance.controller';
import { Product, ProductSchema } from './entities/maintenance.entity';
import { MulterModule } from '@nestjs/platform-express';
import { multerConfigFactory } from '../utils/multer.config';
import { PRODUCT_STORAGE_FOLDER, PRODUCT_IMAGE } from './maintenance.constants';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Product.name, schema: ProductSchema },
    ]),

    MulterModule.registerAsync({
      useFactory: () =>
        multerConfigFactory(PRODUCT_STORAGE_FOLDER, {
          maxSize: PRODUCT_IMAGE.MAX_SIZE,
          allowedMimeTypes: PRODUCT_IMAGE.ALLOWED_MIME_TYPES,
        }),
    }),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule { }


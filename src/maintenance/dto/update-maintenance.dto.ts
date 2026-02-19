import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-maintenance.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) { }

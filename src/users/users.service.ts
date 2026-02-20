import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './users.schema';

@Injectable()
export class UsersService {

    constructor(
        @InjectModel(User.name)
        private model: Model<User>,
    ) { }

    async findByEmail(email: string) {
        return this.model.findOne({ email });
    }

    async create(user) {
        return this.model.create(user);
    }
    async register(data) {
        return this.model.create(data);
    }
}

import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) { }
    async createUsers(registerUserBody: RegisterUserDto) {
        try {
            return await this.userModel.create({
                ...registerUserBody,
                fname: registerUserBody.fname,
                lname: registerUserBody.lname,
                email: registerUserBody.email,
                password: registerUserBody.password,
            });
        } catch (err) {
            console.error('Error creating user:', err);
            if (err.code === 11000) {
                throw new ConflictException('Email already exists');
            }
        }

    }
}

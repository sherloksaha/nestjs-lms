import { Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';

@Injectable()
export class UsersService {

    createUsers(registerUserBody: RegisterUserDto) {
        return { message: 'User created successfully' };
    }
}

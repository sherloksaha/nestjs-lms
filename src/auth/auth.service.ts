import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) { }
    async registerUser(registerUserBody: RegisterUserDto) {
        const hash = await bcrypt.hash(registerUserBody.password, 10);
        const user = await this.usersService.createUsers({ ...registerUserBody, password: hash });
        if (!user) {
            throw new Error('Failed to create user');
        }
        //    console.log('Created user:', user);
        const payload = { sub: user._id };
        const token = await this.jwtService.signAsync(payload);
        return { access_token: token }
    }
}

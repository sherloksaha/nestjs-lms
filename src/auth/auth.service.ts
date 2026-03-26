import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}
    async registerUser(registerUserBody: RegisterUserDto){
       const hash = await bcrypt.hash(registerUserBody.password, 10);

       return this.usersService.createUsers({...registerUserBody, password: hash});
    }
}

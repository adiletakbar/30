import { Controller, Post,Body,Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

@Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(CreateUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Body('id') id: string) {
    return this.usersService.findOne(+id);
  }

}

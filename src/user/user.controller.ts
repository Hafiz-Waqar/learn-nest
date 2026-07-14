import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Alex Doe' },
  { id: 3, name: 'Jane Doe' },
  { id: 4, name: 'John Doe' },
  { id: 5, name: 'Alex Doe' },
  { id: 6, name: 'Jane Doe' },
  { id: 7, name: 'John Doe' },
  { id: 8, name: 'Alex Doe' },
  { id: 9, name: 'Jane Doe' },
];

@Controller('user')
export class UserController {
  @Get()
  getUsers(@Query('name') name?: string) {
    if (!name) {
      return users;
    }

    return users.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    );
  }
  @Get(':id')
  getUserById(@Param('id') id: string) {
    const user = users.find((user) => user.id === parseInt(id));
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    const user = {
      id: users.length + 1,
      ...createUserDto,
    };
    users.push(user);
    return {
      data: user,
      message: 'User created successfully',
    };
  }
  @Put(':id')
  updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const user = users.find((user) => user.id === parseInt(id));
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const updatedUser = {
      ...user,
      ...updateUserDto,
    };
    users[users.indexOf(user)] = updatedUser;
    return {
      data: user,
      message: 'User updated successfully',
    };
  }
}

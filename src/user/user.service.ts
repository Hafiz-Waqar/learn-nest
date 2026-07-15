import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UserService {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: '123456',
    },
    {
      id: 2,
      name: 'Raj',
      email: 'raj.kumar@example.com',
      password: '123456',
    },
  ];

  findAll(name?: string): User[] {
    if (name) {
      return this.users.filter((user) =>
        user.name.toLowerCase().includes(name.toLowerCase()),
      );
    }
    return this.users;
  }

  findOneUser(id: number): User {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  createUser(dto: CreateUserDto): User {
    const user: User = {
      id: this.getNextId(),
      name: dto.name,
      email: dto.email,
      password: dto.password,
    };
    this.users.push(user);
    return user;
  }

  updateUser(id: number, dto: UpdateUserDto): User {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found');
    }
    const updatedUser = { ...this.users[index], ...dto };
    this.users[index] = updatedUser;
    return updatedUser;
  }

  deleteUser(id: number): User {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found');
    }
    const [deletedUser] = this.users.splice(index, 1);
    return deletedUser;
  }

  private getNextId(): number {
    return this.users.length > 0
      ? Math.max(...this.users.map((user) => user.id)) + 1
      : 1;
  }
}

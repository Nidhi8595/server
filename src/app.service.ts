import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return { message: 'DevTinder Backend is running ✅' };
  }
}

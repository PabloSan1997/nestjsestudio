import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    CatsModule,
    TypeOrmModule.forRoot({
      type:'postgres',
      url:'postgresql://pablo:hola123@localhost:5432/ejemplos',
      synchronize:true,
      autoLoadEntities:true,
      entities:[]
    })
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}

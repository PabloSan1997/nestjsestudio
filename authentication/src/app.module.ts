import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatosModule } from './datos/datos.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import 'dotenv/config';


@Module({
  imports: [DatosModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.URL_DB,
      synchronize: true,
      autoLoadEntities: true,
      entities: []
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

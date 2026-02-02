import { Module } from '@nestjs/common';
import { SongsController } from './songs.controller';
import { SongsService } from './songs.service';
import { connection } from '../common/constants/connection';

@Module({
  controllers: [SongsController],
  providers: [
    // {
    //   useClass:SongsService,
    //   provide: SongsService   // sintaxis alterna
    // }
    SongsService,
    {
      provide: 'CONNECTION',
      useValue: connection
    }
  ],
})
export class SongsModule {}

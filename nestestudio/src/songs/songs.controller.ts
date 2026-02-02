import { Body, Controller, Delete, Get, HttpException, HttpStatus, Inject, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song-dto';
import type { Connection } from '../common/constants/connection';

@Controller('songs')
export class SongsController {

    constructor(private songsService: SongsService, @Inject('CONNECTION') connection: Connection) { 
       console.log(`Connection string ${connection.CONNECTION_STRING}`)
    }

    @Get()
    findAll() {
        try {
            return this.songsService.findAll();
        } catch (error) {
            throw new HttpException('server error', HttpStatus.BAD_REQUEST, {
                cause: error
            });
        }
    }

    @Get(':id')
    findById(@Param('id',
        new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE })) // Tambien se puede agregar solo como ParseIntPipe solamente
    id: number) {
        return { message: `Find the id ${id}` }
    }
    @Put(':id')
    updateby() {
        return { message: 'Put by id' }
    }
    @Delete(':id')
    deleteby() {
        return { message: 'Delete by id' }
    }
    @Post()
    createsong(@Body() createSongDto: CreateSongDto) {
        return this.songsService.create(createSongDto);
    }
}


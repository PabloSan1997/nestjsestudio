import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
    // local db
    //local array
    private readonly songs:any[] = [];
    create(song: any){
        this.songs.push(song);
        return this.songs;
    }
    findAll(){
        throw new Error('Forzar error');
        return this.songs;
    }
}

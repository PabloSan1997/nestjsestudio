import { Injectable } from '@nestjs/common';
import { CreateDatoDto } from './dto/create-dato.dto';
import { UpdateDatoDto } from './dto/update-dato.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Dato } from './entities/dato.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DatosService {
  constructor(
    @InjectRepository(Dato)
    private datoRepository: Repository<Dato>
  ) { }

  async create(createDatoDto: CreateDatoDto) {
    const newdato = this.datoRepository.create(createDatoDto);
    await this.datoRepository.save(newdato);
    return newdato;
  }

  async findAll() {
    return this.datoRepository.find({ order: { id: 'ASC' } });
  }

  async update(id: number, updateDatoDto: UpdateDatoDto) {
    const datos = await this.datoRepository.findOne({ where: { id } });
    if (datos == null) throw new Error('No se encontró id');
    const newdato = { ...datos, ...updateDatoDto };
    await this.datoRepository.save(newdato);
    return newdato;
  }

  async remove(id: number) {
    const datos = await this.datoRepository.findOne({ where: { id } });
    if (datos == null) throw new Error('No se encontró id');
    await this.datoRepository.delete({ id: datos.id });

  }
}

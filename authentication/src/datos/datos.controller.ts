import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { DatosService } from './datos.service';
import { CreateDatoDto } from './dto/create-dato.dto';
import { UpdateDatoDto } from './dto/update-dato.dto';

@Controller('datos')
export class DatosController {
  constructor(private readonly datosService: DatosService) { }

  @Post()
  create(@Body() createDatoDto: CreateDatoDto) {
    return this.datosService.create(createDatoDto);
  }

  @Get()
  findAll() {
    return this.datosService.findAll();
  }

  @Patch(':id')
  async update(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: number,
    @Body() updateDatoDto: UpdateDatoDto,
  ) {
    try {
      return await this.datosService.update(id, updateDatoDto);
    } catch (error) {
      if (error instanceof Error)
        throw new HttpException(
          {
            statusCode: HttpStatus.BAD_REQUEST,
            error: 'Bad Request',
            message: error.message,
          },
          HttpStatus.BAD_REQUEST,
        );
      throw error;
    }
  }

  @Delete(':id')
  remove(
    @Param('id')
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: number,
  ) {
    return this.datosService.remove(id);
  }
}

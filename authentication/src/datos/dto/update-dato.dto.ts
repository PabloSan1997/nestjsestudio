import { IsNumber, IsOptional, IsString, Length, Max } from 'class-validator';

export class UpdateDatoDto {
    @IsOptional()
    @IsString()
    @Length(0, 50)
    title?: string;
    @IsOptional()
    @Max(100000)
    @IsNumber({maxDecimalPlaces:2}, { message: 'El precio debe tener máximo 2 decimales' })
    price?: number;
}

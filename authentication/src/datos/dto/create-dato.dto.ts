import { IsDecimal, IsNotEmpty, IsNumber, IsString, Length, Max } from "class-validator";

export class CreateDatoDto {
    @IsString()
    @Length(0, 50)
    @IsNotEmpty()
    title: string;
    @IsNotEmpty()
    @Max(100000)
    @IsNumber({maxDecimalPlaces:2}, { message: 'El precio debe tener máximo 2 decimales' })
    price: number;
}

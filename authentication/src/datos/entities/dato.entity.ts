import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:'los_datos'})
export class Dato {
    @PrimaryGeneratedColumn('increment')
    id:number;
    @Column({length:50})
    title:string;
    @Column({type:'double precision'})
    price: number;
}

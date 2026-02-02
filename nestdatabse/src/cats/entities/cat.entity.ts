import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({name:'gatos'})
export class Cat {
    @PrimaryGeneratedColumn('identity')
    id:number;
    @Column()
    name:string;
    @Column({type:'integer'})
    age:number;
    @Column({length: 50})
    bread:string;
}

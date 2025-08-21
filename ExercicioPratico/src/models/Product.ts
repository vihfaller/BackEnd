import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from "typeorm";
import { Category } from "./Category";

@Entity('produto')
export class Product {
    @PrimaryGeneratedColumn()
    id: number

    @Column({length: 100, nullable: false})
    name: string;

    @Column({type: "float", nullable: false})
    price: number;

    @ManyToOne(() => Category, categoria => categoria.produto)
    categoria: Category;
}


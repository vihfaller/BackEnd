import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Product } from './Product';

@Entity('categoria')
export class Category {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 60, nullable: false})
    name: string;

    @OneToMany(() => Product, produto => produto.categoria)
    produto: Product[];
}
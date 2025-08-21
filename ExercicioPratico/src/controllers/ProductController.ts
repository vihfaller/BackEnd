import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Product } from "../models/Product";



export class ProductController{
    
    private productRepository = AppDataSource.getRepository(Product);

    list = async(req:Request, res:Response) => {
        const produto = await this.productRepository.find();

        return res.json(produto);
    }

    async create(req: Request, res: Response) {
        const { name } = req.body;

        const product = this.productRepository.create({name});

        await this.productRepository.save(product);

        return res.status(201).json(product);
    }
}
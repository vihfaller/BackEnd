import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Category } from "../models/Category";
import { Product } from "../models/Product";

export class CategoryController {
    private categoryRepository = AppDataSource.getRepository(Category);
    private produtRepository = AppDataSource.getRepository(Product);

    create = async (req: Request, res: Response) => {
        const { name } = req.body;

        const category = this.categoryRepository.create({ name });
        await this.categoryRepository.save(category);
        return res.status(201).json(category);
    }

    list = async (req: Request, res: Response) => {
        const category = await this.categoryRepository.find();

        return res.json(category);
    }

}

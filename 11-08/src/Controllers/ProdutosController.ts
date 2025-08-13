import {Request, Response } from "express"
import { Produtos, produtos } from "../Models/Produtos";

export class ProdutosController {

    createProd(req: Request, res: Response): Response{
        const { id, nome, quant } = req.body;

        if (!id || !nome || !quant) {
            return res.status(400).json({mensagem: "Id, nome, quantidade precisam ser informados!"})
        }

        const produtos = new Produtos (id, nome, quant);
        produtos.push(produtos);

        return res.status(201).json({mensagem: "Produto cadastrado com sucesso", produtos:produtos})
    }


    listAllProd(req: Request, res: Response): Response {
        return res.status(200).json({ prod: produtos});
    }

    updateProd(re)



}
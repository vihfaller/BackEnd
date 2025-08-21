import { Router } from "express";
import { CategoryController } from '../controllers/CategoryController';
import { ProductController } from '../controllers/ProductController';


const routes = Router();
const categoryController = new CategoryController();
const productController = new ProductController();

routes.get('/product', productController.list);
routes.post('/product', productController.create);
routes.post('/category', categoryController.create);
routes.get('/category', categoryController.list);

export default routes;
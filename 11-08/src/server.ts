import express, {Application} from "express";
import router from "./Routes/UserRoutes";

// Criar o objeto express
const app: Application = express();

// Definir a porta utilizada pelo servidor de backend
const PORT: number = 1234;

// Definir que a API  vai usar o JSON
app.use(express.json());

// Definir que a API vai usar as rotas de UserRoutes
app.use(router);

// Definir que o servidor vai 'escutar' (listen) na porta especifica
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})
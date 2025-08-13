import express, { Application, Request, Response } from 'express';

// App representa o objeto express, ou seja, a instância do nosso servidor backend. Depois de criado, podemos usar estes métodos:
const app: Application = express();  // Tipando 'app' como 'Application'
const PORT: number = 1523;  // Tipagem da porta como número

// Middleware para permitir que o Express interprete JSON
app.use(express.json());

// Rota GET para a raiz
app.get('/', (req: Request, res: Response): void => {
  res.send('Olá, meu nome é Vitória!');
});


// Iniciando o servidor
app.listen(PORT, (): void => {
  console.log(`🔥 Servidor rodando em http://localhost:${PORT}`);
});
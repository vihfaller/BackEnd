import express, { Application, NextFunction, Request, Response} from 'express';

// App é o nosso servidor. Depois que criamos ele, podemos usar algumas funções nele.
const app: Application = express();

// Definindo a porta do nosso servidor
const PORT: number = 1234; // tipo e valor 

// Middleware faz o Express entender e usar dados em formato JSON.
app.use(express.json());

// Definindo um middleware 

const verificacao= (req: Request, res: Response, next: NextFunction) => {

    // No console.log mostrará o caminho da URL acessado pela requisição
    console.log(`Requisição recebida em: ${req.url}`);

    // O next permite que o caminho continue para a proxima função(middleware) ou rota
    next();
}

// aplicando o middleware "verificacao" globalmente
// isso quer dizer que será executado depois de todas as requisiçoes, independente da rota
app.use(verificacao);

// rotinha simples

// criando um caminho com a porta de entrada (/dados) e caso requisitos e response der correto, retorna os meus dados(resposta)
app.get('/dados', (req:Request, res:Response):Response => {
    return res.status(200).json({nome:'Vitória', idade:21, descricao: 'estudante de programação e enfermagem'});
})

// essa funçao sera executada se receber o resultado corretamente
app.use((re:Request, res:Response): Response => {
    return res.status(201).json({mensagem: 'Recebido corretamente!'});
});

// essa funçao sera executada se ocorrer algum erro
app.use((req:Request, res:Response): Response => {
    return res.status(404).json({mensagem: 'Rota não encontrada!'});
});

// caso nenhuma rota ate agora funcione, o express vai chegar ate aqui.

app.listen(PORT, ():void => {
    console.log(`Seu servidor está funcionando em http://localhost:${PORT}`);
});

// Esse código apaga um dado pelo ID.
app.delete('/dados/:id', (req: Request, res: Response): Response => {
    // Pegue o valor do ID que foi enviado na URL.
    const { id } = req.params;
    // Se o ID não for enviado, mostra um erro
    if (!id) return res.status(400).json({ mensagem: 'ID não enviado' });
    // Se der certo, só responde que apagou (sem mostrar nada).
    return res.status(204).send(); // Sem conteúdo
  });

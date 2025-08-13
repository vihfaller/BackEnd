export class Produtos {

    public id: number;
    public nome: string;
    public quant: number;

    constructor(id:number, nome:string, quant:number){
        this.id = id;
        this.nome = nome;
        this.quant = quant;
    }

}

export let produtos: Produtos[] = [] // Simulando o banco de dados com uma lista
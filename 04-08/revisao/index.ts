import { Pessoa } from "./Pessoa";


console.log("ola");

// variavel ts -- so aceita string -- so aceita number -- so aceita boolean
let nome:string = "Leo"
let idade:number = 30
let estudante:boolean = false

// ARRAYS
let listaDeCompras:string[] = ["batata", "feijao", "carne"]
let notas:Array<number> = [10,8,9,5]

// OBJETOS literais
let professor: {nome:string, idade:number, disciplina:string[]} = {
    nome:"Vivi",
    idade: 21,
    disciplina:["UC1", "UC2", "UC3"] 
}

// FUNÇOES


// retorno void (sem retorno)
function mensagem():void{
    console.log("Ola mundo")
}

// retorno string
function frases(nome:string):string{
return `Ola ${nome}, como vai voce?`
}


// PARAMETROS OPCIONAIS
function fraseOpcional(nome?:string):void{
    console.log("Ola " + (nome || "Mundo!"))
}

fraseOpcional()
fraseOpcional("Leonardo")

//  PARAMETRO QUE JA VEM COM VALOR  
function calculaValor(valor:number, desconto:number = 5):void{
    console.log(valor - desconto)
}

calculaValor(100)
calculaValor(100, 10)


const fulano:Pessoa = new Pessoa ("Vivi", 30)

console.log(
// fulano.getAge()
)

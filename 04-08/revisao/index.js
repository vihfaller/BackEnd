console.log("ola");
// variavel ts -- so aceita string -- so aceita number -- so aceita boolean
var nome = "Leo";
var idade = 30;
var estudante = false;
// ARRAYS
var listaDeCompras = ["batata", "feijao", "carne"];
var notas = [10, 8, 9, 5];
// OBJETOS
var professor = {
    nome: "Vivi",
    idade: 21,
    disciplina: ["UC1", "UC2", "UC3"]
};
// FUNÇOES
// retorno void
function mensagem() {
    console.log("Ola mundo");
}
// retorno string
function frases(nome) {
    return "Ola ".concat(nome, ", como vai voce?");
}
function fraseOpcional(nome) {
    console.log("Ola " + nome ? "".concat(nome) : "Mundo!");
}
fraseOpcional();
fraseOpcional("Leonardo");
function calculaValor(valor, desconto) {
    if (desconto === void 0) { desconto = 5; }
    console.log(valor - desconto);
}
calculaValor(100);
calculaValor(100, 10);

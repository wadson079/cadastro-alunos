"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Aluno = void 0;
class Aluno {
    nome;
    curso;
    notas;
    constructor(nome, curso, notas) {
        this.nome = nome;
        this.curso = curso;
        this.notas = [...notas];
    }
    calcularMedia() {
        const soma = this.notas.reduce((total, nota) => total + nota, 0);
        return soma / this.notas.length;
    }
    verificarSituacao() {
        const media = this.calcularMedia();
        if (media >= 7) {
            return "Aprovado";
        }
        else if (media >= 5) {
            return "Recuperação";
        }
        else {
            return "Reprovado";
        }
    }
    adicionarNota(nota) {
        if (nota < 0 || nota > 10) {
            throw new Error("A nota deve estar entre 0 e 10.");
        }
        this.notas.push(nota);
    }
    exibirDados() {
        console.log(`Nome: ${this.nome}`);
        console.log(`Curso: ${this.curso}`);
        console.log(`Média: ${this.calcularMedia().toFixed(2)}`);
        console.log(`Situação: ${this.verificarSituacao()}`);
        console.log("-------------------------");
    }
}
exports.Aluno = Aluno;
//# sourceMappingURL=Aluno.js.map
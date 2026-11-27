export interface IAluno {
    nome: string;
    curso: string;
    calcularMedia(): number;
    verificarSituacao(): string;
    adicionarNota(nota: number): void;
    exibirDados(): void;
}

export class Aluno implements IAluno {
    nome: string;
    curso: string;
    private notas: number[];

    constructor(nome: string, curso: string, notas: number[]) {
        this.nome = nome;
        this.curso = curso;
        this.notas = [...notas];
    }

    calcularMedia(): number {
        const soma = this.notas.reduce(
            (total, nota) => total + nota,
            0
        );

        return soma / this.notas.length;
    }

    verificarSituacao(): string {
        const media = this.calcularMedia();

        if (media >= 7) {
            return "Aprovado";
        } else if (media >= 5) {
            return "Recuperação";
        } else {
            return "Reprovado";
        }
    }

    adicionarNota(nota: number): void {
        if (nota < 0 || nota > 10) {
            throw new Error("A nota deve estar entre 0 e 10.");
        }

        this.notas.push(nota);
    }

    exibirDados(): void {
        console.log(`Nome: ${this.nome}`);
        console.log(`Curso: ${this.curso}`);
        console.log(`Média: ${this.calcularMedia().toFixed(2)}`);
        console.log(`Situação: ${this.verificarSituacao()}`);
        console.log("-------------------------");
    }
}
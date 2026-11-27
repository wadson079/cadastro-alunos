export interface IAluno {
    nome: string;
    curso: string;
    calcularMedia(): number;
    verificarSituacao(): string;
    adicionarNota(nota: number): void;
    exibirDados(): void;
}
export declare class Aluno implements IAluno {
    nome: string;
    curso: string;
    private notas;
    constructor(nome: string, curso: string, notas: number[]);
    calcularMedia(): number;
    verificarSituacao(): string;
    adicionarNota(nota: number): void;
    exibirDados(): void;
}
//# sourceMappingURL=Aluno.d.ts.map
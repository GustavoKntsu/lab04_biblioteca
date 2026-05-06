"use strict";
// ─── Classe Livro ─────────────────────────────────────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
class Livro {
    codigo;
    titulo;
    autor;
    disponivel;
    constructor(codigo, titulo, autor) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = true; // todo livro começa disponível
    }
}
// ─── Classe Biblioteca ────────────────────────────────────────────────────────
class Biblioteca {
    acervo = [];
    // Adiciona um livro ao acervo
    adicionarLivro(livro) {
        this.acervo.push(livro);
        console.log(`Livro "${livro.titulo}" adicionado ao acervo.`);
    }
    // Marca o livro como indisponível (emprestado)
    registrarEmprestimo(codigo) {
        const livro = this.acervo.find((l) => l.codigo === codigo);
        if (!livro) {
            console.error(`Erro: livro com código ${codigo} não encontrado.`);
            return;
        }
        if (!livro.disponivel) {
            console.error(`Erro: "${livro.titulo}" já está emprestado.`);
            return;
        }
        livro.disponivel = false;
        console.log(`Empréstimo de "${livro.titulo}" registrado com sucesso.`);
    }
    // Retorna true se disponível, false caso contrário
    consultarDisponibilidade(codigo) {
        const livro = this.acervo.find((l) => l.codigo === codigo);
        if (!livro) {
            console.error(`Erro: livro com código ${codigo} não encontrado.`);
            return false;
        }
        return livro.disponivel;
    }
}
// ─── Testes ───────────────────────────────────────────────────────────────────
const biblioteca = new Biblioteca();
// 1. Cadastrar livros
console.log("=== CADASTRO ===");
biblioteca.adicionarLivro(new Livro(1, "Clean Code", "Robert C. Martin"));
biblioteca.adicionarLivro(new Livro(2, "O Programador Pragmático", "Andrew Hunt"));
biblioteca.adicionarLivro(new Livro(3, "Design Patterns", "Gang of Four"));
// 2. Consultar disponibilidade antes do empréstimo
console.log("\n=== CONSULTA ANTES ===");
console.log("Disponível?", biblioteca.consultarDisponibilidade(1));
// 3. Registrar empréstimo
console.log("\n=== EMPRÉSTIMO ===");
biblioteca.registrarEmprestimo(1);
// 4. Consultar depois do empréstimo
console.log("\n=== CONSULTA DEPOIS ===");
console.log("Disponível?", biblioteca.consultarDisponibilidade(1));
// 5. Testes de erro
console.log("\n=== ERROS ===");
biblioteca.registrarEmprestimo(1); // já emprestado
biblioteca.registrarEmprestimo(99); // inexistente
//# sourceMappingURL=biblioteca.js.map
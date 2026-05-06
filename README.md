# LAB01 – Sistema de Gerenciamento de Biblioteca

Aplicação desenvolvida em **TypeScript** que simula o gerenciamento de uma biblioteca pública, permitindo cadastrar livros, registrar empréstimos e consultar disponibilidade.

---

## Como executar

**1. Acesse a pasta do projeto pelo terminal:**
```bash
cd Desktop\Ativ_biblioteca\biblioteca
```

**2. Compile o TypeScript:**
```bash
npx tsc
```

**3. Execute o programa:**
```bash
node biblioteca.js
```

---

## Testes realizados

| Teste | Descrição | Resultado |
|---|---|---|
| Cadastro | 3 livros adicionados ao acervo | Mensagem de confirmação para cada livro |
| Consulta antes | Livro 1 consultado antes do empréstimo | `true` (disponível) |
| Empréstimo | Empréstimo do livro 1 registrado | Mensagem de sucesso |
| Consulta depois | Livro 1 consultado após o empréstimo | `false` (indisponível) |
| Erro: já emprestado | Tentativa de emprestar o livro 1 novamente | Mensagem de erro |
| Erro: inexistente | Tentativa de emprestar livro de código 99 | Mensagem de erro |
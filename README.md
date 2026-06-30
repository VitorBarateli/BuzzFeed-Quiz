# 🎯 Angular BuzzFeed Quiz
Um projeto desenvolvido em **Angular** que recria o famoso estilo de quizzes do BuzzFeed. As perguntas são carregadas a partir de um arquivo JSON e, ao final, o sistema determina automaticamente o resultado com base nas respostas escolhidas pelo usuário.

<p align="center">
  <img src="./public/assets/imgs/preview.png" width="700">
</p>

---

# ✨ Funcionalidades

- ✅ Interface inspirada nos quizzes do BuzzFeed
- ✅ Perguntas carregadas dinamicamente via JSON
- ✅ Navegação automática entre perguntas
- ✅ Cálculo automático do resultado final
- ✅ Componentes Standalone do Angular
- ✅ Código simples e organizado
- ✅ Fácil personalização de perguntas e respostas

---

# 🛠 Tecnologias

- Angular
- TypeScript
- HTML5
- CSS3

---

# 📂 Estrutura do Projeto

```
src/
│
├── app/
│   ├── components/
│   │   └── quizz/
│   │       ├── quizz.ts
│   │       ├── quizz.html
│   │       └── quizz.css
│   │
│   ├── pages/
│   │   └── home/
│   │
│   ├── app.ts
│   └── app.html
│
└── public/
    └── assets/
        ├── data/
        │   └── quizz_questions.json
        └── imgs/
```

---

# ⚙ Como executar

## Clone o projeto

```bash
git clone https://github.com/VitorBarateli/BuzzFeed-Quiz.git
```

Entre na pasta

```bash
cd buzzfeed-quiz
```

Instale as dependências

```bash
npm install
```

Execute a aplicação

```bash
ng serve
```

Abra no navegador

```
http://localhost:4200
```

---

# 🧠 Como funciona

Todas as perguntas ficam armazenadas em um arquivo JSON.

Exemplo:

```json
{
  "question": "Qual seu personagem favorito?",
  "options": [
    {
      "name": "Homem de Ferro",
      "alias": "A"
    },
    {
      "name": "Capitão América",
      "alias": "B"
    }
  ]
}
```

Cada resposta possui um **alias**.

Ao término do quiz, o sistema contabiliza qual alias apareceu mais vezes e utiliza esse valor para buscar o resultado correspondente.

---

# 🎨 Personalizando o Quiz

Para criar um novo quiz basta editar:

```
public/assets/data/quizz_questions.json
```

Você pode alterar:

- título
- perguntas
- alternativas
- resultados

Sem necessidade de modificar o código TypeScript.
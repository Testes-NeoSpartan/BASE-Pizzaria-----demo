# BASE Pizzaria - Guia de Instalação e Hospedagem

Este projeto foi construído com **React**, **Vite** e **Tailwind CSS v4**.

## 🚀 Como executar localmente

1. **Instalar dependências:**
   Certifique-se de que tem o [Node.js](https://nodejs.org/) instalado. No terminal da pasta do projeto, execute:
   ```bash
   npm install
   ```

2. **Executar em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```
   O site estará disponível em `http://localhost:3000`.

## 📦 Como hospedar (Deploy)

Para colocar este site num serviço como Netlify, Vercel ou GitHub Pages:

1. **Criar a versão de produção:**
   Execute o comando:
   ```bash
   npm run build
   ```
2. **Hospedar a pasta `dist`:**
   Este comando vai criar uma pasta chamada `dist`. **Esta é a única pasta que deve carregar para o seu alojamento.** Ela contém o HTML, CSS e JS processados que funcionam em qualquer navegador.

### Dicas de Hospedagem:
- **Netlify/Vercel:** Eles detetam automaticamente que é um projeto Vite. Certifique-se de que o "Build Command" é `npm run build` e o "Output Directory" é `dist`.
- **404 ao atualizar:** Se as páginas derem erro 404 ao fazer refresh fora da home, verifique se o seu hosting redireciona todas as rotas para o `index.html`.

## 🛠️ Tecnologias utilizadas
- React 19
- Vite 6
- Tailwind CSS 4
- Lucide React (Ícones)
- Motion (Animações)

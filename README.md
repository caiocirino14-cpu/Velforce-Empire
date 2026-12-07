# Velforce Empire — Site Oficial

Loja de artigos esportivos com fotos autorais.  
Site **100% estático** (HTML + CSS + JavaScript puro). Não precisa de servidor nem banco de dados — carrinho, pedidos, favoritos e conta ficam no `localStorage` do navegador.

---

## Como rodar localmente

1. Baixe ou clone este repositório
2. Abra o arquivo `index.html` no navegador  
   **ou** use um servidor local simples:

```bash
# Com Python
python -m http.server 5500

# Com Node (se tiver)
npx serve .
```

Depois acesse: http://localhost:5500

**Conta de teste:**  
`arthur.dias@gmail.com` / senha `123456`

---

## Como subir no GitHub (passo a passo)

### 1. Crie o repositório no GitHub
- Vá em [github.com/new](https://github.com/new)
- Nome sugerido: `velforce-empire`
- Deixe **público** ou privado
- **NÃO** marque “Add a README” (já temos um)

### 2. No seu computador (pasta deste projeto)

```bash
# Entre na pasta do site (onde está o index.html)
cd velforce-empire-github   # ou o nome da pasta que você extraiu

# Inicializa o Git
git init

# Adiciona todos os arquivos
git add .

# Primeiro commit
git commit -m "Primeiro commit — Velforce Empire site completo"

# Conecta com o repositório que você criou (troque SEU-USUARIO)
git remote add origin https://github.com/SEU-USUARIO/velforce-empire.git

# Envia para o GitHub
git branch -M main
git push -u origin main
```

### 3. Se der erro de autenticação
Use um **Personal Access Token** (não a senha da conta):
1. GitHub → Settings → Developer settings → Personal access tokens → Generate new token
2. Marque a permissão `repo`
3. Use o token no lugar da senha quando o Git pedir

---

## Publicar o site online (gratuito)

### Opção A — Netlify (mais fácil)
1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta do projeto (ou conecte o repositório do GitHub)
3. Pronto — o site fica no ar em segundos

### Opção B — GitHub Pages
1. No repositório → Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: `main` / folder: `/ (root)`
4. Salve. O site ficará em:  
   `https://SEU-USUARIO.github.io/velforce-empire/`

### Opção C — Vercel
1. [vercel.com](https://vercel.com) → Import Project → selecione o repositório
2. Deploy automático

---

## Estrutura do projeto

```
├── index.html          ← página inicial
├── css/
│   └── style.css
├── js/
│   ├── app.js          ← lógica da interface
│   ├── data.js         ← produtos + localStorage
│   └── payment.js
├── pages/              ← todas as páginas internas
├── img/
│   ├── banners/            ← banners do carrossel
│   └── produtos/
│       ├── {id}/           ← fotos grandes (1 pasta por produto)
│       └── thumb/{id}/     ← miniaturas (1 pasta por produto)
├── .gitignore
└── README.md
```

---

## Observações importantes sobre imagens

- Todas as imagens já estão otimizadas em **WebP**
- Caminhos são **relativos** (funcionam no GitHub Pages, Netlify e local)
- Imagens organizadas em pastas por produto (máx. 6 arquivos por pasta) para evitar limites do GitHub
- O repositório tem ~13 MB — tamanho normal e aceito pelo GitHub
- **Não** adicione as fotos originais (JPG 4000px) no repositório — elas já foram processadas

Se no futuro o repositório ficar muito grande, você pode usar [Git LFS](https://git-lfs.github.com/), mas não é necessário agora.

---

## Funcionalidades

- Catálogo com filtros e busca
- Carrinho + cupons (VELFORCE10 / EMPIRE20)
- Simulação de frete por CEP
- Visualização rápida de produto
- Página de produto com galeria e zoom
- Login / conta (localStorage)
- Pedidos e solicitação de devolução
- Rastreio simulado
- Chat IA simples
- Totalmente responsivo

---

Feito com ❤️ para a Velforce Empire

# 🚀 Guia de Deploy no Firebase Hosting

Este guia explica como hospedar seu site Next.js no Firebase Hosting.

## 📋 Pré-requisitos

1. Conta no Google (para acessar Firebase)
2. Node.js instalado
3. Projeto Firebase criado

## 🔧 Passo a Passo

### 1. Instalar Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Fazer Login no Firebase

```bash
firebase login
```

Isso abrirá o navegador para você fazer login com sua conta Google.

### 3. Criar um Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto" ou "Add project"
3. Escolha um nome para seu projeto
4. Siga as instruções na tela

### 4. Configurar o Projeto Local

```bash
firebase init hosting
```

Durante a inicialização:
- Selecione o projeto Firebase que você criou
- **Public directory**: Digite `out` (pasta onde o Next.js gera os arquivos estáticos)
- **Configure as single-page app**: Digite `Yes` (y)
- **Set up automatic builds**: Digite `No` (n) - você pode configurar depois se quiser
- **File out/index.html already exists**: Digite `No` (n) - não sobrescrever

### 5. Atualizar .firebaserc

Edite o arquivo `.firebaserc` e substitua `"seu-projeto-firebase"` pelo ID do seu projeto Firebase (você pode ver o ID no console do Firebase).

### 6. Fazer Build do Projeto

```bash
npm run build
```

Isso criará a pasta `out` com todos os arquivos estáticos.

### 7. Fazer Deploy

```bash
firebase deploy --only hosting
```

Ou use o script simplificado:

```bash
npm run deploy
```

## 🎉 Pronto!

Seu site estará disponível em:
- **URL de produção**: `https://seu-projeto-firebase.web.app`
- **URL alternativa**: `https://seu-projeto-firebase.firebaseapp.com`

## 📝 Comandos Úteis

### Ver preview local antes de fazer deploy

```bash
firebase serve
```

### Fazer deploy apenas do hosting

```bash
firebase deploy --only hosting
```

### Ver informações do projeto

```bash
firebase projects:list
```

### Ver logs de deploy

```bash
firebase hosting:channel:list
```

## ⚙️ Configurações Avançadas

### Domínio Customizado

1. No Firebase Console, vá em **Hosting**
2. Clique em **Adicionar domínio customizado**
3. Siga as instruções para verificar seu domínio

### Deploy Automático com GitHub Actions

Você pode configurar deploy automático sempre que fizer push no GitHub. Veja a documentação do Firebase para mais detalhes.

## 🔍 Troubleshooting

### Erro: "Public directory does not exist"

Certifique-se de que executou `npm run build` antes de fazer o deploy.

### Erro: "Firebase project not found"

Verifique se o ID do projeto no `.firebaserc` está correto.

### Site não carrega corretamente

Verifique se o `firebase.json` está configurado corretamente com o `rewrites` para SPA.

## 📚 Recursos

- [Documentação Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Next.js Static Export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)


# 🔥 Configuração do Firebase

Este guia explica como configurar o Firebase Firestore e Storage para sincronizar dados entre PC e celular.

## 📋 Pré-requisitos

1. Projeto Firebase criado (já temos: `maicon-vendas`)
2. Firebase CLI instalado (já está instalado)

## 🔧 Passo a Passo

### 1. Habilitar Firestore no Firebase Console

1. Acesse [Firebase Console](https://console.firebase.google.com/project/maicon-vendas)
2. No menu lateral, clique em **Firestore Database**
3. Clique em **Criar banco de dados**
4. Escolha **Modo de teste** (para começar)
5. Escolha a localização (ex: `southamerica-east1` - Brasil)
6. Clique em **Ativar**

### 2. Habilitar Storage no Firebase Console

1. No menu lateral, clique em **Storage**
2. Clique em **Começar**
3. Aceite as regras padrão
4. Escolha a mesma localização do Firestore
5. Clique em **Concluído**

### 3. Configurar Regras de Segurança

#### Firestore Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir leitura pública
    match /products/{document=**} {
      allow read: if true;
      allow write: if request.auth != null; // Apenas usuários autenticados (opcional)
    }
    
    match /categories/{document=**} {
      allow read: if true;
      allow write: if request.auth != null; // Apenas usuários autenticados (opcional)
    }
  }
}
```

#### Storage Rules:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Permitir upload de imagens e vídeos até 100MB
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.resource.size < 100 * 1024 * 1024; // 100MB
    }
    
    match /videos/{allPaths=**} {
      allow read: if true;
      allow write: if request.resource.size < 100 * 1024 * 1024; // 100MB
    }
  }
}
```

**Para aplicar as regras:**
1. No Firebase Console, vá em **Firestore Database** > **Regras**
2. Cole as regras do Firestore acima
3. Clique em **Publicar**
4. Vá em **Storage** > **Regras**
5. Cole as regras do Storage acima
6. Clique em **Publicar**

### 4. Obter Credenciais do Firebase

1. No Firebase Console, clique no ícone de engrenagem ⚙️ ao lado de "Visão geral do projeto"
2. Clique em **Configurações do projeto**
3. Role até **Seus aplicativos**
4. Se não houver app web, clique em **Adicionar app** > **Web** (</>)
5. Registre o app com um nome (ex: "Vendas Web")
6. Copie as credenciais que aparecem

### 5. Configurar no Código

1. Abra o arquivo `lib/firebase.ts`
2. Substitua os valores com suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSy...", // Cole sua API Key
  authDomain: "maicon-vendas.firebaseapp.com",
  projectId: "maicon-vendas",
  storageBucket: "maicon-vendas.appspot.com",
  messagingSenderId: "123456789", // Cole seu Sender ID
  appId: "1:123456789:web:abc123" // Cole seu App ID
};
```

### 6. Fazer Build e Deploy

```bash
npm run build
firebase deploy --only hosting
```

## ✅ Funcionalidades

Após configurar:

- ✅ **Dados sincronizados**: Produtos e categorias aparecem em todos os dispositivos
- ✅ **Upload de imagens**: Até 100MB por imagem
- ✅ **Upload de vídeos**: Até 100MB por vídeo
- ✅ **Tempo real**: Mudanças aparecem instantaneamente em todos os dispositivos
- ✅ **Backup automático**: Dados salvos na nuvem

## 🔄 Migração de Dados

Se você já tem dados no localStorage, eles continuarão funcionando como fallback. Para migrar:

1. Adicione produtos/categorias pelo admin
2. Os novos dados vão para o Firestore
3. Os dados antigos do localStorage continuam funcionando
4. Gradualmente, todos os dados estarão no Firestore

## 📝 Notas Importantes

- **Custo**: Firebase tem plano gratuito generoso (50k leituras/dia, 20k escritas/dia)
- **Storage**: 5GB grátis, depois pago por uso
- **Segurança**: Configure as regras adequadamente para produção

## 🆘 Troubleshooting

### Erro: "Firebase: Error (auth/unauthorized-domain)"
- Adicione seu domínio em **Autenticação** > **Configurações** > **Domínios autorizados**

### Erro: "Permission denied"
- Verifique se as regras do Firestore/Storage estão configuradas corretamente

### Dados não aparecem
- Verifique se o Firestore está em modo de teste (permite leitura/escrita)
- Verifique o console do navegador para erros



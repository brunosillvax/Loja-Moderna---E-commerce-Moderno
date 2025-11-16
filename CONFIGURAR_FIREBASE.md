# 🔥 Como Configurar Firebase Firestore e Storage

## ⚡ Passo a Passo Rápido

### 1️⃣ Habilitar Firestore
1. Acesse: https://console.firebase.google.com/project/maicon-vendas/firestore
2. Clique em **Criar banco de dados**
3. Escolha **Modo de teste**
4. Localização: `southamerica-east1` (Brasil)
5. Clique em **Ativar**

### 2️⃣ Habilitar Storage
1. Acesse: https://console.firebase.google.com/project/maicon-vendas/storage
2. Clique em **Começar**
3. Aceite as regras padrão
4. Localização: `southamerica-east1` (Brasil)
5. Clique em **Concluído**

### 3️⃣ Configurar Regras

#### Firestore Rules:
1. Acesse: https://console.firebase.google.com/project/maicon-vendas/firestore/rules
2. Cole este código:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{document=**} {
      allow read: if true;
      allow write: if true;
    }
    match /categories/{document=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```
3. Clique em **Publicar**

#### Storage Rules:
1. Acesse: https://console.firebase.google.com/project/maicon-vendas/storage/rules
2. Cole este código:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.resource.size < 100 * 1024 * 1024;
    }
    match /videos/{allPaths=**} {
      allow read: if true;
      allow write: if request.resource.size < 100 * 1024 * 1024;
    }
  }
}
```
3. Clique em **Publicar**

### 4️⃣ Obter Credenciais
1. Acesse: https://console.firebase.google.com/project/maicon-vendas/settings/general
2. Role até **Seus aplicativos**
3. Se não houver app web, clique em **Adicionar app** > **Web** (</>)
4. Nome: "Vendas Web"
5. **NÃO marque** "Também configurar Firebase Hosting"
6. Clique em **Registrar app**
7. Copie as credenciais que aparecem

### 5️⃣ Configurar no Código
1. Abra o arquivo: `lib/firebase.ts`
2. Substitua os valores:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSy...", // Cole aqui
  authDomain: "maicon-vendas.firebaseapp.com",
  projectId: "maicon-vendas",
  storageBucket: "maicon-vendas.appspot.com",
  messagingSenderId: "123456789", // Cole aqui
  appId: "1:123456789:web:abc123" // Cole aqui
};
```

### 6️⃣ Deploy das Regras
```bash
firebase deploy --only firestore:rules,storage:rules
```

### 7️⃣ Testar
1. Faça build: `npm run build`
2. Deploy: `firebase deploy --only hosting`
3. Acesse o site e adicione um produto
4. Verifique no Firestore Console se apareceu

## ✅ Pronto!

Agora os dados serão sincronizados entre PC e celular automaticamente!

- ✅ Produtos salvos no Firestore
- ✅ Categorias salvas no Firestore  
- ✅ Imagens/vídeos até 100MB no Storage
- ✅ Sincronização em tempo real



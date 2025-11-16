# 🔱 Guia do Sistema Administrativo

## Como Acessar

1. **URL**: `http://localhost:3000/admin/login`
2. **Senha padrão**: `admin123`

## Funcionalidades

### ✅ Login
- Acesso protegido por senha
- Senha padrão: `admin123`
- Pode ser alterada no código (`app/admin/login/page.tsx`)

### ✅ Dashboard
- Visão geral com estatísticas
- Acesso rápido a todas as funcionalidades
- Cards informativos

### ✅ Gerenciar Produtos

#### Adicionar Produto
1. Acesse: `/admin/produtos/novo`
2. Preencha:
   - Nome do produto *
   - Descrição *
   - Preço *
   - Preço original (opcional)
   - Desconto % (opcional)
   - URL da imagem *
   - **URL do vídeo (opcional)** - Suporta YouTube, Vimeo ou links diretos
   - Categoria *
   - Detalhes do jogo (CV Level, skins, etc.)
   - Marcar como em estoque
   - Marcar como destaque

#### Editar Produto
1. Acesse: `/admin/produtos`
2. Clique no ícone de editar (lápis)
3. Modifique os campos desejados
4. Salve as alterações

#### Excluir Produto
1. Acesse: `/admin/produtos`
2. Clique no ícone de excluir (lixeira)
3. Confirme a exclusão

### ✅ Gerenciar Categorias

#### Adicionar Categoria
1. Acesse: `/admin/categorias/nova`
2. Preencha:
   - Nome da categoria *
   - Selecione um ícone (emoji) *
   - URL da imagem do ícone (opcional)
   - Slug é gerado automaticamente

#### Editar Categoria
1. Acesse: `/admin/categorias`
2. Clique no ícone de editar
3. Modifique os campos
4. Salve

#### Excluir Categoria
1. Acesse: `/admin/categorias`
2. Clique no ícone de excluir
3. Confirme

## Recursos Especiais

### 🎥 Vídeos em Produtos
- Suporta links do YouTube (conversão automática para embed)
- Suporta links do Vimeo
- Suporta links diretos de vídeo (.mp4, etc.)
- O vídeo aparece na página do produto no lugar da imagem principal

### 🎨 Ícones de Categorias
- 10 opções pré-definidas de emojis
- Opção de usar URL de imagem personalizada
- Ícones aparecem no menu e na página de categorias

## Armazenamento

- **Produtos**: `localStorage.getItem("adminProducts")`
- **Categorias**: `localStorage.getItem("adminCategories")`
- **Autenticação**: `localStorage.getItem("adminAuth")`

## Notas Importantes

⚠️ **Os dados são salvos no localStorage do navegador**
- Produtos e categorias adicionados aparecem imediatamente no site
- Dados persistem entre sessões
- Para produção, considere usar um banco de dados

## Alterar Senha

Edite o arquivo `app/admin/login/page.tsx` na linha 17:
```typescript
if (password === "admin123") { // Altere aqui
```

## Estrutura de Arquivos

```
app/admin/
├── login/page.tsx          # Página de login
├── dashboard/page.tsx      # Dashboard principal
├── produtos/
│   ├── page.tsx           # Lista de produtos
│   ├── novo/page.tsx      # Adicionar produto
│   └── editar/[id]/page.tsx # Editar produto
└── categorias/
    ├── page.tsx           # Lista de categorias
    ├── nova/page.tsx     # Adicionar categoria
    └── editar/[id]/page.tsx # Editar categoria
```


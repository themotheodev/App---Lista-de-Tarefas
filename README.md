# App - Lista de Tarefas

Um aplicativo de Lista de Tarefas (To-Do List) que permite adicionar, concluir e deletar tarefas, com persistência de dados utilizando banco de dados via Supabase.

---

# Funcionalidades

* Adicionar novas tarefas
* Marcar tarefas como concluídas
* Deletar tarefas
* Persistência de dados em banco (Supabase)
* Interface simples e intuitiva

---

# Tecnologias utilizadas

* HTML
* CSS
* JavaScript (Vanilla)
* Supabase (Backend as a Service)

---

# Configuração necessária (IMPORTANTE)

Este projeto utiliza o Supabase como banco de dados.

Por motivos de segurança, **a URL do projeto e a API Key não estão incluídas neste repositório**.

Para rodar o projeto corretamente, siga os passos abaixo:

---

## 1. Criar conta no Supabase

* Acesse: https://supabase.com
* Crie uma conta gratuita
* Crie um novo projeto

---

## 2. Criar a tabela

No painel do Supabase:

* Vá em **Table Editor**
* Crie uma tabela chamada:

```sql
tasks
```

### Colunas:

| Nome      | Tipo                               |
| --------- | ---------------------------------- |
| id        | int8 (primary key, auto increment) |
| text      | text                               |
| completed | bool (default: false)              |

---

## 3. Configurar Row Level Security (RLS)

O Supabase utiliza segurança por padrão. É necessário criar políticas:

### ➤ Permitir leitura (SELECT)

```sql
true
```

### ➤ Permitir inserção (INSERT)

```sql
true
```

### ➤ Permitir atualização (UPDATE)

```sql
true
```

### ➤ Permitir deleção (DELETE)

```sql
true
```

---

## 4. Obter URL e API Key

* Vá em **Settings → API**
* Copie:

  * Project URL
  * anon public key

---

## 5. Configurar no projeto

No arquivo `script.js`, substitua:

```javascript
const supabaseUrl = 'SUA_URL_AQUI';
const supabaseKey = 'SUA_KEY_AQUI';
```

---

# Modo de uso

* Digite uma tarefa no campo de input
* Pressione Enter ou clique em "Add"
* Clique na tarefa para marcar como concluída
* Clique em "Delete" para remover uma tarefa

---

# Aprendizados

Este projeto me ajudou a desenvolver conhecimentos em:

* Manipulação do DOM
* Event Listeners
* Operações assíncronas (async/await)
* Integração com APIs
* Uso de banco de dados (Supabase)
* Controle de estado no frontend
* Conceitos básicos de segurança (RLS)

---

# Melhorias futuras

* Sistema de autenticação de usuários
* Categorias de tarefas
* Datas e prazos
* Melhorias de UI/UX
* Deploy da aplicação

---

# Agradecimentos

Este projeto começou baseado em tutoriais, mas foi expandido com funcionalidades próprias como integração com banco de dados e operações CRUD completas.

---

# Autor

Thiago Themotheo


# Como Criar Conta de Admin

## Método 1: Criar conta com email específico (Mais fácil)

1. Acesse a página de registro: `/register`
2. Crie uma conta com o email: **`admin@agroconstrucao.com.br`**
3. Use qualquer senha (ex: `admin123`)
4. Faça login com essa conta
5. O botão "Admin" aparecerá no menu

## Método 2: Criar conta normal e tornar admin (Via Console)

1. Crie uma conta normal no site
2. Faça login
3. Abra o Console do Desenvolvedor (F12)
4. Cole e execute o seguinte código:

```javascript
// Pega o usuário atual
const user = JSON.parse(localStorage.getItem('user'));
const users = JSON.parse(localStorage.getItem('users') || '[]');

// Marca como admin
user.isAdmin = true;

// Atualiza no array de usuários
const userIndex = users.findIndex(u => u.id === user.id);
if (userIndex !== -1) {
  users[userIndex].isAdmin = true;
}

// Salva
localStorage.setItem('user', JSON.stringify(user));
localStorage.setItem('users', JSON.stringify(users));

console.log('✅ Você agora é admin! Recarregue a página.');
```

5. Recarregue a página (F5)
6. O botão "Admin" aparecerá no menu

## Método 3: Criar admin direto (Via Console)

1. Abra o Console do Desenvolvedor (F12)
2. Cole e execute:

```javascript
const users = JSON.parse(localStorage.getItem('users') || '[]');

const adminUser = {
  id: Date.now().toString(),
  name: 'Administrador',
  email: 'admin@agroconstrucao.com.br',
  password: 'admin123',
  isAdmin: true,
};

users.push(adminUser);
localStorage.setItem('users', JSON.stringify(users));

console.log('✅ Admin criado!');
console.log('📧 Email: admin@agroconstrucao.com.br');
console.log('🔑 Senha: admin123');
console.log('\n⚠️  IMPORTANTE: Altere a senha após o primeiro login!');
```

3. Faça login com:
   - Email: `admin@agroconstrucao.com.br`
   - Senha: `admin123`

## Após criar o admin:

1. Faça login com a conta admin
2. Clique no botão "Admin" no menu
3. Você poderá gerenciar os banners do carrossel

## ⚠️ Segurança

- Em produção, use autenticação real com backend
- Não deixe senhas padrão em produção
- Implemente controle de acesso adequado


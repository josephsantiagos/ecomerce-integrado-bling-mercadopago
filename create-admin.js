/**
 * Script para criar usuário admin
 * Execute: node create-admin.js
 */

// Simula o localStorage do navegador
const users = JSON.parse(process.env.USERS || '[]');

// Verifica se já existe admin
const existingAdmin = users.find(u => u.email === 'admin@agroconstrucao.com.br' || u.isAdmin);

if (existingAdmin) {
  console.log('✅ Usuário admin já existe!');
  console.log('Email:', existingAdmin.email);
  console.log('Nome:', existingAdmin.name);
} else {
  // Cria usuário admin
  const adminUser = {
    id: Date.now().toString(),
    name: 'Administrador',
    email: 'admin@agroconstrucao.com.br',
    password: 'admin123', // Altere esta senha!
    isAdmin: true,
  };

  users.push(adminUser);
  
  console.log('✅ Usuário admin criado com sucesso!');
  console.log('📧 Email: admin@agroconstrucao.com.br');
  console.log('🔑 Senha: admin123');
  console.log('\n⚠️  IMPORTANTE: Altere a senha após o primeiro login!');
  console.log('\nPara usar no navegador:');
  console.log('1. Abra o Console do Desenvolvedor (F12)');
  console.log('2. Cole o seguinte código:');
  console.log('\n' + '='.repeat(60));
  console.log(`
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
console.log('✅ Admin criado! Faça login com: admin@agroconstrucao.com.br / admin123');
  `);
  console.log('='.repeat(60));
}


import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const require = createRequire(import.meta.url);
const jsonServer = require('json-server');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(join(__dirname, '../db.json'));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// CORS
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Middleware para autenticação
server.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  console.log('🔐 Tentativa de login:', { email, password: password ? '***' : 'vazio' });
  
  // Usuários mock
  const users = [
    {
      id: '1',
      email: 'user@test.com',
      password: 'senha123',
      name: 'Usuário Teste',
      role: 'User',
    },
    {
      id: '2',
      email: 'support@test.com',
      password: 'senha123',
      name: 'Suporte Admin',
      role: 'Support',
    },
  ];

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    console.log('❌ Login falhou: credenciais inválidas');
    return res.status(401).json({ message: 'Credenciais inválidas' });
  }

  const { password: _, ...userWithoutPassword } = user;
  console.log('✅ Login bem-sucedido:', userWithoutPassword.email);
  res.json({
    user: userWithoutPassword,
    token: `mock-token-${user.id}`,
  });
});

// Middleware para proteger rotas
server.use((req, res, next) => {
  // Permitir rotas de autenticação
  if (req.path.startsWith('/auth')) {
    return next();
  }

  // Extrair token do header
  const authHeader = req.headers.authorization;
  const token = authHeader?.replace('Bearer ', '') || authHeader?.replace('bearer ', '');
  
  console.log('🔍 Verificando token para:', req.path);
  console.log('   Header Authorization:', authHeader ? 'presente' : 'ausente');
  console.log('   Token extraído:', token ? token.substring(0, 20) + '...' : 'não encontrado');
  
  if (!token) {
    console.log('❌ Token não fornecido para', req.path);
    return res.status(401).json({ message: 'Token não fornecido' });
  }

  // Validar formato do token (mock-token-1 ou mock-token-2)
  if (!token.startsWith('mock-token-')) {
    console.log('❌ Token inválido:', token);
    return res.status(401).json({ message: 'Token inválido' });
  }

  console.log('✅ Token válido para', req.path);
  next();
});

// Middleware para calcular estatísticas
server.get('/tickets/stats', (req, res) => {
  const db = router.db;
  const tickets = db.get('tickets').value();
  const userId = req.query.userId;

  let filteredTickets = tickets;
  if (userId) {
    filteredTickets = tickets.filter((t) => t.createdBy === userId);
  }

  const stats = {
    total: filteredTickets.length,
    open: filteredTickets.filter((t) => t.status === 'Open').length,
    inProgress: filteredTickets.filter((t) => t.status === 'InProgress').length,
    closed: filteredTickets.filter((t) => t.status === 'Closed').length,
  };

  res.json(stats);
});

// Middleware para filtrar tickets por usuário
server.get('/tickets', (req, res) => {
  const db = router.db;
  const tickets = db.get('tickets').value();
  
  // Em uma implementação real, você extrairia o userId do token
  // Por enquanto, retornamos todos os tickets
  res.json(tickets);
});

server.use(router);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 JSON Server is running on http://localhost:${PORT}`);
  console.log(`📝 Endpoint de login: http://localhost:${PORT}/auth/login`);
  console.log(`👤 Usuários disponíveis:`);
  console.log(`   - user@test.com / senha123 (User)`);
  console.log(`   - support@test.com / senha123 (Support)`);
});

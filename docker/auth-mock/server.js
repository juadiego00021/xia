// Mock del microservicio de auth original (puerto 9081).
// Valida un único usuario hardcoded admin/admin y devuelve el VO
// que espera el frontend admin (response.value.XiaUserVO).
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const ADMIN_USER = {
  id: 1,
  sControl: 'ACTIVE',
  sFecha: new Date().toISOString(),
  sUsuario: 'admin',
  sysusrCodiog: 'ADMIN',
  sysusrNombre: 'Administrador',
  sysusrPassword: 'admin',
};

const log = (msg, obj) => console.log(`[auth-mock] ${msg}`, obj ?? '');

app.post('/login', (req, res) => {
  const { sUsuario, sysusrPassword } = req.body || {};
  log('POST /login', { sUsuario });
  if (sUsuario === 'admin' && sysusrPassword === 'admin') {
    return res.json({ XiaUserVO: ADMIN_USER });
  }
  return res.status(401).json({ error: 'Usuario o contraseña inválidos' });
});

// Endpoints que usa src/services/usuarios.js
app.get('/User', (_req, res) => {
  log('GET /User');
  res.json([ADMIN_USER]);
});

app.post('/saveUser', (req, res) => {
  log('POST /saveUser', req.body);
  res.json({ description: 'User saved (mock)', user: req.body });
});

// Catch-all para que cualquier otro endpoint responda algo en vez de fallar
app.all('*', (req, res) => {
  log(`UNHANDLED ${req.method} ${req.path}`);
  res.json({ description: 'mock endpoint', method: req.method, path: req.path });
});

const PORT = 9081;
app.listen(PORT, '0.0.0.0', () => log(`listening on ${PORT}`));

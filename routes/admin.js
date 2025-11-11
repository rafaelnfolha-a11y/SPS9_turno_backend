const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_secret';

function authAdmin(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ error: 'Sem token' });
    const token = header.split(' ')[1];
    const data = jwt.verify(token, JWT_SECRET);
    if (data.cargo !== 'Admin' && data.cargo !== 'Supervisor') return res.status(403).json({ error: 'Acesso negado' });
    req.user = data;
    next();
  } catch (err) { res.status(401).json({ error: 'Token inválido' }); }
}

// GET users (admin)
router.get('/users', authAdmin, async (req, res) => {
  try { const [rows] = await db.query('SELECT id,nome,email,cargo FROM usuarios ORDER BY id DESC'); res.json(rows); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT change role
router.put('/users/:id/role', authAdmin, async (req, res) => {
  try { const id = req.params.id; const { cargo } = req.body; await db.query('UPDATE usuarios SET cargo = ? WHERE id = ?', [cargo, id]); const [rows] = await db.query('SELECT id,nome,email,cargo FROM usuarios WHERE id = ?', [id]); res.json(rows[0]); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE user
router.delete('/users/:id', authAdmin, async (req, res) => {
  try { const id = req.params.id; await db.query('DELETE FROM usuarios WHERE id = ?', [id]); res.json({ ok: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

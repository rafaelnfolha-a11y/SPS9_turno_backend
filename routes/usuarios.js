const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_secret';

router.post('/register', async (req, res) => {
  try {
    const { nome, email, senha, cargo } = req.body;
    const hash = await bcrypt.hash(senha, 10);
    const [result] = await db.query('INSERT INTO usuarios (nome,email,senha_hash,cargo) VALUES (?,?,?,?)', [nome,email,hash,cargo||'Operador']);
    const [rows] = await db.query('SELECT id,nome,email,cargo FROM usuarios WHERE id = ?', [result.insertId]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;
    const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(401).json({ error: 'Usuário não encontrado' });
    const user = rows[0];
    const ok = await bcrypt.compare(senha, user.senha_hash);
    if (!ok) return res.status(401).json({ error: 'Senha inválida' });
    const token = jwt.sign({ id: user.id, email: user.email, cargo: user.cargo }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { id: user.id, nome: user.nome, email: user.email, cargo: user.cargo } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

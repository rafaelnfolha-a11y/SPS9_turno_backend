const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
  try { const [rows] = await db.query('SELECT * FROM pendencias ORDER BY data_criacao DESC LIMIT 2000'); res.json(rows); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { descricao, prioridade, responsavel } = req.body;
    const [result] = await db.query('INSERT INTO pendencias (descricao,prioridade,responsavel,status) VALUES (?,?,?,"Aberto")', [descricao, prioridade, responsavel]);
    const [rows] = await db.query('SELECT * FROM pendencias WHERE id = ?', [result.insertId]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id/resolve', async (req, res) => {
  try { const id = req.params.id; await db.query('UPDATE pendencias SET status = "Resolvido", data_fechamento = NOW() WHERE id = ?', [id]); const [rows] = await db.query('SELECT * FROM pendencias WHERE id = ?', [id]); res.json(rows[0]); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

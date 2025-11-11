const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM turnos ORDER BY data_hora DESC LIMIT 1000');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { turno, responsavel, status_operacao, volume_entrada, volume_saida, ocorrencias, observacoes, assinado_por, data_assinatura } = req.body;
    const [result] = await db.query('INSERT INTO turnos (turno,responsavel,status_operacao,volume_entrada,volume_saida,ocorrencias,observacoes,assinado_por,data_assinatura) VALUES (?,?,?,?,?,?,?,?,?)',
      [turno,responsavel,status_operacao,volume_entrada,volume_saida,ocorrencias,observacoes,assinado_por || null, data_assinatura || null]);
    const [rows] = await db.query('SELECT * FROM turnos WHERE id = ?', [result.insertId]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

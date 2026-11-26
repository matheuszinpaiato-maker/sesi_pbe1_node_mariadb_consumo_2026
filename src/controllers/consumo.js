const db = require('../db');

const listar = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM consumo');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const criar = async (req, res) => {
  const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO consumo (usuarioId, local, equipamento, consumoKwh, mesReferencia, status) VALUES (?, ?, ?, ?, ?, ?)',
      [usuarioId, local, equipamento, consumoKwh, mesReferencia, status]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const atualizar = async (req, res) => {
  const { id } = req.params;
  const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = req.body;
  try {
    await db.query(
      'UPDATE consumo SET usuarioId = ?, local = ?, equipamento = ?, consumoKwh = ?, mesReferencia = ?, status = ? WHERE id = ?',
      [usuarioId, local, equipamento, consumoKwh, mesReferencia, status, id]
    );
    res.json({ mensagem: 'Atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const deletar = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM consumo WHERE id = ?', [id]);
    res.json({ mensagem: 'Removido com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const media = async (req, res) => {
  try {
    const [mediaRows] = await db.query(
      'SELECT AVG(consumoKwh) AS Media FROM consumo'
    );
    const [eventos] = await db.query('SELECT * FROM consumo');

    res.json({ media: mediaRows, eventos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { listar, criar, atualizar, deletar, media };
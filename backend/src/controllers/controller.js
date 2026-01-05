const getMessage = (req, res) => {
  res.json({ message: 'Backend funcionando correctamente' });
};

module.exports = { getMessage };

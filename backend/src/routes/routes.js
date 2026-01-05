const { Router } = require('express');
const { getMessage } = require('../controllers/controller');

const router = Router();

router.get('/', getMessage);

module.exports = router;

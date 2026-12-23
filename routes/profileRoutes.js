const express = require('express');
const c = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

const router = express.Router();

router.get('/', c.getAll);
router.get('/:id', c.getOne);
router.post('/', validateProfile, c.create);
router.put('/:id', validateProfile, c.update);
router.delete('/:id', c.remove);

module.exports = router;
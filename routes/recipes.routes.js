const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', async (require, response) => {
        const recipes = await db.query('SELECT * FROM recipe;');
        response.json(recipes.rows); 
});

module.exports = router;
 
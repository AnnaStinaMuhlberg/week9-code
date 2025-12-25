const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', async (require, response) => {

        const ingredients = await db.query('SELECT * FROM ingredient;'); 
        response.json(ingredients.rows); 
}); 

module.exports = router;
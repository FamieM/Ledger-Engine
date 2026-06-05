const express = require('express');
const router = express.Router();
const { postTransactions, getBalance } = require('../services/ledgerService')
router.post('/transactions', async (req, res) => {
    try {
        const result = await postTransactions(req.body)
        res.status(201).json(result)
    } catch (err) {
        res.status(400).json({ error: err.message })
}
})
router.get('/balance/:accountId', async (req, res) => {
    const { accountId } = req.params;
    try {
        const balance = await getBalance(accountId);
        res.json({ balance });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
})
module.exports = router;

const express = require('express');
const app = express();
app.use(express.json());

const transactionsRouter = require('./routes/transactions')
app.use('/api', transactionsRouter)

app.listen(3000 , () => {
    console.log('Server running on port 3000');
})
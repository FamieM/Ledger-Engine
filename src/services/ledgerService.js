const pool = require('../db/client')

async function postTransactions({reference, description, journalEntries}) {
    const totalDebits = journalEntries.filter(e => e.type === 'debit').reduce((sum, e) => sum + e.amountPaise, 0)
    const totalCredits = journalEntries.filter(e => e.type === 'credit').reduce((sum, e) => sum + e.amountPaise, 0)
    
    if(totalDebits !== totalCredits) {
        throw new Error('Total debits must equal total credits')
    }
    
    const client = await pool.connect()
    try {
        await client.query('BEGIN')
        const result = await client.query(
            'INSERT INTO transactions(reference, description) VALUES($1,$2) RETURNING id',
            [reference, description]
        )
        const transactionId = result.rows[0].id
        
        for (const entry of journalEntries) {
            await client.query(
                'INSERT INTO journal_entries (transaction_id, account_id, entry_type, amount_paise) VALUES ($1, $2, $3, $4)',
                [transactionId, entry.accountId, entry.type, entry.amountPaise]
            )
        }
        
        await client.query('COMMIT')
        return { transactionId }
    } catch (err) {
        await client.query('ROLLBACK')
        throw err
    } finally {
        client.release()
    }
}

async function getBalance(accountId) {
    const result = await pool.query(
        `SELECT 
            COALESCE(SUM(CASE WHEN entry_type = 'debit' THEN amount_paise ELSE 0 END), 0) AS total_debits,
            COALESCE(SUM(CASE WHEN entry_type = 'credit' THEN amount_paise ELSE 0 END), 0) AS total_credits
         FROM journal_entries
         WHERE account_id = $1`,
        [accountId]
    )
    const { total_debits, total_credits } = result.rows[0]
    return {
        accountId,
        balancePaise: total_debits - total_credits,
        balanceRupees: (total_debits - total_credits) / 100
    }
}

module.exports = { postTransactions, getBalance }

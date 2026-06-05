CREATE TABLE journal_entries (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id uuid NOT NULL REFERENCES transactions(id),
    account_id uuid NOT NULL REFERENCES accounts(id),
    amount_paise BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    entry_type VARCHAR(10) NOT NULL CHECK (entry_type IN('debit','credit'))
);
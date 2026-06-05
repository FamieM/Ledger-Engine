CREATE TABLE Transactions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    reference varchar(255) NOT NULL UNIQUE,
    description text,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
 CREATE TABLE accounts (   id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 name       VARCHAR(100) NOT NULL,
 type       VARCHAR(20) NOT NULL CHECK (type IN ('asset','liability','income','expense','equity')),
 currency   CHAR(3) NOT NULL DEFAULT 'INR',
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
 );
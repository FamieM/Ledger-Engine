ALTER TABLE transactions 
ADD COLUMN status VARCHAR(10) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed'));

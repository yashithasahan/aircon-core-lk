-- Add currency column to bookings table, default to LKR
ALTER TABLE public.bookings 
ADD COLUMN IF NOT EXISTS currency text DEFAULT 'LKR' NOT NULL CHECK (currency IN ('EUR', 'LKR'));

-- Update existing records to LKR (handled by default, but explicit update for safety if needed)
-- UPDATE public.bookings SET currency = 'LKR' WHERE currency IS NULL;

ALTER POLICY "Anyone can submit a booking" ON public.bookings
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND btrim(email) ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND (phone IS NULL OR (char_length(btrim(phone)) <= 20 AND btrim(phone) ~ '^[+0-9 ()-]*$'))
  AND service IN ('AI Video Production', 'Social Media Management', 'Meta Ads Strategy', 'Brand Content & Reels', 'AI Consulting', 'Other')
  AND (budget IS NULL OR budget = '' OR budget IN ('Under ₹25k', '₹25k – ₹50k', '₹50k – ₹1L', '₹1L+', 'Let''s discuss'))
  AND message IS NOT NULL
  AND char_length(btrim(message)) BETWEEN 10 AND 1000
);
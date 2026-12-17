-- Read-only regression test against the currently applied booking policy.
-- Run with the Lovable Cloud read-query tool. Expected result: passed = {true}.
SELECT xpath('//passed/text()', query_to_xml(format(
  $test$
  SELECT bool_and(COALESCE((%s), false) = expected) AS passed
  FROM (VALUES
    ('Valid Visitor', 'visitor@example.com', NULL, 'AI Consulting', NULL, 'Please discuss my project.', true),
    ('Valid Visitor', 'visitor@example.com', '+91 99999 99999', 'Other', 'Let''s discuss', 'Please discuss my project.', true),
    (' ', 'visitor@example.com', NULL, 'AI Consulting', NULL, 'Please discuss my project.', false),
    ('Valid Visitor', 'invalid-email', NULL, 'AI Consulting', NULL, 'Please discuss my project.', false),
    ('Valid Visitor', 'visitor@example.com', 'invalid-phone', 'AI Consulting', NULL, 'Please discuss my project.', false),
    ('Valid Visitor', 'visitor@example.com', NULL, 'Unsupported service', NULL, 'Please discuss my project.', false),
    ('Valid Visitor', 'visitor@example.com', NULL, 'AI Consulting', 'Unsupported budget', 'Please discuss my project.', false),
    ('Valid Visitor', 'visitor@example.com', NULL, 'AI Consulting', NULL, 'Short', false),
    ('Valid Visitor', 'visitor@example.com', NULL, 'AI Consulting', NULL, NULL, false),
    (repeat('x', 101), 'visitor@example.com', NULL, 'AI Consulting', NULL, 'Please discuss my project.', false),
    ('Valid Visitor', 'visitor@example.com', repeat('1', 21), 'AI Consulting', NULL, 'Please discuss my project.', false),
    ('Valid Visitor', 'visitor@example.com', NULL, 'AI Consulting', NULL, repeat('x', 1001), false)
  ) AS cases(name, email, phone, service, budget, message, expected)
  $test$, with_check), false, true, '')) AS passed
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'bookings'
  AND policyname = 'Anyone can submit a booking';
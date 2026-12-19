/*
# Create booking_requests table (single-tenant, no auth)

1. New Tables
- `booking_requests` — заявки на запись из формы лендинга детейлинг-студии
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) — имя клиента
  - `contact` (text, not null) — телефон / WhatsApp / Telegram
  - `car_brand` (text, not null) — марка и модель автомобиля
  - `service` (text, not null) — выбранная услуга
  - `comment` (text, nullable) — комментарий (резерв)
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `booking_requests`.
- Grant INSERT and SELECT on listed columns to `anon` + `authenticated` (no sign-in screen in the app).
- INSERT policy: allow anon + authenticated to submit booking requests.
- SELECT policy: intentionally public read (single-tenant no-auth app). No update/delete exposed.
3. Notes
- Single-tenant landing page without authentication, so policies target `anon, authenticated`.
- The frontend inserts name, contact, car_brand, service only; id and created_at are defaulted by the database.
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  car_brand text NOT NULL,
  service text NOT NULL,
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

GRANT SELECT (id, name, contact, car_brand, service, comment, created_at) ON booking_requests TO anon, authenticated;
GRANT INSERT (id, name, contact, car_brand, service, comment) ON booking_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_booking_requests" ON booking_requests;
CREATE POLICY "anon_insert_booking_requests"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_booking_requests" ON booking_requests;
CREATE POLICY "anon_select_booking_requests"
ON booking_requests FOR SELECT
TO anon, authenticated
USING (true);

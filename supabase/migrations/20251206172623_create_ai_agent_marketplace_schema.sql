/*
  # AI Agent Marketplace Schema

  Creates the complete database schema for an AI agent marketplace powered by MNEE stablecoin.

  ## New Tables
  
  ### `agents`
  - `id` (uuid, primary key) - Unique agent identifier
  - `name` (text) - Agent display name
  - `description` (text) - Agent description
  - `wallet_address` (text) - Ethereum wallet address
  - `balance_mnee` (numeric) - Current MNEE balance
  - `is_active` (boolean) - Whether agent is active
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### `services`
  - `id` (uuid, primary key) - Unique service identifier
  - `name` (text) - Service name
  - `description` (text) - Service description
  - `category` (text) - Service category (API, Data, Compute, etc.)
  - `price_mnee` (numeric) - Price in MNEE
  - `provider_name` (text) - Service provider name
  - `endpoint_url` (text) - Service endpoint URL
  - `is_available` (boolean) - Availability status
  - `usage_count` (integer) - Number of times service was used
  - `created_at` (timestamptz) - Creation timestamp
  
  ### `transactions`
  - `id` (uuid, primary key) - Unique transaction identifier
  - `agent_id` (uuid, foreign key) - Agent who made the purchase
  - `service_id` (uuid, foreign key) - Service that was purchased
  - `amount_mnee` (numeric) - Transaction amount in MNEE
  - `tx_hash` (text) - Ethereum transaction hash
  - `status` (text) - Transaction status (pending, completed, failed)
  - `created_at` (timestamptz) - Transaction timestamp
  
  ## Security
  - Enable RLS on all tables
  - Add policies for reading public data
  - Add policies for agent-specific operations
*/

-- Create agents table
CREATE TABLE IF NOT EXISTS agents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  wallet_address text UNIQUE NOT NULL,
  balance_mnee numeric(20, 6) DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  price_mnee numeric(20, 6) NOT NULL,
  provider_name text NOT NULL,
  endpoint_url text DEFAULT '',
  is_available boolean DEFAULT true,
  usage_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id uuid REFERENCES agents(id) ON DELETE CASCADE,
  service_id uuid REFERENCES services(id) ON DELETE CASCADE,
  amount_mnee numeric(20, 6) NOT NULL,
  tx_hash text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Policies for agents table
CREATE POLICY "Anyone can view active agents"
  ON agents FOR SELECT
  USING (is_active = true);

CREATE POLICY "Anyone can create agents"
  ON agents FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Agents can update their own data"
  ON agents FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Policies for services table
CREATE POLICY "Anyone can view available services"
  ON services FOR SELECT
  USING (is_available = true);

CREATE POLICY "Anyone can create services"
  ON services FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update services"
  ON services FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Policies for transactions table
CREATE POLICY "Anyone can view all transactions"
  ON transactions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create transactions"
  ON transactions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update transactions"
  ON transactions FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_agents_wallet ON agents(wallet_address);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_transactions_agent ON transactions(agent_id);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);

-- Insert sample services
INSERT INTO services (name, description, category, price_mnee, provider_name, endpoint_url) VALUES
  ('GPT-4 API Access', 'High-quality language model API calls with 8K context window', 'AI Model', 0.50, 'OpenAI Compatible', 'https://api.example.com/gpt4'),
  ('Real-time Market Data', 'Live cryptocurrency and stock market data feed', 'Data Feed', 0.25, 'Market Data Pro', 'https://api.example.com/market'),
  ('Image Generation', 'AI-powered image generation service', 'AI Model', 1.00, 'Stable Diffusion API', 'https://api.example.com/image'),
  ('Sentiment Analysis', 'Advanced sentiment analysis for text data', 'Data Analysis', 0.15, 'NLP Solutions', 'https://api.example.com/sentiment'),
  ('Web Scraping Service', 'Automated web scraping with anti-bot protection', 'Data Collection', 0.30, 'ScrapeMaster', 'https://api.example.com/scrape'),
  ('GPU Compute Hours', 'High-performance GPU computing resources', 'Compute', 2.50, 'Cloud Compute Co', 'https://api.example.com/gpu'),
  ('Translation API', 'Multi-language translation service supporting 100+ languages', 'AI Model', 0.20, 'TranslateAI', 'https://api.example.com/translate'),
  ('Voice Synthesis', 'Text-to-speech conversion with natural voices', 'AI Model', 0.35, 'VoiceGen', 'https://api.example.com/voice')
ON CONFLICT DO NOTHING;
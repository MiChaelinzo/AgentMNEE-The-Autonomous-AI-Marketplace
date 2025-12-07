import { supabase } from '../lib/supabase';
import type { Agent, Service, Transaction } from '../types/database';

export const agentService = {
  async create(data: { name: string; description: string; wallet_address: string }) {
    const { data: agent, error } = await supabase
      .from('agents')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return agent;
  },

  async getByWallet(wallet_address: string) {
    const { data, error } = await supabase
      .from('agents')
      .select('*')
      .eq('wallet_address', wallet_address)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async updateBalance(id: string, balance_mnee: number) {
    const { error } = await supabase
      .from('agents')
      .update({ balance_mnee, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
  },

  async getAll() {
    const { data, error } = await supabase
      .from('agents')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },
};

export const serviceService = {
  async getAll() {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_available', true)
      .order('usage_count', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async incrementUsage(id: string) {
    const service = await this.getById(id);
    const { error } = await supabase
      .from('services')
      .update({ usage_count: service.usage_count + 1 })
      .eq('id', id);

    if (error) throw error;
  },
};

export const transactionService = {
  async create(data: {
    agent_id: string;
    service_id: string;
    amount_mnee: number;
    tx_hash?: string;
    status?: string;
  }) {
    const { data: transaction, error } = await supabase
      .from('transactions')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return transaction;
  },

  async updateStatus(id: string, status: string, tx_hash?: string) {
    const updateData: { status: string; tx_hash?: string } = { status };
    if (tx_hash) updateData.tx_hash = tx_hash;

    const { error } = await supabase
      .from('transactions')
      .update(updateData)
      .eq('id', id);

    if (error) throw error;
  },

  async getByAgent(agent_id: string) {
    const { data, error } = await supabase
      .from('transactions')
      .select(`
        *,
        services (*)
      `)
      .eq('agent_id', agent_id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getRecent(limit = 50) {
    const { data, error } = await supabase
      .from('transactions')
      .select(`
        *,
        agents (name, wallet_address),
        services (name, category)
      `)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  },
};

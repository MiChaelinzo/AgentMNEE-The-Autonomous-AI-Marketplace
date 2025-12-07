export interface Database {
  public: {
    Tables: {
      agents: {
        Row: {
          id: string;
          name: string;
          description: string;
          wallet_address: string;
          balance_mnee: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string;
          wallet_address: string;
          balance_mnee?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          wallet_address?: string;
          balance_mnee?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          name: string;
          description: string;
          category: string;
          price_mnee: number;
          provider_name: string;
          endpoint_url: string;
          is_available: boolean;
          usage_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          category: string;
          price_mnee: number;
          provider_name: string;
          endpoint_url?: string;
          is_available?: boolean;
          usage_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          category?: string;
          price_mnee?: number;
          provider_name?: string;
          endpoint_url?: string;
          is_available?: boolean;
          usage_count?: number;
        };
      };
      transactions: {
        Row: {
          id: string;
          agent_id: string;
          service_id: string;
          amount_mnee: number;
          tx_hash: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          agent_id: string;
          service_id: string;
          amount_mnee: number;
          tx_hash?: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          agent_id?: string;
          service_id?: string;
          amount_mnee?: number;
          tx_hash?: string;
          status?: string;
        };
      };
    };
  };
}

export type Agent = Database['public']['Tables']['agents']['Row'];
export type Service = Database['public']['Tables']['services']['Row'];
export type Transaction = Database['public']['Tables']['transactions']['Row'];

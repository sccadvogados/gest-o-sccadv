export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      client_documents: {
        Row: {
          client_id: string
          contract_id: string | null
          created_at: string
          drive_file_id: string | null
          drive_file_url: string | null
          file_name: string
          file_path: string
          id: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          contract_id?: string | null
          created_at?: string
          drive_file_id?: string | null
          drive_file_url?: string | null
          file_name: string
          file_path: string
          id?: string
          kind: string
        }
        Update: {
          client_id?: string
          contract_id?: string | null
          created_at?: string
          drive_file_id?: string | null
          drive_file_url?: string | null
          file_name?: string
          file_path?: string
          id?: string
          kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_documents_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_documents_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_representantes: {
        Row: {
          cliente_id: string
          cpf: string | null
          estado_civil: string | null
          id: string
          nacionalidade: string | null
          nome: string
          ordem: number
          profissao: string | null
          qualidade: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          cpf?: string | null
          estado_civil?: string | null
          id?: string
          nacionalidade?: string | null
          nome: string
          ordem?: number
          profissao?: string | null
          qualidade: string
        }
        Update: {
          cliente_id?: string
          cpf?: string | null
          estado_civil?: string | null
          id?: string
          nacionalidade?: string | null
          nome?: string
          ordem?: number
          profissao?: string | null
          qualidade?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_representantes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          cep: string | null
          city: string | null
          complement: string | null
          cpf_cnpj: string | null
          created_at: string
          created_by: string | null
          district: string | null
          drive_error: string | null
          drive_folder_id: string | null
          drive_folder_url: string | null
          email: string | null
          id: string
          marital_status: string | null
          name: string
          nationality: string | null
          notes: string | null
          number: string | null
          person_type: string
          phone: string | null
          pj_descricao: string
          profession: string | null
          rg_issuer: string | null
          rg_number: string | null
          state: string | null
          street: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cep?: string | null
          city?: string | null
          complement?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          district?: string | null
          drive_error?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          email?: string | null
          id?: string
          marital_status?: string | null
          name: string
          nationality?: string | null
          notes?: string | null
          number?: string | null
          person_type?: string
          phone?: string | null
          pj_descricao?: string
          profession?: string | null
          rg_issuer?: string | null
          rg_number?: string | null
          state?: string | null
          street?: string | null
          updated_at?: string
        }
        Update: {
          cep?: string | null
          city?: string | null
          complement?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          district?: string | null
          drive_error?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          email?: string | null
          id?: string
          marital_status?: string | null
          name?: string
          nationality?: string | null
          notes?: string | null
          number?: string | null
          person_type?: string
          phone?: string | null
          pj_descricao?: string
          profession?: string | null
          rg_issuer?: string | null
          rg_number?: string | null
          state?: string | null
          street?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          ano: number | null
          captacao: string | null
          captacao_percentual: number | null
          category: string
          client_id: string
          created_at: string
          description: string | null
          drive_folder_id: string | null
          first_due_date: string
          gratuidade: boolean
          id: string
          installments_count: number
          modality: string
          numero: number | null
          objeto: string | null
          parte_contraria: string | null
          payment_method: string | null
          recurring: boolean
          signature_date: string | null
          socios: string[] | null
          success_fee_percent: number
          total_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          captacao?: string | null
          captacao_percentual?: number | null
          category?: string
          client_id: string
          created_at?: string
          description?: string | null
          drive_folder_id?: string | null
          first_due_date?: string
          gratuidade?: boolean
          id?: string
          installments_count?: number
          modality?: string
          numero?: number | null
          objeto?: string | null
          parte_contraria?: string | null
          payment_method?: string | null
          recurring?: boolean
          signature_date?: string | null
          socios?: string[] | null
          success_fee_percent?: number
          total_value?: number
          updated_at?: string
        }
        Update: {
          ano?: number | null
          captacao?: string | null
          captacao_percentual?: number | null
          category?: string
          client_id?: string
          created_at?: string
          description?: string | null
          drive_folder_id?: string | null
          first_due_date?: string
          gratuidade?: boolean
          id?: string
          installments_count?: number
          modality?: string
          numero?: number | null
          objeto?: string | null
          parte_contraria?: string | null
          payment_method?: string | null
          recurring?: boolean
          signature_date?: string | null
          socios?: string[] | null
          success_fee_percent?: number
          total_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          cliente_id: string | null
          contrato_id: string | null
          created_at: string
          created_by: string | null
          data_fim: string | null
          data_inicio: string
          descricao: string | null
          dia_inteiro: boolean
          google_event_id: string | null
          id: string
          local_link: string | null
          numero_processo: string | null
          orgao_vara: string | null
          parte_contraria: string | null
          prazo_fatal: string | null
          prazo_interno: string | null
          responsavel: string | null
          status: string
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio: string
          descricao?: string | null
          dia_inteiro?: boolean
          google_event_id?: string | null
          id?: string
          local_link?: string | null
          numero_processo?: string | null
          orgao_vara?: string | null
          parte_contraria?: string | null
          prazo_fatal?: string | null
          prazo_interno?: string | null
          responsavel?: string | null
          status?: string
          tipo: string
          titulo: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          contrato_id?: string | null
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string
          descricao?: string | null
          dia_inteiro?: boolean
          google_event_id?: string | null
          id?: string
          local_link?: string | null
          numero_processo?: string | null
          orgao_vara?: string | null
          parte_contraria?: string | null
          prazo_fatal?: string | null
          prazo_interno?: string | null
          responsavel?: string | null
          status?: string
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eventos_contrato_id_fkey"
            columns: ["contrato_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      feriados: {
        Row: {
          abrangencia: string
          data: string
          descricao: string
        }
        ComputedFields: never
        Insert: {
          abrangencia: string
          data: string
          descricao: string
        }
        Update: {
          abrangencia?: string
          data?: string
          descricao?: string
        }
        Relationships: []
      }
      installments: {
        Row: {
          amount: number
          category: string | null
          client_id: string
          contract_id: string
          created_at: string
          due_date: string
          id: string
          number: number
          paid_at: string | null
          payment_method: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string | null
          client_id: string
          contract_id: string
          created_at?: string
          due_date: string
          id?: string
          number: number
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string | null
          client_id?: string
          contract_id?: string
          created_at?: string
          due_date?: string
          id?: string
          number?: number
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "installments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      perfis: {
        Row: {
          ativo: boolean
          email: string
          id: string
          nome: string
          papel: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          email: string
          id: string
          nome: string
          papel: string
        }
        Update: {
          ativo?: boolean
          email?: string
          id?: string
          nome?: string
          papel?: string
        }
        Relationships: []
      }
      procuracao_exemplos: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          destino: string | null
          id: string
          objeto: string
          observacao: string | null
          origem: string
          poderes_especificos: string | null
          situacao: string
          tipo_cliente: string
          uf_domicilio: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          destino?: string | null
          id?: string
          objeto: string
          observacao?: string | null
          origem: string
          poderes_especificos?: string | null
          situacao: string
          tipo_cliente: string
          uf_domicilio?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          destino?: string | null
          id?: string
          objeto?: string
          observacao?: string | null
          origem?: string
          poderes_especificos?: string | null
          situacao?: string
          tipo_cliente?: string
          uf_domicilio?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      tribunais: {
        Row: {
          ativo: boolean
          id: string
          nome_oficial: string
          segmento_cnj: string
          sigla: string
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          id?: string
          nome_oficial: string
          segmento_cnj: string
          sigla: string
          uf?: string | null
        }
        Update: {
          ativo?: boolean
          id?: string
          nome_oficial?: string
          segmento_cnj?: string
          sigla?: string
          uf?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_ativo: { Args: Record<PropertyKey, never>; Returns: boolean }
      proximo_numero_contrato: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

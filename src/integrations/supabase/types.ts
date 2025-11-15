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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      candidato_noticias: {
        Row: {
          candidato_id: string | null
          created_at: string | null
          fecha: string
          id: string
          titulo: string
          url: string
        }
        Insert: {
          candidato_id?: string | null
          created_at?: string | null
          fecha: string
          id?: string
          titulo: string
          url: string
        }
        Update: {
          candidato_id?: string | null
          created_at?: string | null
          fecha?: string
          id?: string
          titulo?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidato_noticias_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
        ]
      }
      candidatos: {
        Row: {
          antecedentes_partido: string | null
          antecedentes_penales: string | null
          created_at: string | null
          edad: number
          foto_url: string | null
          id: string
          nombre: string
          orientacion_politica: Database["public"]["Enums"]["orientacion_politica"]
          partido: string
          propuestas_2026: string | null
          proyectos: string | null
          tipo_candidatura: Database["public"]["Enums"]["tipo_candidatura"]
        }
        Insert: {
          antecedentes_partido?: string | null
          antecedentes_penales?: string | null
          created_at?: string | null
          edad: number
          foto_url?: string | null
          id?: string
          nombre: string
          orientacion_politica: Database["public"]["Enums"]["orientacion_politica"]
          partido: string
          propuestas_2026?: string | null
          proyectos?: string | null
          tipo_candidatura: Database["public"]["Enums"]["tipo_candidatura"]
        }
        Update: {
          antecedentes_partido?: string | null
          antecedentes_penales?: string | null
          created_at?: string | null
          edad?: number
          foto_url?: string | null
          id?: string
          nombre?: string
          orientacion_politica?: Database["public"]["Enums"]["orientacion_politica"]
          partido?: string
          propuestas_2026?: string | null
          proyectos?: string | null
          tipo_candidatura?: Database["public"]["Enums"]["tipo_candidatura"]
        }
        Relationships: []
      }
      interacciones: {
        Row: {
          candidato_id: string | null
          created_at: string | null
          id: string
          tipo: Database["public"]["Enums"]["tipo_interaccion"]
          usuario_id: string | null
        }
        Insert: {
          candidato_id?: string | null
          created_at?: string | null
          id?: string
          tipo: Database["public"]["Enums"]["tipo_interaccion"]
          usuario_id?: string | null
        }
        Update: {
          candidato_id?: string | null
          created_at?: string | null
          id?: string
          tipo?: Database["public"]["Enums"]["tipo_interaccion"]
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interacciones_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interacciones_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          dni: string
          es_miembro_mesa: boolean | null
          fecha_nacimiento: string
          id: string
          lugar_votacion: string | null
          nombre_completo: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          dni: string
          es_miembro_mesa?: boolean | null
          fecha_nacimiento: string
          id: string
          lugar_votacion?: string | null
          nombre_completo: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          dni?: string
          es_miembro_mesa?: boolean | null
          fecha_nacimiento?: string
          id?: string
          lugar_votacion?: string | null
          nombre_completo?: string
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      orientacion_politica: "izquierda" | "derecha" | "centro"
      tipo_candidatura:
        | "presidente"
        | "diputados"
        | "senadores_nacional"
        | "senadores_regional"
        | "parlamento_andino"
      tipo_interaccion: "like" | "dislike" | "skip"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      orientacion_politica: ["izquierda", "derecha", "centro"],
      tipo_candidatura: [
        "presidente",
        "diputados",
        "senadores_nacional",
        "senadores_regional",
        "parlamento_andino",
      ],
      tipo_interaccion: ["like", "dislike", "skip"],
    },
  },
} as const

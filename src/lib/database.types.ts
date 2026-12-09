/* Tipos do banco (schema public), no formato do `supabase gen types typescript`.
   Regenerar após mudar o schema:  npm run db:types   (requer `supabase login`) */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type ItemKind = "conteudo" | "capitulo" | "versiculo" | "guia";

type UserItemRow = {
  id: string;
  user_id: string;
  kind: ItemKind;
  ref: string;
  title: string;
  excerpt: string;
  link: string | null;
  created_at: string;
};
type UserItemInsert = {
  id?: string;
  user_id?: string;
  kind: ItemKind;
  ref: string;
  title: string;
  excerpt?: string;
  link?: string | null;
  created_at?: string;
};

export type Database = {
  public: {
    Tables: {
      user_roles: {
        Row: { user_id: string; role: Database["public"]["Enums"]["app_role"]; updated_at: string; updated_by: string | null };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      platform_settings: {
        Row: { key: string; value: Json; updated_at: string; updated_by: string | null };
        Insert: { key: string; value: Json; updated_at?: string; updated_by?: string | null };
        Update: { key?: string; value?: Json; updated_at?: string; updated_by?: string | null };
        Relationships: [];
      };
      audit_log: {
        Row: { id: number; actor: string | null; action: string; target: string | null; details: Json; created_at: string };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string;
          avatar_url: string | null;
          bio: string;
          interests: string[];
          goals: string[];
          onboarded: boolean;
          profile_public: boolean;
          terms_accepted_at: string | null;
          is_active: boolean;
          streak_current: number;
          streak_best: number;
          last_active_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: never;
        Update: {
          full_name?: string;
          avatar_url?: string | null;
          bio?: string;
          interests?: string[];
          goals?: string[];
          onboarded?: boolean;
          profile_public?: boolean;
          terms_accepted_at?: string | null;
          is_active?: boolean;
        };
        Relationships: [];
      };
      notification_prefs: {
        Row: {
          user_id: string;
          conteudo_do_dia: boolean;
          lembrete_leitura: boolean;
          novo_conteudo: boolean;
          conquista: boolean;
          amizade: boolean;
          comunidade: boolean;
          comunicado: boolean;
          reminder_time: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["notification_prefs"]["Row"]> & { user_id: string };
        Update: Partial<Database["public"]["Tables"]["notification_prefs"]["Row"]>;
        Relationships: [];
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          kind: Database["public"]["Enums"]["notification_kind"];
          title: string;
          body: string;
          link: string | null;
          read_at: string | null;
          created_at: string;
        };
        Insert: never;
        Update: { read_at?: string | null };
        Relationships: [];
      };
      categories: {
        Row: { id: string; slug: string; name: string; description: string; sort: number; created_at: string };
        Insert: { id?: string; slug: string; name: string; description?: string; sort?: number; created_at?: string };
        Update: { slug?: string; name?: string; description?: string; sort?: number };
        Relationships: [];
      };
      contents: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          body: string;
          type: Database["public"]["Enums"]["content_type"];
          category_id: string | null;
          themes: string[];
          author: string;
          cover_url: string | null;
          media_url: string | null;
          duration_minutes: number | null;
          status: Database["public"]["Enums"]["content_status"];
          featured: boolean;
          published_at: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
          fts: unknown;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          summary?: string;
          body?: string;
          type?: Database["public"]["Enums"]["content_type"];
          category_id?: string | null;
          themes?: string[];
          author?: string;
          cover_url?: string | null;
          media_url?: string | null;
          duration_minutes?: number | null;
          status?: Database["public"]["Enums"]["content_status"];
          featured?: boolean;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["contents"]["Insert"]>;
        Relationships: [
          { foreignKeyName: "contents_category_id_fkey"; columns: ["category_id"]; isOneToOne: false; referencedRelation: "categories"; referencedColumns: ["id"] },
        ];
      };
      daily_messages: {
        Row: { id: string; day: string; title: string; verse_ref: string; verse_text: string; reflection: string; content_id: string | null; created_at: string };
        Insert: { id?: string; day: string; title: string; verse_ref?: string; verse_text?: string; reflection?: string; content_id?: string | null };
        Update: Partial<Database["public"]["Tables"]["daily_messages"]["Insert"]>;
        Relationships: [];
      };
      announcements: {
        Row: { id: string; title: string; body: string; link: string | null; published: boolean; created_by: string | null; created_at: string };
        Insert: { id?: string; title: string; body?: string; link?: string | null; published?: boolean };
        Update: Partial<Database["public"]["Tables"]["announcements"]["Insert"]>;
        Relationships: [];
      };
      favorites: { Row: UserItemRow; Insert: UserItemInsert; Update: Partial<UserItemInsert>; Relationships: [] };
      saved_items: { Row: UserItemRow; Insert: UserItemInsert; Update: Partial<UserItemInsert>; Relationships: [] };
      notes: {
        Row: UserItemRow & { body: string; is_shared: boolean; updated_at: string };
        Insert: UserItemInsert & { body: string; is_shared?: boolean };
        Update: Partial<UserItemInsert & { body: string; is_shared: boolean }>;
        Relationships: [];
      };
      highlights: {
        Row: Omit<UserItemRow, "excerpt"> & { book: string | null; chapter: number | null; verses: number[]; excerpt: string; color: string };
        Insert: UserItemInsert & { book?: string | null; chapter?: number | null; verses?: number[]; color?: string };
        Update: Partial<UserItemInsert & { color: string }>;
        Relationships: [];
      };
      reading_progress: {
        Row: { user_id: string; kind: ItemKind; ref: string; title: string; link: string | null; position: number; completed: boolean; created_at: string; updated_at: string };
        Insert: { user_id?: string; kind: ItemKind; ref: string; title: string; link?: string | null; position?: number; completed?: boolean };
        Update: { title?: string; link?: string | null; position?: number; completed?: boolean };
        Relationships: [];
      };
      history: {
        Row: { id: string; user_id: string; kind: ItemKind; ref: string; title: string; link: string | null; visits: number; created_at: string; visited_at: string };
        Insert: { user_id?: string; kind: ItemKind; ref: string; title: string; link?: string | null; visits?: number; visited_at?: string };
        Update: { title?: string; link?: string | null; visits?: number; visited_at?: string };
        Relationships: [];
      };
      reflections: {
        Row: { id: string; user_id: string; title: string; body: string; ref: string | null; is_shared: boolean; created_at: string; updated_at: string };
        Insert: { user_id?: string; title: string; body: string; ref?: string | null; is_shared?: boolean };
        Update: { title?: string; body?: string; ref?: string | null; is_shared?: boolean };
        Relationships: [];
      };
      prayers: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          body: string;
          status: Database["public"]["Enums"]["prayer_status"];
          answered_at: string | null;
          is_shared: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: { user_id?: string; title: string; body?: string; status?: Database["public"]["Enums"]["prayer_status"]; is_shared?: boolean };
        Update: { title?: string; body?: string; status?: Database["public"]["Enums"]["prayer_status"]; answered_at?: string | null; is_shared?: boolean };
        Relationships: [];
      };
      activity_days: {
        Row: { user_id: string; day: string; actions: number };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      achievements: {
        Row: { id: string; title: string; description: string; icon: string; metric: string; threshold: number; sort: number };
        Insert: { id: string; title: string; description: string; icon?: string; metric: string; threshold: number; sort?: number };
        Update: Partial<Database["public"]["Tables"]["achievements"]["Insert"]>;
        Relationships: [];
      };
      user_achievements: {
        Row: { user_id: string; achievement_id: string; unlocked_at: string };
        Insert: never;
        Update: never;
        Relationships: [
          { foreignKeyName: "user_achievements_achievement_id_fkey"; columns: ["achievement_id"]; isOneToOne: false; referencedRelation: "achievements"; referencedColumns: ["id"] },
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      register_activity: { Args: Record<PropertyKey, never>; Returns: Json };
      refresh_achievements: { Args: Record<PropertyKey, never>; Returns: undefined };
      ensure_daily_notifications: { Args: Record<PropertyKey, never>; Returns: undefined };
      admin_list_users: {
        Args: { p_search?: string | null; p_limit?: number; p_offset?: number };
        Returns: {
          id: string;
          email: string;
          full_name: string;
          role: Database["public"]["Enums"]["app_role"];
          is_active: boolean;
          created_at: string;
          last_active_date: string | null;
          streak_current: number;
        }[];
      };
      set_user_role: { Args: { p_user: string; p_role: Database["public"]["Enums"]["app_role"] }; Returns: undefined };
      set_user_active: { Args: { p_user: string; p_active: boolean }; Returns: undefined };
      admin_stats: { Args: Record<PropertyKey, never>; Returns: Json };
      delete_my_account: { Args: Record<PropertyKey, never>; Returns: undefined };
      export_my_data: { Args: Record<PropertyKey, never>; Returns: Json };
    };
    Enums: {
      app_role: "superadmin" | "admin" | "user";
      content_type: "texto" | "audio" | "video" | "imagem";
      content_status: "rascunho" | "publicado" | "arquivado";
      item_kind: ItemKind;
      notification_kind: "conteudo_do_dia" | "lembrete_leitura" | "novo_conteudo" | "conquista" | "amizade" | "comunidade" | "comunicado";
      prayer_status: "ativa" | "respondida";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicSchema = Database["public"];
export type Tables<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Row"];
export type TablesInsert<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Update"];
export type Enums<T extends keyof PublicSchema["Enums"]> = PublicSchema["Enums"][T];

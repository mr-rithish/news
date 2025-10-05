import { supabase } from "@/supabase/client";

export const Article = {
  async list(orderBy = "-published_date") {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("published_date", { ascending: orderBy.startsWith("-") ? false : true });
    if (error) throw error;
    return data;
  },

  async getAll() {
    return this.list();
  },

  async create(article) {
    const { data, error } = await supabase.from("articles").insert([article]);
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from("articles")
      .update(updates)
      .eq("id", id);
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) throw error;
  },

  async remove(id) {
    return this.delete(id);
  },
};

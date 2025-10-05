import { supabase } from "@/supabase/client";

export const User = {
  async login(username, password) {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("username", username)
      .eq("password", password)
      .single();
    if (error) throw error;
    return data;
  },

  async me() {
    const userData = localStorage.getItem("admin");
    if (!userData) throw new Error("Not authenticated");
    return JSON.parse(userData);
  },
};

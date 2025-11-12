import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js"; // Create a single supabase client for interacting with your database
import { Platform } from "react-native";


const isWeb = Platform.OS === "web";

const storage = isWeb
  ? {
      // minimal web-compatible adapter
      getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
      setItem: (key: string, value: string) => {
        localStorage.setItem(key, value);
        return Promise.resolve();
      },
      removeItem: (key: string) => {
        localStorage.removeItem(key);
        return Promise.resolve();
      },
    }
  : AsyncStorage;


export const supabase = createClient(
  "https://zhlxsbtbivccbhdpnvsi.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpobHhzYnRiaXZjY2JoZHBudnNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4MTQ1NjQsImV4cCI6MjA3ODM5MDU2NH0.O1IgwHV-W6jrTrmh5d0K7Qh50KTKu4u_JgKfemLAe6E",
  {
      auth: {
        storage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false, // important for React Native
      },
  }
);

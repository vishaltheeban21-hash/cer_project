"use client";
import { useTheme } from "../../context/ThemeContext";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center 
                    bg-white dark:bg-black text-black dark:text-white">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <p className="mb-4">Current theme: <strong>{theme}</strong></p>

      <button
        onClick={toggleTheme}
        className="px-6 py-3 rounded-lg shadow-md 
                   bg-indigo-600 text-white hover:bg-indigo-700 transition-all"
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

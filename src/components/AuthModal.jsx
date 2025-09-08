import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function AuthForm() {
  const { signInWithPassword, signUpWithPassword, sendMagicLink } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("signin"); // signin | signup | magic

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === "signin") {
      await signInWithPassword(email, password);
    } else if (mode === "signup") {
      await signUpWithPassword(email, password);
    } else if (mode === "magic") {
      await sendMagicLink(email);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 border rounded-lg bg-white dark:bg-zinc-900"
    >
      <h2 className="text-xl font-bold mb-4">
        {mode === "signin"
          ? "Sign In"
          : mode === "signup"
          ? "Create Account"
          : "Magic Link"}
      </h2>

      <input
        type="email"
        placeholder="Email"
        className="w-full mb-3 p-2 border rounded dark:bg-zinc-800"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {mode !== "magic" && (
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded dark:bg-zinc-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      )}

      <button
        type="submit"
        className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        {mode === "signin"
          ? "Login"
          : mode === "signup"
          ? "Sign Up"
          : "Send Link"}
      </button>

      <div className="flex justify-between text-sm mt-4">
        <button type="button" onClick={() => setMode("signin")}>
          Login
        </button>
        <button type="button" onClick={() => setMode("signup")}>
          Sign Up
        </button>
        <button type="button" onClick={() => setMode("magic")}>
          Magic Link
        </button>
      </div>
    </form>
  );
}

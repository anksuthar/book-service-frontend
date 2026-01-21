"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { LOGIN_MUTATION } from "@/lib/graphql";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("", {
        query: LOGIN_MUTATION,
        variables: { email, password },
      });

      const data = res.data?.data?.login;

      if (!data) {
        throw new Error("Invalid response");
      }

      // Store token if not using httpOnly cookie
      localStorage.setItem("token", data.token);

      if (data.role === "creator") {
        router.push("/creator/dashboard");
      } else {
        router.push("/worker/dashboard");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.errors?.[0]?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>

      {error && <p className="error">{error}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}

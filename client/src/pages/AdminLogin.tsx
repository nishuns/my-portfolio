import { useState } from "react";
import { useLocation } from "wouter";
import AuthLayout from "@/components/auth/AuthLayout";
import FormContainer from "@/components/forms/FormContainer";
import FormTitle from "@/components/forms/FormTitle";
import FormInput from "@/components/forms/FormInput";
import FormButton from "@/components/forms/FormButton";
import BackButton from "@/components/navigation/BackButton";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok) {
        setLocation("/admin/dashboard");
      } else {
        setError(data.message || "Invalid password");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <BackButton onClick={() => setLocation("/")} />

      <FormContainer>
        <FormTitle
          title="Admin Access"
          subtitle="Enter your credentials to continue"
        />

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <FormInput
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error}
            required
          />

          <FormButton type="submit" isLoading={loading}>
            {loading ? "Authenticating..." : "Enter System"}
          </FormButton>
        </form>
      </FormContainer>
    </AuthLayout>
  );
}

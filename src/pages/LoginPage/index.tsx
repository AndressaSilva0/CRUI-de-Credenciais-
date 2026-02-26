import React, { useState } from "react";
import { styled } from "@stitches/react";
import { useAuth } from "../../hooks/useAuth";
import { Alert } from "../../components/Alert";

const LoginContainer = styled("div", {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  backgroundColor: "#F1F5F9",
  padding: "20px",
});

const LoginCard = styled("div", {
  backgroundColor: "white",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  width: "100%",
  maxWidth: "400px",
});

const Title = styled("h1", {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#0F172A",
  marginBottom: "8px",
  textAlign: "center",
});

const Subtitle = styled("p", {
  fontSize: "14px",
  color: "#64748B",
  marginBottom: "32px",
  textAlign: "center",
});

const Form = styled("form", {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

const FormGroup = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
});

const Label = styled("label", {
  fontSize: "14px",
  fontWeight: "600",
  color: "#1E293B",
});

const Input = styled("input", {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #E2E8F0",
  fontSize: "14px",
  transition: "all 200ms",
  "&:focus": {
    outline: "none",
    borderColor: "#0052CC",
    boxShadow: "0 0 0 2px rgba(0, 82, 204, 0.1)",
  },
});

const Button = styled("button", {
  padding: "12px",
  backgroundColor: "#0052CC",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "12px",
  transition: "background-color 200ms",
  "&:hover": {
    backgroundColor: "#0043A6",
  },
  "&:disabled": {
    opacity: 0.5,
    cursor: "not-allowed",
  },
});

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  return (
    <LoginContainer>
      <LoginCard>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "24px",
          }}
        >
          <img
            src="/logo.png"
            alt="Logo"
            style={{ height: "48px", objectFit: "contain" }}
          />
        </div>
        <Title>Bem-vindo</Title>
        <Subtitle>Faça login para acessar o painel</Subtitle>

        {error && (
          <div style={{ marginBottom: "20px" }}>
            <Alert variant="error">{error}</Alert>
          </div>
        )}

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormGroup>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Entrando..." : "Entrar"}
          </Button>
        </Form>
      </LoginCard>
    </LoginContainer>
  );
};

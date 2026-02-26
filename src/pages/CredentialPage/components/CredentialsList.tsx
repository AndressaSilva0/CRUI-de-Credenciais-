import React from "react";
import { styled } from "@stitches/react";
import type { Credential } from "../../../services/api";
import { CredentialCard } from "./CredentialCard";

const ListContainer = styled("div", {
  display: "flex",
  flexDirection: "column",
  marginTop: "24px",
});

const LoadingMessage = styled("div", {
  padding: "40px",
  textAlign: "center",
  color: "#64748B",
});

const EmptyMessage = styled("div", {
  padding: "40px",
  textAlign: "center",
  color: "#64748B",
  backgroundColor: "#F8FAFC",
  borderRadius: "8px",
  border: "1px dashed #CBD5E1",
});

interface CredentialsListProps {
  credentials?: Credential[];
  isLoading: boolean;
  onEdit: (credential: Credential) => void;
}

export const CredentialsList: React.FC<CredentialsListProps> = ({
  credentials,
  isLoading,
  onEdit,
}) => {
  if (isLoading) {
    return <LoadingMessage>Carregando credenciais...</LoadingMessage>;
  }

  if (!credentials || credentials.length === 0) {
    return <EmptyMessage>Nenhuma credencial encontrada.</EmptyMessage>;
  }

  return (
    <ListContainer>
      {credentials.map((credential) => (
        <CredentialCard
          key={credential.credential_uuid}
          credential={credential}
          onEdit={onEdit}
        />
      ))}
    </ListContainer>
  );
};

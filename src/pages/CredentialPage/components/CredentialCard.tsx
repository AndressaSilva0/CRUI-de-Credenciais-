import React from "react";
import { styled } from "@stitches/react";
import type { Credential } from "../../../services/api";
import { Toggle } from "../../../components/Toggle";
import { useUpdateStatus } from "../../../hooks/useUpdateStatus";
import { Bed, Airplane, Bus, Car, PencilSimple } from "@phosphor-icons/react";

const Card = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "24px 40px",
  backgroundColor: "white",
  border: "1px solid #3B82F6",
  borderRadius: "12px",
  marginBottom: "16px",
  transition: "all 200ms",
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.05)",
  "&:hover": {
    borderColor: "#2563EB",
    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
  },
  "@media (max-width: 1024px)": {
    padding: "24px 32px",
  },
  "@media (max-width: 768px)": {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "20px",
    padding: "24px",
  },
});

const MainInfo = styled("div", {
  display: "grid",
  gridTemplateColumns: "1.5fr 1fr 1fr",
  flex: 1,
  gap: "24px",
  alignItems: "center",
  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    width: "100%",
    alignItems: "flex-start",
  },
});

const InfoGroup = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  minWidth: "0",
});

const Label = styled("span", {
  fontSize: "11px",
  color: "#64748B",
  fontWeight: "500",
  textTransform: "capitalize",
});

const Value = styled("span", {
  fontSize: "14px",
  fontWeight: "600",
  color: "#0F172A",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  "@media (max-width: 768px)": {
    fontSize: "15px",
    whiteSpace: "normal",
  },
});

const Actions = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: "24px",
  "@media (max-width: 768px)": {
    width: "100%",
    justifyContent: "space-between",
    paddingTop: "16px",
    borderTop: "1px solid #F1F5F9",
  },
});

const EditButton = styled("button", {
  background: "#F8FAFC",
  border: "1px solid #E2E8F0",
  cursor: "pointer",
  color: "#64748B",
  width: "32px",
  height: "32px",
  borderRadius: "6px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 200ms",
  "&:hover": {
    backgroundColor: "#F1F5F9",
    borderColor: "#CBD5E1",
    color: "#0F172A",
  },
});

const IconWrapper = styled("div", {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  color: "#64748B",
});

const SERVICE_TYPE_ICONS: Record<string, React.ReactElement> = {
  hotel: <Bed size={20} />,
  airway: <Airplane size={20} />,
  flight: <Airplane size={20} />,
  road: <Bus size={20} />,
  vehicle: <Car size={20} />,
};

const ServiceIcon: React.FC<{ type: string | null | undefined }> = ({
  type,
}) => {
  if (!type) return null;
  return SERVICE_TYPE_ICONS[type.toLowerCase()] ?? null;
};

interface CredentialCardProps {
  credential: Credential;
  onEdit: (credential: Credential) => void;
}

export const CredentialCard: React.FC<CredentialCardProps> = ({
  credential,
  onEdit,
}) => {
  const { mutate: updateStatus } = useUpdateStatus();

  const displayName =
    credential.identifier || credential.description || "Sem nome";

  const handleStatusToggle = (isActive: boolean) => {
    updateStatus({ uuid: credential.credential_uuid, active: isActive });
  };

  return (
    <Card>
      <MainInfo>
        <InfoGroup>
          <Label>Nome</Label>
          <Value>{displayName}</Value>
        </InfoGroup>

        <InfoGroup>
          <Label>Fornecedor</Label>
          <Value>{credential.provider.name}</Value>
        </InfoGroup>

        <InfoGroup>
          <Label>Serviço</Label>
          <IconWrapper>
            <ServiceIcon type={credential.service_type} />
          </IconWrapper>
        </InfoGroup>
      </MainInfo>

      <Actions>
        <EditButton onClick={() => onEdit(credential)} title="Editar">
          <PencilSimple size={16} weight="bold" />
        </EditButton>

        <Toggle
          checked={credential.active}
          onCheckedChange={handleStatusToggle}
          label={credential.active ? "Ativo" : "Inativo"}
        />
      </Actions>
    </Card>
  );
};

import React, { useState } from "react";
import { styled } from "@stitches/react";
import { useCredentials } from "../../hooks/useCredentials";
import { CredentialsList } from "./components/CredentialsList";
import { Pagination } from "./components/Pagination";
import { NewCredentialModal } from "../../components/Modal/NewCredentialModal";
import { EditCredentialModal } from "../../components/Modal/EditCredentialModal";
import * as Dialog from "@radix-ui/react-dialog";
import type { Credential } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import { MagnifyingGlass, Plus, X, SignOut } from "@phosphor-icons/react";

const ITEMS_PER_PAGE = 10;

const Container = styled("div", {
  maxWidth: "1280px",
  margin: "0 auto",
  padding: "40px 24px",
  "@media (max-width: 640px)": {
    padding: "20px 16px",
  },
});

const Header = styled("header", {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "32px",
  gap: "16px",
  "@media (max-width: 768px)": {
    flexDirection: "column",
    alignItems: "stretch",
  },
});

const Title = styled("h1", {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#0F172A",
  margin: 0,
});

const SearchContainer = styled("div", {
  display: "flex",
  position: "relative",
  flex: 1,
  maxWidth: "400px",
  "@media (max-width: 768px)": {
    maxWidth: "none",
    order: 3,
  },
});

const SearchIcon = styled("div", {
  position: "absolute",
  left: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#94A3B8",
  display: "flex",
  alignItems: "center",
  pointerEvents: "none",
});

const SearchInput = styled("input", {
  width: "100%",
  padding: "10px 16px 10px 40px",
  borderRadius: "8px",
  border: "1px solid #E2E8F0",
  fontSize: "14px",
  backgroundColor: "white",
  transition: "all 200ms",
  "&:focus": {
    outline: "none",
    borderColor: "#0052CC",
    boxShadow: "0 0 0 2px rgba(0, 82, 204, 0.1)",
  },
});

const ActionButton = styled("button", {
  padding: "10px 24px",
  backgroundColor: "#0052CC",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
  fontSize: "14px",
  cursor: "pointer",
  transition: "background-color 200ms",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  "&:hover": {
    backgroundColor: "#0043A6",
  },
  "@media (max-width: 768px)": {
    order: 2,
  },
});

const LogoutButton = styled("button", {
  padding: "8px 16px",
  backgroundColor: "transparent",
  color: "#64748B",
  border: "1px solid #E2E8F0",
  borderRadius: "8px",
  fontSize: "13px",
  fontWeight: "500",
  cursor: "pointer",
  transition: "all 200ms",
  marginLeft: "16px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  "&:hover": {
    backgroundColor: "#FEF2F2",
    color: "#EF4444",
    borderColor: "#FECACA",
  },
});

const ModalOverlay = styled(Dialog.Overlay, {
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  position: "fixed",
  inset: 0,
  zIndex: 1000,
});

const ModalContent = styled(Dialog.Content, {
  backgroundColor: "white",
  borderRadius: "12px",
  boxShadow:
    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95vw",
  maxWidth: "600px",
  maxHeight: "90vh",
  padding: "32px",
  zIndex: 1001,
  overflowY: "auto",
  "@media (max-width: 640px)": {
    padding: "24px",
  },
  "&:focus": { outline: "none" },
});

const CloseButton = styled(Dialog.Close, {
  position: "absolute",
  top: "24px",
  right: "24px",
  padding: "8px",
  borderRadius: "8px",
  border: "none",
  background: "#F1F5F9",
  color: "#64748B",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 200ms",
  "&:hover": {
    background: "#E2E8F0",
    color: "#0F172A",
  },
});

const ModalTitle = styled(Dialog.Title, {
  fontSize: "20px",
  fontWeight: "600",
  marginBottom: "16px",
  color: "#1E293B",
});

function filterCredentialsBySearchTerm(
  credentials: Credential[],
  searchTerm: string,
) {
  const term = searchTerm.toLowerCase();
  return credentials.filter(
    (credential) =>
      credential.identifier?.toLowerCase().includes(term) ||
      credential.provider?.name?.toLowerCase().includes(term) ||
      credential.description?.toLowerCase().includes(term),
  );
}

function paginateCredentials(
  credentials: Credential[],
  currentPage: number,
  itemsPerPage: number,
) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return credentials.slice(startIndex, endIndex);
}

export const CredentialPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [editingCredential, setEditingCredential] = useState<Credential | null>(
    null,
  );

  const { data: credentials, isLoading } = useCredentials();
  const { logout } = useAuth();

  const filteredCredentials = filterCredentialsBySearchTerm(
    credentials ?? [],
    searchTerm,
  );

  const totalPages = Math.ceil(filteredCredentials.length / ITEMS_PER_PAGE);
  const paginatedCredentials = paginateCredentials(
    filteredCredentials,
    currentPage,
    ITEMS_PER_PAGE,
  );

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  const closeEditModal = () => setEditingCredential(null);

  return (
    <Container>
      <Header>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Title>Credenciais</Title>
          <LogoutButton onClick={logout} title="Sair do sistema">
            <SignOut size={18} weight="bold" />
            Sair
          </LogoutButton>
        </div>

        <SearchContainer>
          <SearchIcon>
            <MagnifyingGlass size={18} weight="bold" />
          </SearchIcon>
          <SearchInput
            placeholder="Buscar credencial"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </SearchContainer>

        <Dialog.Root open={isNewModalOpen} onOpenChange={setIsNewModalOpen}>
          <Dialog.Trigger asChild>
            <ActionButton>
              <Plus size={16} weight="bold" />
              Nova credencial
            </ActionButton>
          </Dialog.Trigger>

          <Dialog.Portal>
            <ModalOverlay />
            <ModalContent>
              <ModalTitle>Nova credencial</ModalTitle>
              <CloseButton aria-label="Fechar">
                <X size={16} weight="bold" />
              </CloseButton>
              <NewCredentialModal
                onSuccess={() => setIsNewModalOpen(false)}
                onCancel={() => setIsNewModalOpen(false)}
              />
            </ModalContent>
          </Dialog.Portal>
        </Dialog.Root>

        <Dialog.Root
          open={!!editingCredential}
          onOpenChange={(isOpen) => !isOpen && closeEditModal()}
        >
          <Dialog.Portal>
            <ModalOverlay />
            <ModalContent>
              <ModalTitle>Editar credencial</ModalTitle>
              <CloseButton aria-label="Fechar">
                <X size={16} weight="bold" />
              </CloseButton>
              {editingCredential && (
                <EditCredentialModal
                  credential={editingCredential}
                  onSuccess={closeEditModal}
                  onCancel={closeEditModal}
                />
              )}
            </ModalContent>
          </Dialog.Portal>
        </Dialog.Root>
      </Header>

      <CredentialsList
        credentials={paginatedCredentials}
        isLoading={isLoading}
        onEdit={setEditingCredential}
      />

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </Container>
  );
};

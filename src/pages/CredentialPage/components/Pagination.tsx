import React from "react";
import { styled } from "@stitches/react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

const PaginationContainer = styled("div", {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "24px",
  padding: "16px 0",
});

const PageButton = styled("button", {
  padding: "8px 16px",
  border: "1px solid #E2E8F0",
  borderRadius: "8px",
  backgroundColor: "white",
  color: "#64748B",
  fontWeight: "600",
  fontSize: "13px",
  cursor: "pointer",
  transition: "all 200ms",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  minWidth: "40px",
  height: "40px",
  "&:hover:not(:disabled)": {
    backgroundColor: "#F1F5F9",
    borderColor: "#E2E8F0",
    color: "#0F172A",
  },
  "&:disabled": {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  "&[data-active='true']": {
    backgroundColor: "#EFF6FF",
    borderColor: "#0052CC",
    color: "#0052CC",
  },
});

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <PaginationContainer>
      <PageButton
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <CaretLeft size={16} weight="bold" />
        Anterior
      </PageButton>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        {[...Array(totalPages)].map((_, i) => (
          <PageButton
            key={i + 1}
            data-active={currentPage === i + 1}
            onClick={() => onPageChange(i + 1)}
          >
            {i + 1}
          </PageButton>
        ))}
      </div>

      <PageButton
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Próximo
        <CaretRight size={16} weight="bold" />
      </PageButton>
    </PaginationContainer>
  );
};

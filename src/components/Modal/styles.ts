import { styled } from "@stitches/react";

export const Form = styled("form", {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
});

export const FieldGroup = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
});

export const Label = styled("label", {
  fontSize: "14px",
  fontWeight: "bold",
});

export const RequiredTag = styled("span", {
  color: "#F59E0B",
});

export const Select = styled("select", {
  padding: "8px",
  borderRadius: "4px",
  border: "1px solid #ccc",
});

export const Input = styled("input", {
  padding: "8px",
  borderRadius: "4px",
  border: "1px solid #ccc",
});

export const ErrorMessage = styled("span", {
  color: "red",
  fontSize: "12px",
});

export const ActionsContainer = styled("div", {
  display: "flex",
  gap: "8px",
  justifyContent: "flex-end",
  marginTop: "16px",
});

export const Button = styled("button", {
  padding: "8px 16px",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",

  variants: {
    variant: {
      primary: {
        background: "#0052CC",
        color: "white",
        "&:hover": {
          background: "#0043A6",
        },
      },
      secondary: {
        background: "#f5f5f5",
        color: "#333",
        "&:hover": {
          background: "#e5e5e5",
        },
      },
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

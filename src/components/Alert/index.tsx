import React from "react";
import { styled } from "@stitches/react";
import { X } from "@phosphor-icons/react";

const AlertContainer = styled("div", {
  display: "flex",
  alignItems: "center",
  padding: "12px 16px",
  borderRadius: "8px",
  gap: "12px",
  fontSize: "14px",
  lineHeight: "1.5",
  position: "relative",
  border: "1px solid transparent",

  variants: {
    variant: {
      success: {
        backgroundColor: "#F0FDF4",
        borderColor: "#BBF7D0",
        color: "#166534",
      },
      error: {
        backgroundColor: "#FEF2F2",
        borderColor: "#FECACA",
        color: "#991B1B",
      },
      warning: {
        backgroundColor: "#FFFBEB",
        borderColor: "#FEF3C7",
        color: "#92400E",
      },
      info: {
        backgroundColor: "#EFF6FF",
        borderColor: "#DBEAFE",
        color: "#1E40AF",
      },
    },
  },
  defaultVariants: {
    variant: "info",
  },
});

const IconWrapper = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
});

const Content = styled("div", {
  flex: 1,
});

const CloseButton = styled("button", {
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "4px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "inherit",
  opacity: 0.6,
  transition: "opacity 0.2s",
  "&:hover": {
    opacity: 1,
  },
});

const IconImage = styled("img", {
  width: "20px",
  height: "20px",
});

interface AlertProps {
  variant?: "success" | "error" | "warning" | "info";
  onClose?: () => void;
  children: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({
  variant = "info",
  onClose,
  children,
}) => {
  const getIcon = () => {
    switch (variant) {
      case "success":
        return "/Icon4.png";
      case "error":
        return "/Icon3.png";
      case "warning":
        return "/Icon2.png";
      case "info":
        return "/Icon.png";
      default:
        return "/Icon.png";
    }
  };

  return (
    <AlertContainer variant={variant}>
      <IconWrapper>
        <IconImage src={getIcon()} alt={variant} />
      </IconWrapper>
      <Content>{children}</Content>
      {onClose && (
        <CloseButton onClick={onClose}>
          <X size={16} weight="bold" />
        </CloseButton>
      )}
    </AlertContainer>
  );
};

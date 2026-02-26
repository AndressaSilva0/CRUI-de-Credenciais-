import React from "react";
import { styled } from "@stitches/react";

const SwitchRoot = styled("button", {
  all: "unset",
  width: 36,
  height: 20,
  backgroundColor: "#E2E8F0",
  borderRadius: "9999px",
  position: "relative",
  cursor: "pointer",
  transition: "background-color 200ms",
  "&[data-state='checked']": { backgroundColor: "#0052CC" },
});

const SwitchThumb = styled("span", {
  display: "block",
  width: 16,
  height: 16,
  backgroundColor: "white",
  borderRadius: "9999px",
  transition: "transform 200ms",
  transform: "translateX(2px)",
  willChange: "transform",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
  "&[data-state='checked']": { transform: "translateX(18px)" },
});

interface ToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onCheckedChange,
  label,
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <SwitchRoot
        data-state={checked ? "checked" : "unchecked"}
        onClick={() => onCheckedChange(!checked)}
      >
        <SwitchThumb data-state={checked ? "checked" : "unchecked"} />
      </SwitchRoot>
      {label && (
        <span
          style={{
            fontSize: "13px",
            fontWeight: "600",
            color: checked ? "#0F172A" : "#64748B",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};

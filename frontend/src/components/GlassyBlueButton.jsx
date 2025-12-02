import React from "react";
import { Button } from "primereact/button";

export default function GlassyBlueButton({
  label,
  icon,
  severity = "primary",
  loading = false,
  onClick,
  className = "",
  disabled = false,
}) {
  const baseStyle = "glass-btn-primary";
  return (
    <Button
      label={label}
      icon={icon}
      severity={severity}
      loading={loading}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${className}`}
    />
  );
}
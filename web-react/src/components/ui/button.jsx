import { forwardRef } from "react";

const gayaDasar = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  borderRadius: 8,
  border: "1px solid transparent",
  background: "#18181b",
  color: "#fafafa",
  fontSize: 15,
  fontWeight: 600,
  lineHeight: 1.4,
  padding: "10px 16px",
  cursor: "pointer",
};

// Padanan shadcn/ui <Button> (varian default).
export const Button = forwardRef(function Button({ style, ...props }, ref) {
  return <button ref={ref} style={{ ...gayaDasar, ...style }} {...props} />;
});

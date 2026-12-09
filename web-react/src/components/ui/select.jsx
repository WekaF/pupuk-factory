import { forwardRef } from "react";

const gayaDasar = {
  borderRadius: 8,
  border: "1px solid #d4d4d8",
  background: "#fff",
  fontSize: 15,
  lineHeight: 1.4,
  padding: "8px 12px",
  color: "#18181b",
  width: "100%",
  boxSizing: "border-box",
};

// Padanan shadcn/ui <Select>: select tunggal dengan gaya dasar.
export const Select = forwardRef(function Select({ style, ...props }, ref) {
  return <select ref={ref} style={{ ...gayaDasar, ...style }} {...props} />;
});

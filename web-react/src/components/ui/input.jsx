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

// Padanan shadcn/ui <Input>: input tunggal dengan gaya dasar.
export const Input = forwardRef(function Input({ style, ...props }, ref) {
  return <input ref={ref} style={{ ...gayaDasar, ...style }} {...props} />;
});

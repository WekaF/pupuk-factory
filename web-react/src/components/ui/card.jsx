const gayaCard = {
  borderRadius: 12,
  border: "1px solid #e4e4e7",
  background: "#fff",
  padding: 16,
  boxShadow: "0 1px 2px rgba(0,0,0,.05)",
};

export function Card({ style, ...props }) {
  return <div style={{ ...gayaCard, ...style }} {...props} />;
}

export function CardHeader({ style, ...props }) {
  return <div style={{ marginBottom: 8, ...style }} {...props} />;
}

export function CardTitle({ style, ...props }) {
  return <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, ...style }} {...props} />;
}

export function CardContent({ style, ...props }) {
  return <div style={{ fontSize: 15, ...style }} {...props} />;
}

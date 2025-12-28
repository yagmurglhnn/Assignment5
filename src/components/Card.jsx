export default function Card({ children }) {
  return (
    <div
      style={{
        backgroundColor: "#ffe6ee",
        border: "1px solid #f199b3",
        padding: "18px",
        marginBottom: "18px",
        borderRadius: "12px",
      }}
    >
      {children}
    </div>
  );
}

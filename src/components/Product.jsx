import Card from "./Card";

export default function Product({ title, price }) {
  return (
    <Card>
      <h3
        style={{
          marginBottom: "8px",
          color: "#c2185b",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          margin: 0,
          color: "#ad1457",
          fontWeight: "500",
        }}
      >
        Price: ${price}
      </p>
    </Card>
  );
}

export default function StarRating({ rating, size = 14 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          style={{
            fontSize: size,
            color: i <= Math.round(rating) ? "#f59e0b" : "#D1D5DB",
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

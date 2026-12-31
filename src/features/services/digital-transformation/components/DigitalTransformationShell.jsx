export function Shell({ children, style = {}, maxWidth = "1280px" }) {
  return (
    <div
      style={{
        width: `min(100% - 2.5rem, ${maxWidth})`,
        marginInline: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

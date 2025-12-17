export function formatDate(dt: number) {
  const date = new Date(dt * 1000);
  const day = date.toLocaleDateString("en-US", { weekday: "long" });
  const fullDate = date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return { day, fullDate };
}

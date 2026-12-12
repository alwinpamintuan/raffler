// Cosmetic only. The winner is selected separately with Web Crypto.
export function shufflePreview(people) {
  const order = people.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

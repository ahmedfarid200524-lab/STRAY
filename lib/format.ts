export const money = (n: number) => `${n.toFixed(2).replace(/\.00$/, "")}$`;

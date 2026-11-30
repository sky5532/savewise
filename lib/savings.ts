import { getSession } from "./auth";

export type Goal = { name: string; targetKobo: number; savedKobo: number };
export type Deposit = {
  id: string;
  goal: string;
  amountKobo: number;
  date: string;
};

type Store = "goals" | "deposits";

// Each account gets its own data in this browser.
const keyFor = (store: Store) =>
  `savewise.${store}.${getSession()?.user.id ?? "guest"}`;

function read<T>(store: Store): T[] {
  try {
    return JSON.parse(localStorage.getItem(keyFor(store)) || "[]") as T[];
  } catch {
    return [];
  }
}

export const getGoals = () => read<Goal>("goals");
export const getDeposits = () => read<Deposit>("deposits");
export const getBalanceKobo = () =>
  getDeposits().reduce((sum, d) => sum + d.amountKobo, 0);

export function recordDeposit(input: {
  goal: string;
  targetKobo: number;
  amountKobo: number;
}) {
  const goals = getGoals();
  const existing = goals.find((g) => g.name === input.goal);
  if (existing) {
    existing.savedKobo += input.amountKobo;
  } else {
    goals.push({
      name: input.goal,
      targetKobo: input.targetKobo,
      savedKobo: input.amountKobo,
    });
  }

  const deposits: Deposit[] = [
    {
      id: crypto.randomUUID(),
      goal: input.goal,
      amountKobo: input.amountKobo,
      date: new Date().toISOString(),
    },
    ...getDeposits(),
  ];

  localStorage.setItem(keyFor("goals"), JSON.stringify(goals));
  localStorage.setItem(keyFor("deposits"), JSON.stringify(deposits));
  return getBalanceKobo();
}
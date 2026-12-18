import { ChartRepository } from "./repository";
import { SqliteChartRepository } from "./sqliteRepository";

const globalForDb = globalThis as unknown as {
  __menhBanRepo?: ChartRepository;
};

export function getChartRepository(): ChartRepository {
  if (!globalForDb.__menhBanRepo) {
    globalForDb.__menhBanRepo = new SqliteChartRepository();
  }
  return globalForDb.__menhBanRepo;
}

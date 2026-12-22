import type { AirlineId, Airport } from "../core/types";

/**
 * Invented airlines on real networks (R-22, R-23). Checked 2026-12-22 against the airline tables of each airport's
 * Wikipedia article and, for Buffalo, buffaloairport.com. Only year-round routes the game uses are listed.
 */
export const AIRLINES: Record<AirlineId, { name: string; real: string; hubs: Airport[]; routes: [Airport, Airport][] }> = {
  peachline: {
    name: "Peachline", real: "Delta Air Lines", hubs: ["atl", "dtw"],
    routes: [["sfo", "atl"], ["sfo", "dtw"], ["dtw", "atl"], ["dtw", "buf"], ["dtw", "tvc"], ["atl", "mco"], ["dtw", "mco"]],
  },
  unison: {
    name: "Unison Air", real: "United Airlines", hubs: ["sfo", "ord"],
    routes: [["sfo", "ord"], ["ord", "atl"], ["ord", "buf"], ["ord", "tvc"]],
  },
  amerigo: {
    name: "Amerigo", real: "American Airlines", hubs: ["ord"],
    routes: [["sfo", "ord"], ["ord", "atl"], ["ord", "buf"], ["ord", "tvc"]],
  },
  critter: { name: "Critter Air", real: "Frontier Airlines", hubs: [], routes: [["dtw", "atl"]] },
};

export const CITY: Record<Airport, string> = {
  sfo: "San Francisco", ord: "Chicago", dtw: "Detroit", atl: "Atlanta", buf: "Buffalo",
  tvc: "Traverse City", mco: "Orlando",
};

export const flies = (airline: AirlineId, from: Airport, to: Airport) =>
  AIRLINES[airline].routes.some(([a, b]) => a === from && b === to);

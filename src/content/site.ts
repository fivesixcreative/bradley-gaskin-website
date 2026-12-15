import data from "./site.json";

export const site = data;
export type Track = (typeof data.album.tracks)[number];
export type Single = (typeof data.singles)[number];

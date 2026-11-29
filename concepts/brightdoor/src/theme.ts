export type Theme = "receipt" | "signs";
export const THEME: Theme = import.meta.env.VITE_THEME === "signs" ? "signs" : "receipt";

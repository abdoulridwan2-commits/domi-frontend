import { createContext, useContext } from "react";

export const Contexte = createContext(null);
export const useAuth = () => useContext(Contexte);

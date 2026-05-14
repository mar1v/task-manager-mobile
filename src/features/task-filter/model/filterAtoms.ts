import type { FilterValue } from "@/entities/task";
import { atom } from "jotai";

export const filterAtom = atom<FilterValue>("all");
export const searchAtom = atom<string>("");
export const isAddModalOpenAtom = atom<boolean>(false);

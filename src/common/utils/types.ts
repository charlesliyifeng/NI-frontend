export interface Dictionary<T> {
    [Key: string]: T;
}

/**
 * Make one property in T required
 */
export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

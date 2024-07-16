export interface Dictionary<T> {
    [Key: string]: T;
}

/**
 * Make one property in T required
 */
export type WithRequired<T, K extends keyof T> = Partial<T> & { [P in K]-?: T[P] };

export interface ListResponse<T> {
    count: number;
    next: string;
    previous: string;
    results: T[];
}

export interface DayProgress {
    [goalIndex: number]: boolean;
}

export interface ProgressMap {
    [letter: string]: boolean[]; // e.g. "A": [true, false, true]
}

export interface BadgeMap {
    [letter: string]: boolean; // e.g. "A": true
}

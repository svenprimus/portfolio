import { Service } from '@angular/core';

@Service()
/** Tracks scroll positions to determine the user's scroll direction. */
export class ScrollService {
    /** Most recently captured vertical scroll position. */
    lastScroll: number = window.scrollY;

    /** Captures the current vertical scroll position as the reference point. */
    snapshot() {
        this.lastScroll = window.scrollY;
    }

    /**
     * Determines whether the latest scroll position moved upward.
     * @returns True when the current position is above the previous one.
     */
    isScrollingUp(): boolean {
        const scroll = window.scrollY;
        const upwards = scroll < this.lastScroll;
        this.lastScroll = scroll;
        return upwards;
    }
}

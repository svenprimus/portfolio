import { Service, signal } from '@angular/core';

@Service()
/** Holds shared dark-theme state for pages and site chrome. */
export class DarkService {
    /** Whether the current page requires the dark theme. */
    requiresDark = signal<boolean>(false);
    /** Whether the footer should use its dark appearance. */
    footerDark = signal<boolean>(false);
    /** Whether the header's social area needs its minimum dark background. */
    socialMinBg = signal<boolean>(false);

    /** Sets whether the active page requires a dark theme. */
    setDarkRequired(isDarkRequired: boolean) {
        this.requiresDark.set(isDarkRequired);
    }

    /** Returns whether the active page requires a dark theme. */
    getDarkRequired() {
        return this.requiresDark();
    }

    /** Sets whether the footer should use its dark appearance. */
    setFooterDark(isDarkRequired: boolean) {
        this.footerDark.set(isDarkRequired);
    }

    /** Sets whether the header's social area needs its minimum dark background. */
    setSocialMinBg(isDarkRequired: boolean) {
        this.socialMinBg.set(isDarkRequired);
    }
}

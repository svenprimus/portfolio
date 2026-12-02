import { Service, signal } from '@angular/core';

@Service()
/** Stores shared header visibility and positioning preferences. */
export class HeaderService {
    /** Whether desktop social links are shown in the header. */
    showSocialsDesktop = signal<boolean>(true);
    /** Whether the header uses fixed positioning. */
    isFixed = signal<boolean>(true);

    /** Sets whether social links are shown in the desktop header. */
    showSocialsOnDesktop(showSocialsOnDesktop: boolean) {
        this.showSocialsDesktop.set(showSocialsOnDesktop);
    }

    /** Sets whether the header uses fixed positioning. */
    setFixed(isFixed: boolean) {
        this.isFixed.set(isFixed);
    }
}

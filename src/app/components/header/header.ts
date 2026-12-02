import { Component, inject, signal } from '@angular/core';
import { Socials } from '../elements/socials/socials';
import { Logo } from '../elements/logo/logo';
import { HeaderList } from '../elements/header-list/header-list';
import { HeaderService } from '../../services/header-service';
import { DarkService } from '../../services/dark-service';

@Component({
    imports: [Socials, Logo, HeaderList],
    selector: 'app-header',
    host: { '(window:scroll)': 'fadeInOut()', '(window:scrollend)': 'fadeAfterTimeout()' },
    styleUrl: './header.scss',
    templateUrl: './header.html',
})
/** Renders the responsive site header and its scroll-driven visibility. */
export class Header {
    /** Shared header visibility and positioning settings. */
    headerService = inject(HeaderService);
    /** Shared theme settings used by the header background. */
    darkService = inject(DarkService);
    /** Current opacity of the header. */
    opacity = signal<number>(1.0);
    /** Current header background color. */
    bg = signal<string>('transparent');
    /** CSS pointer-events value for the current header state. */
    pointerEvents: string = 'all';
    /** Last recorded vertical scroll position. */
    lastY: number | null = null;
    /** Timestamp of the latest handled scroll event. */
    lastScrollEvent: number = 0;
    /** Whether the page is currently near its top. */
    isAtTop: boolean = true;

    /** Base navigation element classes for the mobile menu. */
    classListNavMobile = 'header-nav-mobile';
    /** Class added to show the mobile dropdown. */
    classMobileDropdown = 'dropdown';

    /** Updates header opacity and background based on the scroll position. */
    fadeInOut() {
        const scroll = window.scrollY;
        this.lastY ??= scroll;
        const delta = scroll - this.lastY;
        this.opacity.set(Math.max(0, Math.min(1, this.opacity() - delta / (2 * 80))));
        this.lastY = scroll;
        const bgOpacity = Math.max(0, Math.min(Math.round(255 * 0.85), Math.round((scroll / (2 * 80)) * 255)));
        const minBackground = this.darkService.socialMinBg() ? '#0e101380' : 'transparent';
        this.isAtTop = scroll < 10;
        this.bg.set(this.isAtTop ? minBackground : '#0e1013' + bgOpacity.toString(16));
        this.pointerEvents = this.opacity() < 0.2 ? 'none' : 'all';
        this.setLastScrollEvent();
    }

    /** Restores the header after interaction when the page is not at the top. */
    fadeIn() {
        if (!this.isAtTop) {
            this.bg.set('#0e1013d9');
            this.opacity.set(1.0);
            this.pointerEvents = 'all';
        }
    }

    /** Hides the header after scrolling has remained idle for five seconds. */
    fadeAfterTimeout() {
        setTimeout(() => {
            if (Date.now() - this.lastScrollEvent > 5000 && this.bg() !== 'transparent' && !this.isAtTop) {
                this.bg.set('transparent');
                this.opacity.set(0);
                this.pointerEvents = 'none';
                this.setLastScrollEvent();
            }
        }, 5000);
    }

    /** Records the current time as the most recent scroll activity. */
    setLastScrollEvent() {
        this.lastScrollEvent = Date.now();
    }

    /** Adds the mobile dropdown class to reveal the navigation menu. */
    showMenu() {
        this.classListNavMobile += ` ${this.classMobileDropdown}`;
    }

    /** Removes the mobile dropdown class to hide the navigation menu. */
    hideMenu() {
        this.classListNavMobile = this.classListNavMobile.replace(` ${this.classMobileDropdown}`, '');
    }
}

import { Component, inject } from '@angular/core';
import { DarkService } from '../../services/dark-service';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Displays the legal information page and applies the dark page-footer styles
 * while it is active.
 */
@Component({
    imports: [TranslatePipe],
    selector: 'app-content-legal',
    styleUrl: './content-legal.scss',
    templateUrl: './content-legal.html',
})
export class ContentLegal {
    /**
     * Provides access to shared footer and social-background theme settings.
     */
    darkService = inject(DarkService);

    /**
     * Enables dark footer and minimal social background for this page.
     */
    constructor() {
        this.darkService.setFooterDark(true);
        this.darkService.setSocialMinBg(true);
    }

    /**
     * Restores the default footer and social-background theme settings when
     * the legal page is removed.
     *
     * @returns {void}
     */
    ngOnDestroy() {
        this.darkService.setFooterDark(false);
        this.darkService.setSocialMinBg(false);
    }
}

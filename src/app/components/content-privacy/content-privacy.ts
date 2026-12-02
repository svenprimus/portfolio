import { Component, inject } from '@angular/core';
import { DarkService } from '../../services/dark-service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    imports: [TranslatePipe],
    selector: 'app-content-privacy',
    styleUrl: './content-privacy.scss',
    templateUrl: './content-privacy.html',
})
/** Displays the privacy policy and applies its page-specific footer styling. */
export class ContentPrivacy {
    /** Provides shared footer and social-background theme settings. */
    darkService = inject(DarkService);

    /** Enables the dark footer and minimal social background for this page. */
    constructor() {
        this.darkService.setFooterDark(true);
        this.darkService.setSocialMinBg(true);
    }

    /** Restores the default footer and social-background theme on removal. */
    ngOnDestroy() {
        this.darkService.setFooterDark(false);
        this.darkService.setSocialMinBg(false);
    }
}

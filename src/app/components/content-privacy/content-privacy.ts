import { Component, inject } from '@angular/core';
import { DarkService } from '../../services/dark-service';

@Component({
    imports: [],
    selector: 'app-content-privacy',
    styleUrl: './content-privacy.scss',
    templateUrl: './content-privacy.html',
})
export class ContentPrivacy {
    darkService = inject(DarkService);

    constructor() {
        this.darkService.setFooterDark(true);
        this.darkService.setSocialMinBg(true);
    }

    ngOnDestroy() {
        this.darkService.setFooterDark(false);
        this.darkService.setSocialMinBg(false);
    }
}

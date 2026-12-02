import { Component, computed, inject } from '@angular/core';
import { Logo } from '../elements/logo/logo';
import { isActive, Router, RouterLink } from '@angular/router';
import { DarkService } from '../../services/dark-service';
import { TranslatePipe } from '@ngx-translate/core';
import { MobileService } from '../../services/mobile-service';

@Component({
    imports: [Logo, RouterLink, TranslatePipe],
    selector: 'app-footer',
    styleUrl: './footer.scss',
    templateUrl: './footer.html',
})
/** Renders the site footer and derives its theme and active-page state. */
export class Footer {
    private router = inject(Router);
    /** Shared footer theme settings. */
    readonly darkService = inject(DarkService);
    /** Device capability information used by footer interactions. */
    readonly mobile = inject(MobileService);

    /** Footer background color derived from the active theme setting. */
    colorMode = computed(() => {
        return this.darkService.footerDark() ? '#0e1013' : '#f8f9fa';
    });

    /** Whether the current route is within the project detail section. */
    isProjectPageActive = isActive('/projects', this.router, {
        paths: 'subset',
        queryParams: 'ignored',
        fragment: 'ignored',
        matrixParams: 'ignored',
    });
}

import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';
import { MobileService } from './mobile-service';

@Service()
/** Navigates between application routes with optional mobile-friendly delay. */
export class NavigateService {
    private router = inject(Router);
    private mobile = inject(MobileService);

    /**
     * Navigates to a route after an optional interaction delay.
     * @param path Route path to navigate to.
     * @param value Optional route parameter appended to the path.
     * @param fragment Optional URL fragment to activate.
     * @param delay Delay in milliseconds for devices without hover support.
     */
    navigate(path: string, value?: string, fragment?: string, delay?: number) {
        setTimeout(
            () => {
                this.router.navigate(value ? [path, value] : [path], fragment ? { fragment: fragment } : undefined);
            },
            this.mobile.canHover() ? 0 : (delay ?? 0)
        );
    }
}

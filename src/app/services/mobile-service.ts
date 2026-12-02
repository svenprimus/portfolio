import { Service, signal } from '@angular/core';

@Service()
/** Exposes device input capabilities used to tailor interactions. */
export class MobileService {
    /** Whether the current device supports hover interactions. */
    canHover = signal<boolean>(window.matchMedia('(hover: hover)').matches);
}

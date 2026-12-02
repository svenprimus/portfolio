import { Component, inject, input, output } from '@angular/core';
import { DarkService } from '../../../services/dark-service';

@Component({
    imports: [],
    selector: 'app-logo',
    styleUrl: './logo.scss',
    templateUrl: './logo.html',
})
/** Displays the site logo with optional theme and footer variants. */
export class Logo {
    /** Provides the current page theme. */
    darkService = inject(DarkService);
    /** Optional override for rendering the light logo variant. */
    light = input<boolean | undefined>(undefined);
    /** Whether the logo is rendered in the footer. */
    isFooter = input<boolean>(false);
    /** Emits when the logo interaction has completed. */
    done = output<boolean>();
}

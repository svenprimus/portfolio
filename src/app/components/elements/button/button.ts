import { Component, input } from '@angular/core';

@Component({
    imports: [],
    selector: 'app-button',
    styleUrl: './button.scss',
    templateUrl: './button.html',
})
/** Reusable button with configurable theme, width, blend, and native type. */
export class Button {
    /** Whether the button uses the dark visual style. */
    readonly isDark = input.required<boolean>();
    /** Minimum width applied to the button. */
    readonly minWidth = input<string>('0');
    /** Whether the button uses a blended background treatment. */
    readonly blend = input<boolean>(false);
    /** Whether the button is disabled. */
    readonly disabled = input<boolean>(false);
    /** Native button type used by the template. */
    readonly buttonType = input<'button' | 'submit'>('button');
}

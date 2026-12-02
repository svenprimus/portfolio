import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    imports: [TranslatePipe],
    selector: 'app-testimonial',
    styleUrl: './testimonial.scss',
    templateUrl: './testimonial.html',
})
/** Displays a testimonial with alternating artwork and rotation. */
export class Testimonial {
    /** Number of testimonial instances created so far. */
    static count: number = 0;
    /** Rotation applied to the most recently assigned alternating card. */
    static lastRotation: number = 4;
    /** Rotation applied to this testimonial card. */
    rotation: number = -4;
    /** Decorative image selected for this testimonial. */
    imgSrc: string | null = null;
    /** Testimonial author's name. */
    readonly author = input.required<string>();
    /** Testimonial author's role or relationship. */
    readonly role = input.required<string>();
    /** Author's LinkedIn profile URL. */
    readonly linkedInUrl = input.required<string>();

    /** Assigns alternating decorative artwork and card rotation. */
    constructor() {
        Testimonial.count++;
        const isUneven = Testimonial.count % 2 != 0;
        this.imgSrc = isUneven
            ? './assets/design/03_stickers/02_testimonials/A.webp'
            : './assets/design/03_stickers/02_testimonials/B.webp';
        this.rotation = isUneven ? -1 * Testimonial.lastRotation : 0;
        Testimonial.lastRotation = isUneven ? this.rotation : Testimonial.lastRotation;
    }
}

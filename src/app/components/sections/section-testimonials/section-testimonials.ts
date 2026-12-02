import { Component, ElementRef, inject } from '@angular/core';
import { Testimonial } from '../../elements/testimonial/testimonial';
import { TranslatePipe } from '@ngx-translate/core';
import { ScrollService } from '../../../services/scroll-service';

@Component({
    imports: [Testimonial, TranslatePipe],
    selector: 'app-section-testimonials',
    styleUrl: './section-testimonials.scss',
    templateUrl: './section-testimonials.html',
})
/** Renders the testimonials and triggers their viewport animation. */
export class SectionTestimonials {
    /** Tracks scroll direction for the section's animation behavior. */
    scroll = inject(ScrollService);

    private el = inject(ElementRef);
    private observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                this.scroll.snapshot();
            } else if (this.scroll.isScrollingUp()) {
                entry.target.classList.remove('animate');
            }
        });
    });

    /** Observes the section after view creation to start its animation. */
    ngAfterViewInit(): void {
        const element = this.el.nativeElement.querySelector('.section-testimonials');
        this.observer.observe(element);
    }

    /** Stops observing the section when the component is destroyed. */
    ngOnDestroy(): void {
        this.observer.disconnect();
    }
}

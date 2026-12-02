import { Component, ElementRef, inject } from '@angular/core';
import { Button } from '../../elements/button/button';
import { TranslatePipe } from '@ngx-translate/core';
import { NavigateService } from '../../../services/navigate-service';
import { ScrollService } from '../../../services/scroll-service';

@Component({
    imports: [Button, TranslatePipe],
    selector: 'app-section-projects',
    styleUrl: './section-projects.scss',
    templateUrl: './section-projects.html',
})
/** Renders the project showcase and triggers its viewport animation. */
export class SectionProjects {
    /** Navigation actions used by project links. */
    nav = inject(NavigateService);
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
        const element = this.el.nativeElement.querySelector('.section-projects');
        this.observer.observe(element);
    }

    /** Stops observing the section when the component is destroyed. */
    ngOnDestroy(): void {
        this.observer.disconnect();
    }
}

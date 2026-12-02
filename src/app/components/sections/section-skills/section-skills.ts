import { Component, ElementRef, inject, signal } from '@angular/core';
import { Skill } from '../../elements/skill/skill';
import { TranslatePipe } from '@ngx-translate/core';
import { MobileService } from '../../../services/mobile-service';
import { ScrollService } from '../../../services/scroll-service';

@Component({
    imports: [Skill, TranslatePipe],
    selector: 'app-section-skills',
    styleUrl: './section-skills.scss',
    templateUrl: './section-skills.html',
})
/** Renders the skills list and its interactive layered peel effect. */
export class SectionSkills {
    /** Highest visible layer of the layered skills artwork. */
    visibleLayerNow = signal<number>(3);
    /** Provides device capability information for touch interactions. */
    mobile = inject(MobileService);
    /** Tracks scroll direction for the section's animation behavior. */
    scroll = inject(ScrollService);

    /** Skill keys rendered by the skills section. */
    skills = [
        'js',
        'ts',
        'cpp',
        'html',
        'css',
        'scss',
        'angular',
        'supabase',
        'rest',
        'docker',
        'git',
        'jira',
        'scrum',
        'figma',
    ];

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

    /** Observes the skills section after view creation to start its animation. */
    ngAfterViewInit(): void {
        const element = this.el.nativeElement.querySelector('.skills-column-wrapper');
        this.observer.observe(element);
    }

    /** Stops observing the section when the component is destroyed. */
    ngOnDestroy(): void {
        this.observer.disconnect();
    }

    /** Toggles the layered artwork between peeled and fully stacked states. */
    togglePeel() {
        if (this.visibleLayerNow() == 3) {
            this.peelOff();
        } else {
            this.stickOn();
        }
    }

    /** Animates the skills artwork peeling away to its bottom layer. */
    peelOff() {
        setTimeout(() => {
            this.visibleLayerNow.set(2);
        }, 100);

        setTimeout(() => {
            this.visibleLayerNow.set(1);
        }, 200);
    }

    /** Animates the skills artwork returning to its fully stacked state. */
    stickOn() {
        setTimeout(() => {
            this.visibleLayerNow.set(2);
        }, 100);

        setTimeout(() => {
            this.visibleLayerNow.set(3);
        }, 200);
    }
}

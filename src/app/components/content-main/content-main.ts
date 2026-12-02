import { Component, inject } from '@angular/core';
import { SectionHero } from '../sections/section-hero/section-hero';
import { SectionAbout } from '../sections/section-about/section-about';
import { SectionSkills } from '../sections/section-skills/section-skills';
import { SectionProjects } from '../sections/section-projects/section-projects';
import { SectionTestimonials } from '../sections/section-testimonials/section-testimonials';
import { SectionContact } from '../sections/section-contact/section-contact';
import { DarkService } from '../../services/dark-service';
import { HeaderService } from '../../services/header-service';

@Component({
    imports: [SectionHero, SectionAbout, SectionSkills, SectionProjects, SectionTestimonials, SectionContact],
    selector: 'app-content-main',
    styleUrl: './content-main.scss',
    templateUrl: './content-main.html',
})
/** Composes the sections shown on the portfolio's home page. */
export class ContentMain {
    /** Controls the page-wide dark theme. */
    darkService = inject(DarkService);
    /** Controls the header's visibility and positioning. */
    headerService = inject(HeaderService);

    /** Applies home-page theme and header settings when the view initializes. */
    ngOnInit() {
        this.darkService.setDarkRequired(false);
        this.headerService.showSocialsOnDesktop(true);
        this.headerService.setFixed(true);
    }
}

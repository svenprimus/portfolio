import { Component, computed, inject } from '@angular/core';
import { ProfileFigure } from '../../elements/profile-figure/profile-figure';
import { Button } from '../../elements/button/button';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MobileService } from '../../../services/mobile-service';
import { NavigateService } from '../../../services/navigate-service';

@Component({
    imports: [ProfileFigure, Button, TranslatePipe],
    selector: 'app-section-hero',
    styleUrl: './section-hero.scss',
    templateUrl: './section-hero.html',
})
/** Renders the introductory hero section and its localized content. */
export class SectionHero {
    /** Provides the active language for translated hero content. */
    translate = inject(TranslateService);
    /** Provides device capability information for hero interactions. */
    mobile = inject(MobileService);
    /** Navigation actions used by the hero calls to action. */
    nav = inject(NavigateService);
    
    /** Whether the currently active language is German. */
    isDE = computed(()=>{
        return this.translate.currentLang() === 'de';
    });
}

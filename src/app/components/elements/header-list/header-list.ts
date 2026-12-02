import { Component, inject, output } from '@angular/core';
import { Logo } from '../logo/logo';
import { HeaderService } from '../../../services/header-service';
import { TranslatePipe } from '@ngx-translate/core';
import { TranslationService } from '../../../services/translation-service';
@Component({
    imports: [Logo, TranslatePipe],
    selector: 'app-header-list',
    styleUrl: './header-list.scss',
    templateUrl: './header-list.html',
})
/** Provides the responsive navigation links and language controls. */
export class HeaderList {
    /** Shared state and actions for the site header. */
    headerService = inject(HeaderService);
    /** Language selection and translation actions. */
    myTranslationService = inject(TranslationService);
    /** Emits when the navigation interaction has completed. */
    done = output<boolean>();
}

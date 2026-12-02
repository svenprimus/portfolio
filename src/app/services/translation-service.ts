import { inject, Service, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Service()
/** Persists and applies the selected application language. */
export class TranslationService {
    private translate = inject(TranslateService);
    /** Slider position corresponding to the selected language. */
    languageSliderValue = signal<number>(0);
    /** Language code loaded from or saved to browser storage. */
    savedLanguage = signal<string | null>(null);

    /** Restores the saved language when the service is created. */
    constructor() {
        this.savedLanguage.set(localStorage.getItem('language'));
        if (this.savedLanguage()) {
            this.useLanguage(this.savedLanguage());
        }
    }

    /**
     * Applies and persists a supported non-null language selection.
     * @param language Language code to activate, or null to leave unchanged.
     */
    useLanguage(language: string | null): void {
        if (language !== null) {
            this.languageSliderValue.set(language === 'de' ? 1 : 0);
            this.translate.use(language);
            localStorage.setItem('language', language);
        }
    }

    /** Switches between English and German. */
    toggleLanguage() {
        this.useLanguage(this.languageSliderValue() === 1 ? 'en' : 'de');
    }
}

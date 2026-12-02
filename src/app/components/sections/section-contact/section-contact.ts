import { Component, ElementRef, inject, signal } from '@angular/core';
import { Button } from '../../elements/button/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ValidatorService } from '../../../services/validator-service';
import { ContactService } from '../../../services/contact-service';
import { MobileService } from '../../../services/mobile-service';
import { ScrollService } from '../../../services/scroll-service';
import { RouterLink } from '@angular/router';

@Component({
    imports: [Button, ReactiveFormsModule, TranslatePipe, RouterLink],
    selector: 'app-section-contact',
    styleUrl: './section-contact.scss',
    templateUrl: './section-contact.html',
})
/** Renders the validated contact form and its submission feedback. */
export class SectionContact {
    private translate = inject(TranslateService);
    /** Provides the contact form's custom validators. */
    validator = inject(ValidatorService);
    /** Sends valid contact form submissions. */
    contactService = inject(ContactService);
    /** Provides device capability information for interaction timing. */
    mobile = inject(MobileService);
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

    /** Observes the contact section after view creation to start its animation. */
    ngAfterViewInit(): void {
        const element = this.el.nativeElement.querySelector('.section-contact-content');
        this.observer.observe(element);
    }

    /** Stops observing the section when the component is destroyed. */
    ngOnDestroy(): void {
        this.observer.disconnect();
    }

    /** Whether the submission feedback popup is visible. */
    isPopup = signal<boolean>(false);
    /** Whether the visible popup is currently fading out. */
    isPopupFading = signal<boolean>(false);
    /** Message displayed by the submission feedback popup. */
    popupMsg = signal<string>('');

    /** Validation feedback messages for each text field. */
    errorStr = {
        name: signal<string | undefined>(undefined),
        email: signal<string | undefined>(undefined),
        message: signal<string | undefined>(undefined),
    };

    /** Last entered values retained when field validation reports an error. */
    valueStr = {
        name: signal<string | undefined>(undefined),
        email: signal<string | undefined>(undefined),
        message: signal<string | undefined>(undefined),
    };

    /** Contact form controls and their synchronous validation rules. */
    contactForm = new FormGroup({
        name: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                this.validator.customFullNameValidator(),
                this.validator.customNameValidator(),
            ],
            updateOn: 'blur',
        }),
        email: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required, this.validator.customMailValidator()],
        }),
        message: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required, Validators.minLength(20)],
        }),
        policy: new FormControl(false, {
            nonNullable: true,
            validators: [Validators.requiredTrue],
        }),
    });

    /**
     * Displays a message popup and hides it after a short delay.
     * @param msg Text to show in the popup.
     */
    showPopup(msg: string) {
        this.popupMsg.set(msg);
        this.isPopup.set(true);
        setTimeout(() => {
            this.isPopupFading.set(true);
        }, 4000);
        setTimeout(() => {
            this.isPopupFading.set(false);
            this.isPopup.set(false);
        }, 5000);
    }

    /** Validates and submits the contact form, displaying the result. */
    formSubmit() {
        setTimeout(
            () => {
                if (this.contactForm.invalid) {
                    this.contactForm.markAllAsTouched();
                    return;
                }
                this.contactService.sendMessage(this.contactForm.getRawValue()).subscribe({
                    next: (response) => {
                        if (response.success) {
                            this.showPopup('Thanks for reaching out!');
                            this.resetForm();
                        }
                    },
                    error: () => {
                        this.showPopup('Something went wrong.');
                    },
                });
            },
            this.mobile.canHover() ? 0 : 100
        );
    }

    /**
     * Restores a previously entered value when its field receives focus.
     * @param path Form control name to restore.
     */
    onInputFocus(path: string) {
        if (path in this.valueStr) {
            const value = this.valueStr[path as keyof typeof this.errorStr]();
            if (value) {
                this.contactForm.get(path)?.patchValue(value);
            }
        }
    }

    /** Resets contact form controls, retained values, and validation messages. */
    resetForm() {
        this.contactForm.reset();
        this.valueStr.name.set(undefined);
        this.valueStr.email.set(undefined);
        this.valueStr.message.set(undefined);
        this.errorStr.name.set(undefined);
        this.errorStr.email.set(undefined);
        this.errorStr.message.set(undefined);
        this.contactForm.get('name')?.patchValue('');
        this.contactForm.get('email')?.patchValue('');
        this.contactForm.get('message')?.patchValue('');
    }

    /** Updates the name field's validation feedback when focus leaves it. */
    onNameBlur() {
        const pathRef = this.contactForm.get('name');
        switch (true) {
            case pathRef?.hasError('required'):
                this.errorStr.name.set(this.translate.instant('section-contact.error.name-empty'));
                break;
            case pathRef?.hasError('fullName'):
                this.errorStr.name.set(this.translate.instant('section-contact.error.name-full'));
                break;
            case pathRef?.hasError('namePattern'):
                this.errorStr.name.set(this.translate.instant('section-contact.error.name-pattern'));
                break;
            default:
                this.errorStr.name.set(undefined);
                break;
        }
        this.valueStr.name.set(pathRef ? pathRef.value : undefined);
        if (this.errorStr.name()) {
            pathRef?.patchValue('');
        }
    }

    /** Updates the email field's validation feedback when focus leaves it. */
    onMailBlur() {
        const pathRef = this.contactForm.get('email');
        switch (true) {
            case pathRef?.hasError('required'):
                this.errorStr.email.set(this.translate.instant('section-contact.error.email-empty'));
                break;
            case pathRef?.hasError('emailPattern'):
                this.errorStr.email.set(this.translate.instant('section-contact.error.email-pattern'));
                break;
            default:
                this.errorStr.email.set(undefined);
                break;
        }
        this.valueStr.email.set(pathRef ? pathRef.value : undefined);
        if (this.errorStr.email()) {
            pathRef?.patchValue('');
        }
    }

    /** Updates the message field's validation feedback when focus leaves it. */
    onMsgBlur() {
        const pathRef = this.contactForm.get('message');
        switch (true) {
            case pathRef?.hasError('required'):
                this.errorStr.message.set(this.translate.instant('section-contact.error.message-empty'));
                break;
            case pathRef?.hasError('minlength'):
                this.errorStr.message.set(this.translate.instant('section-contact.error.message-minLength'));
                break;
            default:
                this.errorStr.message.set(undefined);
                break;
        }
        this.valueStr.message.set(pathRef ? pathRef.value : undefined);
        if (this.errorStr.message()) {
            pathRef?.patchValue('');
        }
    }

    /**
     * Moves focus to the next enabled text field when Enter is pressed.
     * @param event Keyboard event from the current form field.
     */
    focusNext(event: KeyboardEvent) {
        if (event.key === 'Enter') {
            event.preventDefault();

            const current = event.target as HTMLElement;
            const form = current.closest('form');

            const elements = Array.from(
                form?.querySelectorAll<HTMLElement>('input:not(:disabled), textarea:not(:disabled)') ?? []
            );

            elements[elements.indexOf(current) + 1]?.focus();
        }
    }
}

import { Service } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Service()
/** Creates custom validators for the contact form fields. */
export class ValidatorService {
    /**
     * Creates a validator for names containing letters and common punctuation.
     * @returns A validator that reports the `namePattern` error when invalid.
     */
    customNameValidator(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const value = control.value;
            if (!value) return null;
            const pattern = /^[\p{L}.'-]+(?: [\p{L}.'-]+)*$/u;
            return pattern.test(value) ? null : { namePattern: true };
        };
    }

    /**
     * Creates a validator requiring at least two whitespace-separated names.
     * @returns A validator that reports the `fullName` error when invalid.
     */
    customFullNameValidator(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const value = control.value;
            if (!value) return null;
            return value.trim().split(/\s+/).length >= 2 ? null : { fullName: true };
        };
    }

    /**
     * Creates a validator for the contact form's email address format.
     * @returns A validator that reports the `emailPattern` error when invalid.
     */
    customMailValidator(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const value = control.value;
            if (!value) {
                return null;
            }
            const pattern = /^[^\s@]{2,}@[^\s@]{1,}\.[^\s@]{2,}$/;
            return pattern.test(value) ? null : { emailPattern: true };
        };
    }
}

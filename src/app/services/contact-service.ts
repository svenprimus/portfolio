import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
/** Sends contact form submissions to the portfolio contact endpoint. */
export class ContactService {
    private http = inject(HttpClient);

    private apiUrl = 'https://api.svenprimus.com/contact.php';

    /**
     * Submits a contact form message.
     * @param data Sender name, email address, and message body.
     * @returns An observable containing the endpoint's success status.
     */
    sendMessage(data: { name: string; email: string; message: string }) {
        return this.http.post<{ success: boolean }>(this.apiUrl, data);
    }
}

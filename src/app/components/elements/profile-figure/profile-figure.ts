import { Component, inject } from '@angular/core';
import { MobileService } from '../../../services/mobile-service';

/** Displays the profile illustration with mobile-specific behavior. */
@Component({
  imports: [],
  selector: 'app-profile-figure',
  styleUrl: './profile-figure.scss',
  templateUrl: './profile-figure.html',
})
export class ProfileFigure {
  /** Provides device capability information for the illustration. */
  mobile = inject(MobileService);
}

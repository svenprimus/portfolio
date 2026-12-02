import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-socials',
  styleUrl: './socials.scss',
  templateUrl: './socials.html',
})
/** Displays social links with configurable background color and direction. */
export class Socials {
  /** Background color applied to the social links. */
  readonly bgColor = input.required<string>();
  /** Flex direction used to arrange the links. */
  readonly flexDir = input.required<string>();
}

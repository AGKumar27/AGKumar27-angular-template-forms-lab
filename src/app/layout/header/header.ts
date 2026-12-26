import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  readonly applicationName = 'Angular Template Forms Lab';

  readonly githubUrl =
    'https://github.com/AGKumar27/AGKumar27-angular-template-forms-lab';
}
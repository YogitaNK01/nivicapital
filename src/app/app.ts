import { AfterViewInit, Component, Inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'] 
})
export class App  implements AfterViewInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Load Bootstrap JS safely in browser only
      import('bootstrap')
        .then(() => console.log('✅ Bootstrap JS loaded in browser only'))
        .catch(err => console.error('Bootstrap load failed:', err));
    }
  }
}

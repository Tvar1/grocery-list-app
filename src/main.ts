import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules, Router } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { importProvidersFrom } from '@angular/core';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import '@webcomponents/webcomponentsjs/webcomponents-bundle.js';



window.addEventListener('DOMContentLoaded', () => {
  // Guard Ionic's internal click handler from calling a missing setFocus()
  const originalClick = HTMLElement.prototype.click;
  HTMLElement.prototype.click = function (...args) {
    try {
      return originalClick.apply(this, args);
    } catch (e) {
      if (String(e).includes('setFocus')) {
        console.warn('Ignored WebView setFocus error:', e);
        return;
      }
      throw e;
    }
  };
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
}).then(appRef => {
  const injector = appRef.injector;
  const router = injector.get(Router);

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('ion-item').forEach(item => {
    item.addEventListener('click', (ev) => {
      const input = item.querySelector('ion-input, input, textarea') as HTMLElement | null;
      // Only manually focus if Ionic's setFocus is missing
      if (input && typeof (input as any).setFocus !== 'function') {
        input.querySelector('input')?.focus();
      }
    });
  });
});

  // Debug navigation
  router.events.subscribe(evt => {
    console.log('ROUTER EVENT:', evt);
  });
  console.log('ROUTER LOADED')
  console.log('App Routes:', routes);

});

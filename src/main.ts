import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { AppRoutingModule } from './app/app-routing.module';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AngularFireModule } from '@angular/fire/compat';
import { environment } from './environments/environment';
import { AuthModule } from './app/auth/auth.module';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      BrowserModule,
      AppRoutingModule,
      // provideFirebaseApp(() => initializeApp(environment.firebase)),
      // provideAuth(() => getAuth()),
      // provideFirestore(() => getFirestore()),
      AngularFireModule.initializeApp(environment.firebase), // working only with "skipLibCheck": true tsconfig
      AuthModule,
    ),
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
    provideAnimations(),
    provideNativeDateAdapter(),
  ],
}).catch((err) => console.error(err));

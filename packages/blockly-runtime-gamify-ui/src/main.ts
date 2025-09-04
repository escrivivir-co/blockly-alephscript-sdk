import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideExperimentalZonelessChangeDetection } from '@angular/core';

const routes: any[] = [
  // Add routes here if needed
];

bootstrapApplication(AppComponent, {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    importProvidersFrom(BrowserAnimationsModule),
    provideRouter(routes),
    // Add other providers as needed
  ]
}).then(() => {
  console.log('🚀 Blockly Runtime Gamify UI started successfully (Zoneless)!');
  console.log('📍 Runtime execution environment ready');
}).catch(err => {
  console.error('❌ Error starting application:', err);
});

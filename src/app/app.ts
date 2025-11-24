import { Component, signal } from '@angular/core';
import { Translate } from './components/translate/translate';

@Component({
  selector: 'app-root',
  imports: [Translate],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('translate-app');
}

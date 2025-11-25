import { TranslateService } from './../../services/translate.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';

type Lang = 'auto' | 'en' | 'uz' | 'ru' | 'fr';
@Component({
  selector: 'app-translate',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './translate.html',
  styleUrls: ['./translate.css']
})
export class Translate {
  text: WritableSignal<string> = signal('');
  result: WritableSignal<string> = signal('');
  from: WritableSignal<Lang> = signal('auto');
  to: WritableSignal<Lang> = signal('en');

  constructor(private translateService: TranslateService) { }

  setFrom(lang: Lang) {
    this.from.set(lang);
    this.onTextChange();
  }
  setTo(lang: Lang) {
    this.to.set(lang);
    this.onTextChange();
  }
  onTextChange() {
    this.translateService.translateText(this.text(), this.from(), this.to())
      .subscribe({
        next: (res: any) => {
          this.result.set(res.trans);
          // console.log(res);
        },
        error: (err) => {
          console.error("Error from server" + err);
        }
      });
  }
  ReverseText() {
    const tempText = this.text();
    const tempResult = this.result();
    const tempTo = this.to();
    const tempFrom = this.from();

    this.text.set(tempResult);
    this.result.set(tempText);
    this.to.set(tempFrom);
    this.from.set(tempTo);

    this.onTextChange();
  }

}
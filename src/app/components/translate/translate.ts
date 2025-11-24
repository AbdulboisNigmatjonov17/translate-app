import { TranslateService } from './../../services/translate.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-translate',
  standalone: true,
  imports: [FormsModule, CommonModule, MatProgressSpinnerModule],
  templateUrl: './translate.html',
  styleUrls: ['./translate.css']
})
export class Translate {
  text = '';
  from = 'auto';
  to = 'en';
  result = '';


  constructor(private translateService: TranslateService) { }

  doTranslate() {
    if (!this.text.trim()) return;


    this.translateService.translateText(this.text, this.from, this.to)
      .subscribe({
        next: (res: any) => {
          this.result = res.trans;
          console.log(res);
        },
        error: (err) => {
          console.error(err);
        }
      });
  }
}
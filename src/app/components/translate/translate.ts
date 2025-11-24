import { TranslateService } from './../../services/translate.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject } from 'rxjs';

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

  private textChanged = new Subject<string>();

  constructor(private translateService: TranslateService) { }

  onTextChange(value: string) {
    this.textChanged.next(value);

    if (this.text.length === 0) {
      this.result = this.text;
    }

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
  // ReverseText() {
  //   const temp = this.text;
  //   this.text = this.result;
  //   this.result = temp;
  //   this.onTextChange(temp);
  // }
}
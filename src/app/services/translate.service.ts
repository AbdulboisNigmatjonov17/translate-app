import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class TranslateService {

    private url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/text';
    private headers = {
        'x-rapidapi-key': '5d16ffcd01msh69c52e5ac73deaap1a3373jsn050cd05647d4',
        'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
        'Content-Type': 'application/json'
    };

    constructor(private http: HttpClient) { }

    translateText(text: string, from: string = 'auto', to: string = 'en') {
        const body = {
            from,
            to,
            text
        };
        // console.log(body);

        return this.http.post(this.url, body, { headers: this.headers });
    }
}
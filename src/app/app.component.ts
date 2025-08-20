import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  city: string = '';
  weather: any = null;
  error: boolean = false;

  apiKey = "bf171c638e1a1a880017c42d5c4ecd15";
  apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  weatherIcon: string = './assets/images/default.png';
  conditionIcon: string = './assets/images/condition.png';
  cloudIcon: string = './assets/images/cloud.png';

  constructor(private http: HttpClient) {}

  checkWeather() {
    if (!this.city.trim()) return;

    this.http.get<any>(`${this.apiUrl}${this.city}&appid=${this.apiKey}`)
      .subscribe({
        next: (data) => {
          this.weather = data;
          this.error = false;

          const condition = data.weather[0].main;

          // Main weather icon
          if (condition === "Clouds") this.weatherIcon = "./assets/images/clouds.png";
          else if (condition === "Clear") this.weatherIcon = "./assets/images/clear.png";
          else if (condition === "Rain") this.weatherIcon = "./assets/images/rain.png";
          else if (condition === "Mist") this.weatherIcon = "./assets/images/mist.png";
          else if (condition === "Drizzle") this.weatherIcon = "./assets/images/drizzle.png";
          else if (condition === "Snow") this.weatherIcon = "./assets/images/snow.png";
          else this.weatherIcon = "./assets/images/default.png";

          // Condition icon
          this.conditionIcon = this.weatherIcon;

          // Clouds icon logic
          if (data.clouds.all > 50) {
            this.cloudIcon = "./assets/images/cloud.png";
          } else {
            this.cloudIcon = "./assets/images/partly-cloudy.png";
          }
        },
        error: () => {
          this.error = true;
          this.weather = null;
        }
      });
  }
}

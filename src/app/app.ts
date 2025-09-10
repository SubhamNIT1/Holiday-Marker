import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HolidayComponent } from './holiday/holiday';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HolidayComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QrScannerComponent } from './components/qr/qr';

@Component({
  selector: 'app-root',
  imports: [QrScannerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('qrreader');
}

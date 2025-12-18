import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import jsQR from 'jsqr';

@Component({
  selector: 'app-qr',
  templateUrl: './qr.html',
  styleUrl:'./qr.css',
  standalone:true
})
export class QrScannerComponent implements AfterViewInit {

  @ViewChild('video', { static: false }) video!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas', { static: false }) canvas!: ElementRef<HTMLCanvasElement>;

  qrResult: string | null = null;

  async ngAfterViewInit() {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    });

    this.video.nativeElement.srcObject = stream;
    requestAnimationFrame(() => this.scan());
  }

  scan() {
    const video = this.video.nativeElement;
    const canvas = this.canvas.nativeElement;
    const ctx = canvas.getContext('2d');

    if (video.readyState === video.HAVE_ENOUGH_DATA && ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, canvas.width, canvas.height);

      if (code) {
        this.qrResult = code.data;
        return; // stop scanning after success
      }
    }

    requestAnimationFrame(() => this.scan());
  }
}

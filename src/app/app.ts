import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PorscheViewer } from './components/viewer/porsche-viewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PorscheViewer],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {}

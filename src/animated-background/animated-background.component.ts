import { AfterViewInit, Component, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import * as THREE from 'three';

declare var VANTA: any;

@Component({
  selector: 'app-animated-background',
  templateUrl: './animated-background.component.html',
  styleUrls: ['./animated-background.component.scss']
})
export class AnimatedBackgroundComponent implements AfterViewInit, OnDestroy{
  
  @ViewChild('vantaContainer', { static: true }) vantaContainer!: ElementRef;
  private vantaEffect: any;

  constructor() { }

  ngAfterViewInit(): void {
    this.vantaEffect = VANTA.HALO({
      el:this.vantaContainer.nativeElement,
      THREE: THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
  });
}

  ngOnDestroy(): void {
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
}

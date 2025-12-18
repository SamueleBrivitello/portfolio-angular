import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isExpanded = false;
  isMobile = false;

  ngOnInit() {
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());
  }

  checkMobile() {
    this.isMobile = window.innerWidth <= 768;
  }

  toggleMenu() {
    this.isExpanded = !this.isExpanded;
  }

  onMouseEnter() {
    if (!this.isMobile) {
      this.isExpanded = true;
    }
  }

  onMouseLeave() {
    if (!this.isMobile) {
      this.isExpanded = false;
    }
  }

  closeMenuOnMobile() {
    if (this.isMobile) {
      this.isExpanded = false;
    }
  }
}

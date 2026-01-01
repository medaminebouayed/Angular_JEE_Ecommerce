import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css' ,
  encapsulation : ViewEncapsulation.None
})
export class DashboardComponent {

  openSubMenus: string[] = [];

  toggleSubMenu(menu: string): void {
    const index = this.openSubMenus.indexOf(menu);
    if (index === -1) {
      this.openSubMenus.push(menu);
    } else {
      this.openSubMenus = this.openSubMenus.filter(item => item !== menu);
    }
    console.log(this.openSubMenus)
  }

  isSubMenuOpen(menu: string): boolean {
    return this.openSubMenus.some((openMenu) => menu.startsWith(openMenu));
  }
}

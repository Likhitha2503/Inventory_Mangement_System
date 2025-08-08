import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../shared/material/material.module';
import { Router, RouterModule } from '@angular/router';
import { User } from '../Interfaces/User';
import { UserService } from '../User.service';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MaterialModule,RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit{
  currentUser: User | null = null;
  constructor(private router: Router,private userService:UserService){}
  ngOnInit(): void {
    this.userService.getCurrentUser().subscribe(user => {
      this.currentUser = user;
    });

    
  }

  goToProfile(): void {
    if (this.currentUser) {
      this.router.navigate(['/profile']);
    }
  }
  onLogout(): void {
    this.userService.logout();
  }

}

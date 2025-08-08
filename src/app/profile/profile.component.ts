import { UserService } from './../User.service';
import { Component, OnInit } from '@angular/core';
import { User } from '../Interfaces/User';
import { MaterialModule } from '../shared/material/material.module';
import { RegisterationComponent } from '../registeration/registeration.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.component.html',
  imports: [MaterialModule,RegisterationComponent],
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  
  user: User | null = null;
  editing: boolean = false;

  constructor(private userService: UserService,private router:Router) { }

  ngOnInit() {
    this.loadUser();
    // const user = this.userService.getUserById(1);
    // console.log(user);
    // const loggedInUserName = localStorage.getItem('loggedInUserName');
    

    // this.currentUser = users.find((u: User) => u.userName === loggedInUserName) || null;
  }
 

  loadUser() {
    this.userService.getCurrentUser().subscribe((data) => {
      this.user = data;
      if (this.editing) {
        setTimeout(() => this.editing = true, 0);
      }
    });
  }

  enableEditing(): void {
    this.editing = true;
  }

  onUpdateCompleted(): void {
  
    this.loadUser(); 
    this.editing = false;
    this.router.navigate(['/profile']) 
  }
  
}

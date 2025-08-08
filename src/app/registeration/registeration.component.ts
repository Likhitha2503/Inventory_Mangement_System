import { UserService } from './../User.service';
import { Component, Input, OnInit,OnChanges, SimpleChanges, EventEmitter, Output, } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../shared/material/material.module';
import { Router } from '@angular/router';
import { User } from '../Interfaces/User';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-registeration',
  standalone: true,
  imports: [ReactiveFormsModule,MaterialModule],
  templateUrl: './registeration.component.html',
  styleUrl: './registeration.component.css'
})
export class RegisterationComponent implements OnInit{
  @Input() user: User | null = null; 
  @Output() updateCompleted = new EventEmitter<void>(); 
  registrationForm! : FormGroup;
  isEditing: boolean = false;
  currentUser: User | null = null;
  constructor(private fb : FormBuilder,private router: Router,private userService: UserService,private snackBar: MatSnackBar)
  {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      userName : ["",Validators.required],
      email : ["",Validators.required],
      password : ["",Validators.required]
    })

  
    
    

    this.userService.getCurrentUser().subscribe(user => {
      this.currentUser = user;
      if (this.currentUser) {
        this.registrationForm.patchValue(this.currentUser);
      }
    });
  }
    
    
  
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['user'] && this.user && this.registrationForm) {
      this.isEditing = true;
      this.registrationForm.patchValue({
        userName: this.user.userName,
        email: this.user.email,
        password: this.user.password
      });
    }
  }

  onSubmit() {
    if (this.registrationForm.invalid) return;

    if (this.currentUser) {
      const updatedUser: User = {
        ...this.currentUser,
        ...this.registrationForm.value
      };
      this.userService.updateUser(updatedUser).subscribe(updated => {
        if (updated) {
          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.router.navigate(['/profile']);
        });
        }
      });
    } else {
      this.userService.addUser(this.registrationForm.value);
    }
  }
  

  

}

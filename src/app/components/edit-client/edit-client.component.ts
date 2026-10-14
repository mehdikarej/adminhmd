import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-client',
  imports: [FormsModule],
  templateUrl: './edit-client.component.html',
  styleUrl: './edit-client.component.css'
})
export class EditClientComponent {
  user:any={};
  id:any;
  newPassword:string='';
  constructor(private activatedRoute:ActivatedRoute,private userService:UsersService,private router:Router){}
  ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getUserById();

  }
 editUser() {
    
  this.userService.editUser(this.id, this.user).subscribe({
    next: () => {
      // Si aucun nouveau mot de passe n'est saisi
      if (!this.newPassword || this.newPassword.trim() === '') {
        alert('Client successfully modified');
        this.router.navigate(['/viewAllClients']);
        return;
      }

      // Sinon, modifier aussi le mot de passe
      this.userService.changePassword(
        this.id,
        this.newPassword
      ).subscribe({
        next: () => {
          alert('Client and password successfully modified');
          this.newPassword = '';
          this.router.navigate(['/viewAllClients']);
        },
        error: (err) => {
          console.error('Password not modified', err);
          alert('Client modified, but password modification failed');
        }
      });
    },
    error: (err) => {
      console.error('Error modifying client', err);
      alert('Client modification failed');
    }
  });
}
  getUserById(){
    this.userService.getUserById(this.id).subscribe(
      (data)=>{
        this.user=data;
      }
    )
  }

}

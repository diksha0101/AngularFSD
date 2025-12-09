import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   constructor(private router: Router) {}
  login(form: any) {

    const username = form.value.username;
    const password = form.value.password;

    // RAW LOGIN CHECK
    if (username === 'admin' && password === '1234') {
      this.router.navigate(['/home']);   // ✅ OPEN WEBSITE
    } else {
      alert('Invalid Username or Password');
    }
  }
}
  



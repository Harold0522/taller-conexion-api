import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginRequest } from '../../interfaces/login.interface';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly loginService = inject(LoginService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  message = '';
  isLoading = false;

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.message = 'Ingresa usuario y contrasena.';
      return;
    }

    this.isLoading = true;
    this.loginService.login(this.loginForm.getRawValue() as LoginRequest).subscribe({
      next: (response) => {
        localStorage.setItem('access_token', response.token);
        localStorage.setItem('username', this.loginForm.controls.username.value ?? '');
        this.message = response.message;
        this.isLoading = false;
        this.router.navigateByUrl('/home');
      },
      error: (error) => {
        this.message = error.error?.error ?? 'No se pudo iniciar sesion.';
        this.isLoading = false;
      }
    });
  }
}

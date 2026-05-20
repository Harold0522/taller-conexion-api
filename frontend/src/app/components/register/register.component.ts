import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RegisterRequest } from '../../interfaces/register.interface';
import { RegisterService } from '../../services/register.service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private readonly registerService = inject(RegisterService);
  private readonly fb = inject(FormBuilder);

  message = '';
  isLoading = false;

  registerForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    email: ['', [Validators.required, Validators.email]]
  });

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.message = 'Completa todos los campos correctamente.';
      return;
    }

    this.isLoading = true;
    this.registerService.register(this.registerForm.getRawValue() as RegisterRequest).subscribe({
      next: (response) => {
        this.message = response.message;
        this.registerForm.reset();
        this.isLoading = false;
      },
      error: (error) => {
        this.message = error.error?.error ?? 'No se pudo registrar el usuario.';
        this.isLoading = false;
      }
    });
  }
}

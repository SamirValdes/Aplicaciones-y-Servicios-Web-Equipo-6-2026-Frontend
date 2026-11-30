import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MascotaService } from '../services/mascota.service';
import { Mascota, MascotaCrear } from '../models/mascota.model';

@Component({
  selector: 'app-mascotas',
  imports: [FormsModule],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css'
})
export class Mascotas implements OnInit {
  private readonly mascotaService = inject(MascotaService);
  private readonly cdr = inject(ChangeDetectorRef);

  mascotas: Mascota[] = [];
  formulario: MascotaCrear = { nombre: '', especie: '', edad: 0, adoptada: false };
  idEdicion: string | null = null;
  idBusqueda: string = '';
  mensajeAlerta: string = '';

  ngOnInit() {
    this.listarTodos();
  }

  listarTodos() {
    this.mascotaService.listar().subscribe({
      next: (datos) => {
        this.mascotas = datos;
        this.mensajeAlerta = '';
        this.cdr.detectChanges();
      },
      error: () => {
        this.mensajeAlerta = 'Error de conexión con el backend';
        this.cdr.detectChanges();
      }
    });
  }

  buscar() {
    if (!this.idBusqueda.trim()) {
      this.listarTodos();
      return;
    }

    this.mascotaService.obtener(this.idBusqueda.trim()).subscribe({
      next: (mascota) => {
        this.mascotas = [mascota];
        this.mensajeAlerta = '';
        this.cdr.detectChanges();
      },
      error: () => {
        this.mascotas = [];
        this.mensajeAlerta = 'Mascota no encontrada en la base de datos';
        this.cdr.detectChanges();
      }
    });
  }

  guardar() {
    if (this.idEdicion) {
      this.mascotaService.actualizar(this.idEdicion, this.formulario).subscribe(() => {
        this.listarTodos();
        this.limpiarFormulario();
      });
    } else {
      this.mascotaService.crear(this.formulario).subscribe(() => {
        this.listarTodos();
        this.limpiarFormulario();
      });
    }
  }

  cargarEnFormulario(mascota: Mascota) {
    this.idEdicion = mascota.id;
    this.formulario = {
      nombre: mascota.nombre,
      especie: mascota.especie,
      edad: mascota.edad,
      adoptada: mascota.adoptada
    };
    this.cdr.detectChanges();
  }

  eliminar(id: string) {
    if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
      this.mascotaService.eliminar(id).subscribe(() => {
        this.listarTodos();
      });
    }
  }

  limpiarFormulario() {
    this.idEdicion = null;
    this.formulario = { nombre: '', especie: '', edad: 0, adoptada: false };
    this.idBusqueda = '';
    this.cdr.detectChanges();
  }
}

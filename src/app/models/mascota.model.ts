export interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  edad: number;
  adoptada: boolean;
}

export type MascotaCrear = Omit<Mascota, 'id'>;

export type MascotaActualizar = MascotaCrear;

import { Injectable } from '@angular/core';
import Note from '../models/Note';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
    
  readonly API_URL = 'aahttps://ca06b2b5728f9112d908.free.beeceptor.com'; // URL de la API falsa para pruebas

  notes: Note[];

  constructor(private http: HttpClient) {
    this.notes = [];

    /* PARA USAR SIN CONECTARSE A NINGUNA API Y TENER TODO HARD-CODEADO
    this.notes = [
      {
        id: this.createId(),
        title: 'Cita con el medico',
        marked: false,
      },
      {
        id: this.createId(),
        title: 'Contraseña del WIFI',
        marked: true,
      },
    ];
    */
  }

  getNotes() {
    return this.http.get<Note[]>(this.API_URL);
  }

  createNote(note: Note) {
    return this.http.post<Note>(this.API_URL, note); // se le pasa la URL y la nota a crear
  }

  updateTitle(id: string, newTitle: string) {
    // la nota que queremos actualizar
    const updatedNote = this.notes.find((note) => note.id === id);

    if (!updatedNote) return; // Si no se encuentra la nota, salir de la funcion

    updatedNote.title = newTitle;
  }

  updateMarked(id: string) {
    // la nota que queremos actualizar
    const updatedNote = this.notes.find((note) => note.id === id);

    if (!updatedNote) return; // Si no se encuentra la nota, salir de la funcion

    updatedNote.marked = !updatedNote.marked; // Alterna el valor de 'marked' entre true y false
  }

  /* AÑADER NOTA SIN CONEXION A NINGUNA API
  createNote(note: Note) {
    this.notes.unshift(note); // unshift agrega la nueva nota al inicio del array, push al final
  }
    */

  createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
    // Genera un ID unico basado en la fecha actual y un numero aleatorio
  }
}

import { Component, Input } from '@angular/core';
import Note from '../../models/Note';
import { NoteService } from '../../services/note.service';

@Component({
  selector: 'app-note-card',
  standalone: true,
  imports: [],
  templateUrl: './note-card.component.html',
  styleUrl: './note-card.component.css'
})
export class NoteCardComponent {

    @Input() // Decorador que permite recibir datos desde el componente padre
    note?: Note;

    constructor(public noteService: NoteService) {

    }

    updateTitle(id: string | undefined, event: Event) {

      if (!id) return; // Si no hay ID, salir de la funcion

      const inputHtml = event.target as HTMLInputElement;

      this.noteService.updateTitle(id, inputHtml.value);
      // con target tenemos acceso al elemento HTML que disparo el evento
      // con value obtenemos el valor actual del input el cual sera el nuevo titulo
    }

    updateMarked(id: string | undefined) {

      if (!id) return; // Si no hay ID, salir de la funcion

      this.noteService.updateMarked(id);
    }

}

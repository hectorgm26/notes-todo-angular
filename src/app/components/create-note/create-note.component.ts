import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Note from '../../models/Note';
import { NoteService } from '../../services/note.service';

@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-note.component.html',
  styleUrl: './create-note.component.css',
})
export class CreateNoteComponent {
  noteTitle: string = '';

  constructor(public noteService: NoteService) {}

  handleSubmit() {
    if (!this.noteTitle) return;

    const newNote: Note = {
      id: this.noteService.createId(),
      title: this.noteTitle,
      marked: false,
    };

    // this.noteService.createNote(newNote); // AÑADIR NOTA SIN CONEXION A NINGUNA API
    this.createNote(newNote);

    // this.noteTitle = ''; // Limpiar el campo de entrada después de crear la nota
  }

  createNote(newNote: Note) {
    this.noteService.createNote(newNote).subscribe({
      next: () => {

        this.getNotes(); // Refrescar la lista de notas después de crear una nueva

        this.noteTitle = ''; // Limpiar el campo de entrada después de crear la nota
      },
      error: (error) => {
        console.error('Error creating note:', error);
      },
    });
  }

  getNotes() {
    this.noteService.getNotes().subscribe({
      next: (data) => {
        this.noteService.notes = data.reverse(); // Invertir el orden para mostrar la nota más reciente primero
      },
      error: (error) => {
        console.error('Error fetching notes:', error);
      },
    });
  }
}

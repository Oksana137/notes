import NoteEditView from './NoteEditView.js';
import NoteEditController from './NoteEditController.js';
import Note from './Note.js'

export default class NotesController {
	constructor(notesMapper, notesView) {
		this.notesMapper = notesMapper;
		this.notesView = notesView;
		this.notesView.notesController = this;
	}	

	renderNotes(category) {
		let notes = category && category != 1 ? 
			this.notesMapper.getNotesByCategory(category) :	
			this.notesMapper.getNotes();
			
		this.notesView.renderNotes(notes);
	}

	onSearchClick(str) {
		if (!str) {
			this.renderNotes();
			return;
		}

		const fuse = new Fuse(this.notesMapper.getNotes(), {
			keys: ["title", "text"]
		});

		let result = fuse.search(str);
		let notes = result.map((el) => el.item);
		this.notesView.renderNotes(notes);
	}

	onCategoryClick(category) {
		this.renderNotes(category);
	}

	onNoteClick(id) {
		let note = this.notesMapper.getNoteById(id);
		let noteEditView = this.createNoteEdit();
		noteEditView.render(note);
	}

	onCreateClick(category) {
		let note = new Note(null, null, null, category);
		let noteEditView = this.createNoteEdit();
		noteEditView.render(note);
	}

	createNoteEdit() {
		let noteEditView = new NoteEditView();
		let noteEditController = new NoteEditController(this.notesMapper, noteEditView);
		noteEditController.setNotesView(this.notesView);
		return noteEditView;
	}
}
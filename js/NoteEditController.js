export default class NoteEditController {
	constructor(notesMapper, noteEditView) {
		this.notesMapper = notesMapper;
		this.noteEditView = noteEditView;
		this.noteEditView.noteEditController = this;
	}

	setNotesView(notesView) {
		this.notesView = notesView;
	}

	onDeleteClick(id) {
		this.notesMapper.delete(id);
		this.notesView.deleteNote(id);
	}

	onDoneClick(note) {
		//delete
		if(note.id && !note.title && !note.text) {
			this.notesMapper.delete(note.id);
			this.notesView.deleteNote(note.id);	
		} 
		//update
		else if (note.id && note.validate()) {
			this.notesMapper.update(note);
			this.notesView.updateNote(note);
		}
		//create 
		else if (note.validate()) {
			if (this.notesView.search) {
				this.notesView.resetAll();	
			}
			this.notesMapper.create(note);
			this.notesView.renderNote(note);
		}
	}	
}
export default class NoteEditController {
	constructor(notesMapper, notesController, noteEditView) {
		this.notesMapper = notesMapper;
		this.notesController = notesController;
		noteEditView.noteEditController = this;
	}

	onDeleteClick(id) {
		this.notesMapper.delete(id);
		this.notesController.refreshAfterSave(false);
	}

	onDoneClick(note) {
		if (!note.validate()) {
			if (note.id !== null) {
				this.onDeleteClick(note.id);
			}
			return true;
		}

		const created = note.id === null;
		if (created) {
			this.notesMapper.create(note);
		} else if (!this.notesMapper.update(note)) {
			return false;
		}

		this.notesController.refreshAfterSave(created);
		return true;
	}
}

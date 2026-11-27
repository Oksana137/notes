import Fuse from '../vendor/fuse.min.mjs';
import Note from './Note.js';

export default class NotesController {
	constructor(notesMapper, notesView, noteEditView) {
		this.notesMapper = notesMapper;
		this.notesView = notesView;
		this.noteEditView = noteEditView;
		notesView.notesController = this;
	}

	renderNotes() {
		const { category, query } = this.notesView;
		let notes = category === '1' ? this.notesMapper.getNotes() : this.notesMapper.getNotesByCategory(category);

		if (query) {
			const fuse = new Fuse(notes, {
				keys: ['title', 'text'],
				ignoreLocation: true,
				threshold: 0.4,
			});
			notes = fuse.search(query).map(({ item }) => item);
		}

		this.notesView.renderNotes(notes);
	}

	onNoteClick(id, trigger) {
		const note = this.notesMapper.getNoteById(id);
		if (note) {
			this.noteEditView.render(note, trigger);
		}
	}

	onCreateClick(trigger) {
		const note = new Note(null, '', '', this.notesView.category, '1');
		this.noteEditView.render(note, trigger);
	}

	refreshAfterSave(created) {
		if (created && this.notesView.query) {
			this.notesView.resetSearch();
		}
		this.renderNotes();
	}
}

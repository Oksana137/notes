import NotesMapper from './NotesMapper.js';
import NotesView from './NotesView.js';
import NotesController from './NotesController.js';
import NoteEditView from './NoteEditView.js';
import NoteEditController from './NoteEditController.js';

const storageError = document.querySelector('#storage-error');

function showStorageError() {
	storageError.textContent = 'Could not load your notes. Check your browser storage settings and reload the page.';
	storageError.hidden = false;
}

function start() {
	let storage;
	let notesMapper;
	try {
		storage = window.localStorage;
		notesMapper = new NotesMapper(storage);
	} catch {
		document.querySelector('main').inert = true;
		showStorageError();
		return;
	}

	const notesView = new NotesView();
	const noteEditView = new NoteEditView(notesView);
	const notesController = new NotesController(notesMapper, notesView, noteEditView);
	new NoteEditController(notesMapper, notesController, noteEditView);
	notesController.renderNotes();

	window.addEventListener('storage', (event) => {
		if (event.storageArea !== storage || (event.key !== null && event.key !== NotesMapper.storageKey)) {
			return;
		}

		try {
			notesMapper.reload();
			storageError.hidden = true;
		} catch {
			showStorageError();
			return;
		}
		notesController.renderNotes();
	});
}

start();

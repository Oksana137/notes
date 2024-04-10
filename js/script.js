import NotesMapper from './NotesMapper.js';
import NotesView from './NotesView.js';
import NotesController from './NotesController.js';

let notesMapper = new NotesMapper(localStorage);
let notesView = new NotesView();
let notesController = new NotesController(notesMapper, notesView);
notesController.renderNotes();






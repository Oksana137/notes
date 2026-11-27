import Note from './Note.js';

export default class NoteEditView {
	constructor(notesView) {
		this.notesView = notesView;
		this.dialog = document.querySelector('.note-editing');
		this.titleInput = this.dialog.querySelector('.title-txt-area');
		this.textInput = this.dialog.querySelector('.txt-txt-area');
		this.colorButtons = [...this.dialog.querySelectorAll('.color-palette button')];
		this.deleteButton = this.dialog.querySelector('#delete');
		this.error = this.dialog.querySelector('#editor-error');

		this.dialog.querySelector('#cancel').addEventListener('click', () => this.dialog.close());
		this.dialog.querySelector('#done').addEventListener('click', () => this.save());
		this.deleteButton.addEventListener('click', () => this.delete());

		this.dialog.addEventListener('close', () => {
			if (this.trigger.isConnected) {
				this.trigger.focus();
			} else {
				this.notesView.focusNote(this.note.id);
			}
		});

		this.colorButtons.forEach((button) => {
			button.addEventListener('click', () => this.selectColor(button.dataset.color));
		});

		[this.titleInput, this.textInput].forEach((input) => {
			input.addEventListener('input', () => this.resizeTextarea(input));
		});

		this.titleInput.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' && !event.isComposing) {
				event.preventDefault();
				this.textInput.focus();
			}
		});

		window.addEventListener('resize', () => {
			if (this.dialog.open) {
				this.resizeFields();
			}
		});
	}

	render(note, trigger) {
		this.note = note;
		this.trigger = trigger;
		this.titleInput.value = note.title;
		this.textInput.value = note.text;
		this.deleteButton.hidden = note.id === null;
		this.error.hidden = true;

		const selected = this.colorButtons.find((button) => button.dataset.color === note.color);
		this.selectColor((selected ?? this.colorButtons[0]).dataset.color);
		this.dialog.showModal();
		this.resizeFields();
		this.dialog.scrollTop = 0;
	}

	save() {
		const note = new Note(this.note.id, this.titleInput.value, this.textInput.value, this.note.category, this.color);
		try {
			if (!this.noteEditController.onDoneClick(note)) {
				this.showError('This note was deleted in another tab.');
				return;
			}
		} catch {
			this.showError('Could not save the note. Check your browser storage and try again.');
			return;
		}
		this.dialog.close();
	}

	delete() {
		try {
			this.noteEditController.onDeleteClick(this.note.id);
		} catch {
			this.showError('Could not delete the note. Check your browser storage and try again.');
			return;
		}
		this.dialog.close();
	}

	showError(message) {
		this.error.textContent = message;
		this.error.hidden = false;
	}

	selectColor(color) {
		this.color = color;
		this.colorButtons.forEach((button) => {
			button.setAttribute('aria-pressed', String(button.dataset.color === color));
		});
	}

	resizeFields() {
		this.resizeTextarea(this.titleInput);
		this.resizeTextarea(this.textInput);
	}

	resizeTextarea(input) {
		input.style.height = 'auto';
		input.style.height = `${input.scrollHeight}px`;
	}
}

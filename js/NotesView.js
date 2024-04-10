export default class NotesView {
	constructor() {
		this.notesContainer = document.querySelector('.notes-container');
		this.initMasonry();
		this.colors = [{code: '1', color: '#D9E8FC'},
		{code: '2', color: '#FFD8F4'},
		{code: '3', color: '#FDE99D'},
		{code: '4', color: '#B0E9CA'},
		{code: '5', color: '#FFEADD'}];

		this.initCategories();	
		this.initNoteCreation();
		this.initSearch();
	}

	initMasonry() {
		this.masonry = new Masonry(this.notesContainer, {
  			itemSelector: '.note-container',
  			columnWidth: '.note-container',
  			gutter: 14
		});
	}

	renderNotes(notes) {
		this.notesContainer.innerHTML = '';
		this.initMasonry();
		notes.forEach((note) => this.renderNote(note));
	}

	initNoteCreation() {
		let btn = document.querySelector('.add-note-btn');
		btn.addEventListener('click', () => {
			this.notesController.onCreateClick(this.category);
		});
	}

	initSearch() {
		this.search = false;
		let search_input = document.querySelector('.search-input');
		search_input.addEventListener('keypress', (e) => {
			if (e.key === "Enter") {
				this.search = true;
				this.resetCategory();
				document.querySelector('.categories li:first-child').classList.add('selected');
				let str = e.currentTarget.value;
				this.notesController.onSearchClick(str);
			}
		});
	}

	initCategories() {
		this.category = 1;
		let category_buttons = document.querySelectorAll('.categories li');
		category_buttons.forEach((btn) => {
			btn.addEventListener('click', (e) => {
				this.resetSearch();
				this.resetCategory();
				e.currentTarget.classList.add('selected');
				this.category = e.currentTarget.getAttribute('data-id');
				this.notesController.onCategoryClick(this.category);
			});
		});
	}

	renderNote(note) {
		let noteContainer = document.createElement('div');
		noteContainer.classList.add('note-container');
		noteContainer.dataset.index = note.id;

		this.setContainerColor(noteContainer, note.color);

		noteContainer.innerHTML = `
			<div class="title">${this.prepareText(note.title)}</div>
			<div class="text">${this.prepareText(note.text)}</div>`;

		noteContainer.addEventListener('click', (e) => {
			this.notesController.onNoteClick(e.currentTarget.dataset.index);
		});

		this.notesContainer.appendChild(noteContainer);
		this.masonry.appended(noteContainer);
		this.masonry.layout();
	}

	prepareText(str) {
		return str.replace(/(\r\n|\r|\n)/g, '<br>');
	}

	resetSearch() {
		this.search = false;
		document.querySelector('.search-input').value = '';
	}

	resetCategory() {
		let selected_button = document.querySelector('.categories li.selected');
		selected_button.classList.remove('selected');
	}

	resetAll() {
		this.resetSearch();
		this.resetCategory();
		document.querySelector('.categories li:first-child').classList.add('selected');
		this.notesController.renderNotes();
	}

	setContainerColor(container, color) {
		if (color) {
			let option = this.colors.find((option) => option.code == color);
			if (option) {
				container.style.backgroundColor = option.color;
				container.dataset.color = option.code;
			}
		}
	}

	updateNote(note) {
		let noteContainer = document.querySelector(`[data-index="${note.id}"]`);
		noteContainer.querySelector('.title').innerHTML = this.prepareText(note.title);
		noteContainer.querySelector('.text').innerHTML = this.prepareText(note.text);
		this.setContainerColor(noteContainer, note.color);
		this.masonry.layout();
	}

	deleteNote(id) {
		let noteContainer = document.querySelector(`[data-index="${id}"]`);
		noteContainer.remove();
		this.masonry.layout();	
	}
}
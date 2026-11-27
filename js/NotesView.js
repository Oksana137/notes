export default class NotesView {
	constructor() {
		this.container = document.querySelector('.notes-container');
		this.emptyState = document.querySelector('.empty-state');
		this.searchForm = document.querySelector('.search-container');
		this.searchInput = this.searchForm.querySelector('.search-input');
		this.categoryButtons = [...document.querySelectorAll('.categories button')];
		this.addButton = document.querySelector('.add-note-btn');
		this.category = '1';
		this.query = '';

		this.masonry = new window.Masonry(this.container, {
			itemSelector: '.note-container',
			columnWidth: '.grid-sizer',
			gutter: 14,
			transitionDuration: 0,
		});

		this.addButton.addEventListener('click', () => {
			this.notesController.onCreateClick(this.addButton);
		});

		this.categoryButtons.forEach((button) => {
			button.addEventListener('click', () => {
				this.resetSearch();
				this.selectCategory(button.dataset.id);
				this.notesController.renderNotes();
			});
		});

		this.searchForm.addEventListener('submit', (event) => {
			event.preventDefault();
			this.query = this.searchInput.value.trim();
			this.selectCategory('1');
			this.notesController.renderNotes();
		});

		this.searchInput.addEventListener('input', () => {
			if (this.query && !this.searchInput.value.trim()) {
				this.resetSearch();
				this.notesController.renderNotes();
			}
		});
	}

	renderNotes(notes) {
		const focusedCard = document.activeElement.closest('.note-container');
		const cards = notes.map((note) => this.createCard(note));
		this.container.querySelectorAll('.note-container').forEach((card) => card.remove());
		this.container.append(...cards);
		this.masonry.reloadItems();
		this.masonry.layout();

		this.emptyState.textContent = notes.length > 0 ? '' : this.query ? 'No matching notes.' : 'No notes yet.';

		if (focusedCard) {
			this.focusNote(focusedCard.dataset.index);
		}
	}

	createCard(note) {
		const card = document.createElement('button');
		card.type = 'button';
		card.className = 'note-container';
		card.dataset.index = note.id;
		card.dataset.color = note.color ?? '1';

		const title = document.createElement('span');
		title.className = 'title';
		title.textContent = note.title || 'Untitled';

		const text = document.createElement('span');
		text.className = 'text';
		text.textContent = note.text;

		card.append(title, text);
		card.addEventListener('click', () => {
			this.notesController.onNoteClick(note.id, card);
		});
		return card;
	}

	focusNote(id) {
		const card = this.container.querySelector(`[data-index="${id}"]`);
		const target = card ?? this.addButton;
		target.focus();
	}

	selectCategory(category) {
		this.category = category;
		this.categoryButtons.forEach((button) => {
			button.setAttribute('aria-pressed', String(button.dataset.id === category));
		});
	}

	resetSearch() {
		this.query = '';
		this.searchInput.value = '';
	}
}

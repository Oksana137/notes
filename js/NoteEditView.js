import Note from './Note.js'

export default class NoteEditView {
	constructor() {
		this.container = document.querySelector('.data-overlay');
	}

	render(note) {
		this.container.classList.add('show-popup');
		this.container.innerHTML =  
			`<div class="note-editing-container">
				<div class="note-editing">
					<div class="nav-bar">
						<div class="back-container">
							<div class="arrow"></div>
							<a id="cancel" href='#'>Notes</a>
						</div>
						<div class="color-pallete">
							<ul>
								<li data-color="1" class="selected"></li>
								<li data-color="2"></li>
								<li data-color="3"></li>
								<li data-color="4"></li>
								<li data-color="5"></li>
							<ul>
						</div>
						<div class="update-container">
							<a id="done" href='#'>Done</a>
							<div class="separator"></div>
							<div id="delete"></div>
						</div>
					</div>

					<div class="note-content">
						<textarea class="title-txt-area" rows="1" maxlength="100" placeholder="Untitled">${note.title}</textarea>
						<textarea class="txt-txt-area" rows="1" maxlength="2000" placeholder="Please type the note...">${note.text}</textarea>
					</div>	
				<div>
			</div>`;

		this.initTitleTextArea();
		this.initTextTextArea();

		if (note.id) {
			document.getElementById("delete").classList.add('show');	
			document.querySelector(".separator").classList.add('show');
		}

		document.getElementById("cancel").addEventListener("click", () => {
			this.hide();
		});

		document.getElementById("done").addEventListener("click", () => {
			let title_el = document.querySelector('.title-txt-area');
			let text_el = document.querySelector('.txt-txt-area')
			let updatedNote = new Note(note.id, title_el.value, text_el.value, note.category, note.color);
			this.noteEditController.onDoneClick(updatedNote);
			this.hide();
		});

		document.getElementById("delete").addEventListener("click", () => {
			this.noteEditController.onDeleteClick(note.id);
			this.hide();
		});

		this.initColorPallete(note);
	}

	initColorPallete(note) {
		let colorPallete = document.querySelector(".color-pallete");
		let colorButtons = document.querySelectorAll(".color-pallete li");

		colorButtons.forEach((btn) => {
			btn.addEventListener('click', (e) => {
				colorButtons.forEach((btn) => btn.classList.remove("selected"));
				note.color = e.currentTarget.getAttribute("data-color");
				e.currentTarget.classList.add("selected");
			});	
		});	

		if (note.color) {
			let btn = colorPallete.querySelector(`[data-color="${note.color}"]`);
			btn.click();
		}
	}

	initTitleTextArea() {
		let el = document.querySelector('.title-txt-area');
		this.resizeTextarea(el);
		el.addEventListener('input', (e) => {
			this.resizeTextarea(e.currentTarget)
		});
		el.addEventListener('keypress', this.crossOver);
	}

	initTextTextArea() {
		let el = document.querySelector('.txt-txt-area');
		this.resizeTextarea(el);
		el.addEventListener('input', (e) => {
			this.resizeTextarea(e.currentTarget)
		});
	}

	hide() {
		this.container.classList.remove('show-popup');
		this.container.innerHTML = '';
	}

	resizeTextarea(element) {
		element.style.height = 'auto';
    	element.style.height = (element.scrollHeight) + 'px';	
	}

	crossOver(event) {
  		if (event.key === "Enter") {
  			document.querySelector('.txt-txt-area').focus();
  			event.preventDefault();
  		}
	}
}
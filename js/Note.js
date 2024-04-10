export default class Note {
	constructor(id, title, text, category, color) {
		this.id = id ? parseInt(id) : null;
		this.title = title ? this.prepareText(title) : '';
		this.text = text ? this.prepareText(text) : '';
		this.category = category || null;
		this.color = color || null
	}

	prepareText(text) {
		return text.trim();	
	}

	validate() {
		if (this.title || this.text) {
			return true;
		}

		return false;
	}
}
export default class Note {
	constructor(id, title, text, category, color) {
		this.id = id == null ? null : Number(id);
		this.title = (title ?? '').trim();
		this.text = (text ?? '').trim();
		this.category = String(category ?? '1');
		this.color = color == null ? null : String(color);
	}

	validate() {
		return Boolean(this.title || this.text);
	}
}

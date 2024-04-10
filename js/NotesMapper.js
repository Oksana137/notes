import Note from './Note.js'

export default class NotesMapper {
	constructor(localStorage) {
		this.defaultNotes = [{"id":1,"title":"Product Meeting","text":"1 Review of Previous Action Items\n2 Product Development Update\n3 User Feedback and Customer Insights\n4 Competitive Analysis\n5 Roadmap Discussion","category":"2","color":null},{"id":2,"title":"To-do list","text":"1 Reply to emails\n2 Prepare presentation slides for the marketing meeting\n3 Conduct research on competitor products\n4 Schedule and plan customer interviews\n5 Take a break and recharge","category":"4","color":"2"},{"id":3,"title":"Shopping list","text":"- Rice\n- Pasta\n- Cereal\n- Yogurt\n- Cheese\n- Butter","category":"5","color":"5"},{"id":4,"title":"Notes","text":"Share insights and findings from recent competitive analysis.","category":"1","color":"3"},{"id":5,"title":"Product Management","text":"Product management is a strategic role within a company that involves overseeing the development and management of a product or suite of products throughout their lifecycle. The primary goal of a product manager is to create and deliver products that meet customer needs, align with business objectives, and generate value for the organization.\n\nMarket research and analysis: Product managers conduct market research to understand customer needs, preferences, and trends. They analyze market data and competitive landscape to identify opportunities and make informed product decisions.\n\nMarket research and analysis: Product managers conduct market research to understand customer needs, preferences, and trends. They analyze market data and competitive landscape to identify opportunities and make informed product decisions.\n\nMarket research and analysis: Product managers conduct market research to understand customer needs, preferences, and trends. They analyze market data and competitive landscape to identify opportunities and make informed product decisions.","category":"3","color":"4"},{"id":6,"title":"Product Meeting","text":"1 Review of Previous Action Items\n2 Product Development Update\n3 User Feedback and Customer Insights\n4 Competitive Analysis\n5 Roadmap Discussion","category":"1","color":"2"}];

		this.localStorage = localStorage;
		this.lastInsertedId = this.setLastInsertedId();
		this.notes = this.setNotes();
	}

	setNotes() {
		if (this.wasStarted()) {
			let notes = JSON.parse(this.localStorage.getItem('notes')) || [];
			return notes.map((note) => new Note(note.id, note.title, note.text, note.category, note.color));	 
		}
		this.lastInsertedId = 6;
		this.localStorage.setItem("lastInsertedId", this.lastInsertedId)
		this.localStorage.setItem("notes", JSON.stringify(this.defaultNotes));
		return this.defaultNotes;	
	}

	wasStarted() {
		if (!this.localStorage.getItem("wasStarted")) {
			this.localStorage.setItem("isFirstRun", true);
			return false;
		}

		return true;
	}

	setLastInsertedId() {
		return parseInt(localStorage.getItem("lastInsertedId")) || 0;
	}

	incremendLastInsertedId() {
		++this.lastInsertedId;
		this.localStorage.setItem("lastInsertedId", this.lastInsertedId)
	}

	getNotes() {
		return this.notes;
	}

	getNotesByCategory(category) {
		return this.notes.filter((note) => note.category == category);
	}

	create(note) {
		this.incremendLastInsertedId();
		note.id = this.lastInsertedId;
		this.notes.push(note);
		this.localStorage.setItem('notes', JSON.stringify(this.notes));
		return true;
	}

	update(note) {
		let index = this.notes.findIndex((n) => n.id == note.id);
		if (index == -1) {
			return false;
		}

		this.notes[index] = note;
		this.localStorage.setItem('notes', JSON.stringify(this.notes));
		return true;
	}

	delete(id) {
		let index = this.notes.findIndex((n) => n.id == id);
		if (index == -1) {
			return false;
		}

		this.notes.splice(index, 1);
		this.localStorage.setItem('notes', JSON.stringify(this.notes));
		return true;
	}

	getNoteById(id) {
		return this.notes.find((note) => note.id == parseInt(id)) || null;
	}
}
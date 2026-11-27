import Note from './Note.js';

const defaultNotes = [
	{
		id: 1,
		title: "Product Meeting",
		text: "1 Review of Previous Action Items\n2 Product Development Update\n3 User Feedback and Customer Insights\n4 Competitive Analysis\n5 Roadmap Discussion",
		category: "2",
		color: null,
	},
	{
		id: 2,
		title: "To-do list",
		text: "1 Reply to emails\n2 Prepare presentation slides for the marketing meeting\n3 Conduct research on competitor products\n4 Schedule and plan customer interviews\n5 Take a break and recharge",
		category: "4",
		color: "2",
	},
	{
		id: 3,
		title: "Shopping list",
		text: "- Rice\n- Pasta\n- Cereal\n- Yogurt\n- Cheese\n- Butter",
		category: "5",
		color: "5",
	},
	{
		id: 4,
		title: "Notes",
		text: "Share insights and findings from recent competitive analysis.",
		category: "1",
		color: "3",
	},
	{
		id: 5,
		title: "Product Management",
		text: "Product management is a strategic role within a company that involves overseeing the development and management of a product or suite of products throughout their lifecycle. The primary goal of a product manager is to create and deliver products that meet customer needs, align with business objectives, and generate value for the organization.\n\nMarket research and analysis: Product managers conduct market research to understand customer needs, preferences, and trends. They analyze market data and competitive landscape to identify opportunities and make informed product decisions.\n\nMarket research and analysis: Product managers conduct market research to understand customer needs, preferences, and trends. They analyze market data and competitive landscape to identify opportunities and make informed product decisions.\n\nMarket research and analysis: Product managers conduct market research to understand customer needs, preferences, and trends. They analyze market data and competitive landscape to identify opportunities and make informed product decisions.",
		category: "3",
		color: "4",
	},
	{
		id: 6,
		title: "Product Meeting",
		text: "1 Review of Previous Action Items\n2 Product Development Update\n3 User Feedback and Customer Insights\n4 Competitive Analysis\n5 Roadmap Discussion",
		category: "1",
		color: "2",
	},
];

export default class NotesMapper {
	static storageKey = 'notes';

	constructor(storage) {
		this.storage = storage;
		const savedNotes = storage.getItem(NotesMapper.storageKey);

		if (savedNotes === null) {
			this.storeNotes(this.hydrateNotes(defaultNotes));
		} else {
			this.notes = this.parseNotes(savedNotes);
		}
	}

	parseNotes(raw) {
		return this.hydrateNotes(raw === null ? [] : JSON.parse(raw));
	}

	hydrateNotes(records) {
		if (!Array.isArray(records)) {
			throw new Error('Invalid notes storage format.');
		}

		const ids = new Set();
		return records.map((record) => {
			const id = Number(record?.id);
			if (!Number.isSafeInteger(id) || id <= 0 || ids.has(id)) {
				throw new Error('Invalid note ID in storage.');
			}
			ids.add(id);
			return new Note(id, record.title, record.text, record.category, record.color);
		});
	}

	readNotes() {
		return this.parseNotes(this.storage.getItem(NotesMapper.storageKey));
	}

	reload() {
		this.notes = this.readNotes();
	}

	storeNotes(notes) {
		this.storage.setItem(NotesMapper.storageKey, JSON.stringify(notes));
		this.notes = notes;
	}

	getNotes() {
		return this.notes;
	}

	getNotesByCategory(category) {
		return this.notes.filter((note) => note.category === category);
	}

	getNoteById(id) {
		return this.notes.find((note) => note.id === Number(id));
	}

	create(note) {
		const notes = this.readNotes();
		const highestId = notes.reduce((highest, entry) => Math.max(highest, entry.id), 0);
		const id = Math.max(Date.now(), highestId + 1);
		this.storeNotes([...notes, new Note(id, note.title, note.text, note.category, note.color)]);
	}

	update(note) {
		const notes = this.readNotes();
		const index = notes.findIndex((entry) => entry.id === note.id);
		if (index === -1) {
			return false;
		}

		notes[index] = note;
		this.storeNotes(notes);
		return true;
	}

	delete(id) {
		const notes = this.readNotes();
		this.storeNotes(notes.filter((note) => note.id !== id));
	}
}

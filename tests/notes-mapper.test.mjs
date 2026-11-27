import assert from 'node:assert/strict';
import test from 'node:test';
import Note from '../js/Note.js';
import NotesMapper from '../js/NotesMapper.js';

function makeStorage(initial = {}) {
	const entries = new Map(Object.entries(initial));
	return {
		getItem: (key) => entries.get(key) ?? null,
		setItem: (key, value) => entries.set(key, String(value)),
	};
}

test('creates, updates, and deletes a note across reloads', () => {
	const storage = makeStorage();
	let mapper = new NotesMapper(storage);
	const sampleCount = mapper.getNotes().length;
	assert.ok(sampleCount > 0);
	mapper.create(new Note(null, '  New note  ', 'First line\nSecond line', '2', '4'));

	mapper = new NotesMapper(storage);
	assert.equal(mapper.getNotes().length, sampleCount + 1);
	const savedNote = mapper.getNotes().find((note) => note.title === 'New note');
	assert.equal(savedNote.text, 'First line\nSecond line');
	assert.equal(savedNote.color, '4');
	assert.ok(mapper.getNotesByCategory('2').includes(savedNote));

	assert.equal(mapper.update(new Note(savedNote.id, 'Updated', '', '2', '5')), true);
	mapper = new NotesMapper(storage);
	assert.equal(mapper.getNoteById(savedNote.id).title, 'Updated');
	mapper.delete(savedNote.id);

	mapper = new NotesMapper(storage);
	assert.equal(mapper.getNoteById(savedNote.id), undefined);
	assert.equal(mapper.getNotes().length, sampleCount);
});

test('reads notes saved by the original version without its first-run flag', () => {
	const storage = makeStorage({
		isFirstRun: 'true',
		lastInsertedId: '7',
		notes: '[{"id":"7","title":"Existing","text":"","category":"4","color":null}]',
	});
	const mapper = new NotesMapper(storage);
	assert.deepEqual(mapper.getNotes(), [new Note(7, 'Existing', '', '4', null)]);
});

test('keeps an empty notes collection empty after reload', () => {
	const storage = makeStorage();
	const mapper = new NotesMapper(storage);
	for (const note of mapper.getNotes()) {
		mapper.delete(note.id);
	}

	assert.deepEqual(new NotesMapper(storage).getNotes(), []);
});

test('preserves corrupt storage and the last good state on a failed write', () => {
	const corrupt = makeStorage({ notes: '{broken' });
	assert.throws(() => new NotesMapper(corrupt), SyntaxError);
	assert.equal(corrupt.getItem('notes'), '{broken');

	const storage = makeStorage();
	const mapper = new NotesMapper(storage);
	const originalNotes = storage.getItem('notes');
	storage.setItem = () => { throw new Error('Storage full'); };
	assert.throws(() => mapper.create(new Note(null, 'Unsaved', '', '1', '1')), /Storage full/);
	assert.equal(storage.getItem('notes'), originalNotes);
	assert.equal(mapper.getNotes().some((note) => note.title === 'Unsaved'), false);
});

test('sequential saves from different tabs keep both additions', () => {
	const storage = makeStorage();
	const first = new NotesMapper(storage);
	const second = new NotesMapper(storage);
	first.create(new Note(null, 'From first tab', '', '1', '1'));
	second.create(new Note(null, 'From second tab', '', '1', '1'));

	first.reload();
	const recent = first.getNotes().slice(-2);
	assert.deepEqual(recent.map((note) => note.title), ['From first tab', 'From second tab']);
	assert.notEqual(recent[0].id, recent[1].id);
});

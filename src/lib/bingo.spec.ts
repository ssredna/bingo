import { describe, expect, it } from 'vitest';

import { CELLS_PER_BOARD, generateBoards, parseStatements } from './bingo';

describe('parseStatements', () => {
	it('trims lines and removes blanks', () => {
		expect(parseStatements('  One  \n\nTwo\r\n   \nThree  ')).toEqual(['One', 'Two', 'Three']);
	});

	it('deduplicates statements while preserving their original order', () => {
		expect(parseStatements('One\nTwo\nOne\nThree\nTwo')).toEqual(['One', 'Two', 'Three']);
	});
});

describe('generateBoards', () => {
	it('creates the requested number of boards', () => {
		const statements = Array.from({ length: 30 }, (_, index) => `Statement ${index + 1}`);

		expect(generateBoards(statements, 3)).toHaveLength(3);
	});

	it('fills each board with unique statements when enough are available', () => {
		const statements = Array.from({ length: 30 }, (_, index) => `Statement ${index + 1}`);
		const [board] = generateBoards(statements, 1);

		expect(board.cells).toHaveLength(CELLS_PER_BOARD);
		expect(new Set(board.cells)).toHaveProperty('size', CELLS_PER_BOARD);
	});

	it('fills each board with unique statements after duplicate inputs are removed', () => {
		const statements = parseStatements(
			`${Array.from({ length: CELLS_PER_BOARD }, (_, index) => `Statement ${index + 1}`).join('\n')}\nStatement 1\nStatement 2`
		);
		const [board] = generateBoards(statements, 1);

		expect(board.cells).toHaveLength(CELLS_PER_BOARD);
		expect(new Set(board.cells)).toHaveProperty('size', CELLS_PER_BOARD);
	});

	it('repeats statements only when there are not enough to fill the board', () => {
		const statements = ['One', 'Two', 'Three', 'Four'];
		const [board] = generateBoards(statements, 1);

		expect(board.cells).toHaveLength(CELLS_PER_BOARD);
		expect(new Set(board.cells).size).toBe(statements.length);
	});

	it('returns no boards when given no statements', () => {
		expect(generateBoards([], 5)).toEqual([]);
	});
});

export const BOARD_SIZE = 5;
export const CELLS_PER_BOARD = BOARD_SIZE * BOARD_SIZE;

export type BingoBoard = {
	id: string;
	cells: string[];
};

export function parseStatements(input: string): string[] {
	const statements = input
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);

	return [...new Set(statements)];
}

export function generateBoards(statements: string[], boardCount: number): BingoBoard[] {
	if (statements.length === 0 || boardCount < 1) {
		return [];
	}

	return Array.from({ length: boardCount }, (_, index) => ({
		id: `board-${index + 1}`,
		cells: buildBoard(statements)
	}));
}

function buildBoard(statements: string[]): string[] {
	const shuffled = shuffle(statements);

	if (shuffled.length >= CELLS_PER_BOARD) {
		return shuffled.slice(0, CELLS_PER_BOARD);
	}

	const cells: string[] = [];

	while (cells.length < CELLS_PER_BOARD) {
		for (const statement of shuffle(statements)) {
			cells.push(statement);

			if (cells.length === CELLS_PER_BOARD) {
				break;
			}
		}
	}

	return cells;
}

function shuffle<T>(items: T[]): T[] {
	const copy = [...items];

	for (let index = copy.length - 1; index > 0; index -= 1) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
	}

	return copy;
}

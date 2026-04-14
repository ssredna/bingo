<script lang="ts">
	import { CELLS_PER_BOARD, generateBoards, parseStatements, type BingoBoard } from '$lib/bingo';

	const starterStatements = `Har besteget et fjell
Snakker mer enn to språk
Elsker karaoke
Har løpt maraton
Lager fantastisk kaffe
Har bodd i utlandet
Kan løse en Rubiks kube
Er alltid tidlig ute
Har et skjult talent
Kan tegnspråk
Kan spille et instrument
Foretrekker te fremfor kaffe
Har hoppet i fallskjerm
Er god til å snakke foran folk
Har møtt en kjendis
Elsker brettspill
Kan lage mat uten oppskrift
Har alltid en bok i nærheten
Har en overraskende hobby
Liker kalde bad
Kan navnet på alle planetene
Har vunnet en konkurranse
Husker sangtekster med en gang
Har bygget noe fra bunnen av
Glemmer aldri en bursdag`;

	let statementsInput = $state(starterStatements);
	let boardCount = $state(4);
	let boards = $state<BingoBoard[]>([]);

	let statements = $derived(parseStatements(statementsInput));
	let statementCount = $derived(statements.length);
	let canGenerate = $derived(statementCount > 0 && boardCount > 0);
	let fillMessage = $derived(
		statementCount === 0
			? 'Legg til minst én påstand for å lage brett.'
			: statementCount >= CELLS_PER_BOARD
				? `Hvert brett bruker ${CELLS_PER_BOARD} unike påstander.`
				: `Du har ${statementCount} unike påstander, så noen ruter gjentas for å fylle ${CELLS_PER_BOARD} plasser.`
	);

	function handleGenerate() {
		if (!canGenerate) {
			return;
		}

		boards = generateBoards(statements, boardCount);
	}

	function handlePrint() {
		window.print();
	}
</script>

<svelte:head>
	<title>Bingobrett-generator</title>
	<meta
		name="description"
		content="Lag og skriv ut bingobrett med egne påstander for personbingo, isbrytere og aktiviteter."
	/>
</svelte:head>

<svelte:window
	onkeydown={(event) =>
		event.key === 'p' && (event.metaKey || event.ctrlKey) && boards.length > 0
			? handlePrint()
			: undefined}
/>

<div class="page-shell">
	<section class="hero-panel no-print">
		<div class="hero-copy">
			<p class="eyebrow">Bingobrett-generator</p>
			<h1>Lim inn påstandene dine, velg antall, og skriv ut ferdige 5x5-brett.</h1>
			<p class="intro">
				Perfekt for personbingo, isbrytere i team, aktiviteter i klasserommet eller andre korte
				påstander du vil stokke om til nye brett.
			</p>
		</div>

		<form
			class="controls"
			onsubmit={(event) => {
				event.preventDefault();
				handleGenerate();
			}}
		>
			<label class="field field-large">
				<span>Påstander</span>
				<textarea bind:value={statementsInput} rows="16" placeholder="Én påstand per linje"
				></textarea>
			</label>

			<div class="control-row">
				<label class="field field-compact">
					<span>Antall brett</span>
					<input bind:value={boardCount} type="number" min="1" max="100" />
				</label>

				<div class="actions">
					<button class="primary" type="submit" disabled={!canGenerate}>Lag brett</button>
					<button
						class="secondary"
						type="button"
						onclick={handlePrint}
						disabled={boards.length === 0}
					>
						Skriv ut brett
					</button>
				</div>
			</div>

			<div class="stats" aria-live="polite">
				<p><strong>{statementCount}</strong> påstander klare</p>
				<p>{fillMessage}</p>
			</div>
		</form>
	</section>

	<section class="boards-panel">
		{#if boards.length > 0}
			<div class="boards-summary no-print">
				<p>Genererte {boards.length} brett.</p>
				<p>Bruk utskriftsdialogen i nettleseren for å lagre som PDF eller skrive ut direkte.</p>
			</div>

			<div class="board-list no-print">
				{#each boards as board, index (board.id)}
					<article class="board-page">
						<header class="board-header">
							<div>
								<p class="board-kicker">Brett {index + 1}</p>
								<h2>Personbingo</h2>
							</div>
							<p class="board-note">Kryss av hver rute som passer til en person i rommet.</p>
						</header>

						<div class="board-grid">
							{#each board.cells as cell, cellIndex (`${board.id}-${cellIndex}`)}
								<div class="board-cell">
									<span>{cell}</span>
								</div>
							{/each}
						</div>
					</article>
				{/each}
			</div>

			<div class="print-board-list print-only">
				{#each boards as board, index (board.id)}
					<article class="print-board-page">
						<header class="print-board-header">
							<div>
								<p class="board-kicker">Brett {index + 1}</p>
								<h2>Personbingo</h2>
							</div>
							<p class="board-note">Kryss av hver rute som passer til en person i rommet.</p>
						</header>

						<div
							class="print-board-grid"
							role="grid"
							aria-label={`Utskriftsvennlig bingobrett ${index + 1}`}
						>
							{#each board.cells as cell, cellIndex (`${board.id}-${cellIndex}`)}
								<div class="print-board-cell" role="gridcell">
									<span>{cell}</span>
								</div>
							{/each}
						</div>
					</article>
				{/each}
			</div>
		{:else}
			<div class="empty-state no-print">
				<p class="empty-title">Ingen brett ennå</p>
				<p>Lim inn påstander, velg hvor mange brett du vil ha, og lag et utskriftsklart sett.</p>
			</div>
		{/if}
	</section>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family: 'Fraunces', 'Georgia', serif;
		background:
			radial-gradient(circle at top left, rgba(247, 199, 139, 0.4), transparent 28rem),
			linear-gradient(180deg, #fdf7ef 0%, #f5eee3 48%, #efe5d7 100%);
		color: #2e241d;
	}

	.page-shell {
		min-height: 100vh;
		padding: 2rem;
		display: grid;
		gap: 1.5rem;
	}

	.hero-panel,
	.empty-state,
	.board-page {
		border: 1px solid rgba(83, 55, 35, 0.12);
		background: rgba(255, 251, 245, 0.88);
		box-shadow: 0 20px 60px rgba(84, 57, 28, 0.09);
		backdrop-filter: blur(14px);
	}

	.hero-panel {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(22rem, 34rem);
		gap: 1.5rem;
		border-radius: 2rem;
		padding: clamp(1.25rem, 3vw, 2rem);
	}

	.hero-copy h1,
	.board-header h2 {
		margin: 0;
		line-height: 0.95;
		letter-spacing: -0.03em;
	}

	.hero-copy h1 {
		font-size: clamp(2.8rem, 6vw, 5.6rem);
		max-width: 10ch;
	}

	.eyebrow,
	.board-kicker {
		margin: 0 0 0.75rem;
		font-family: 'IBM Plex Sans', 'Helvetica Neue', sans-serif;
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.24em;
		color: #9a5d2f;
	}

	.intro,
	.board-note,
	.stats,
	.empty-state,
	.boards-summary,
	.field span,
	button,
	input,
	textarea {
		font-family: 'IBM Plex Sans', 'Helvetica Neue', sans-serif;
	}

	.intro {
		max-width: 45rem;
		font-size: 1.08rem;
		line-height: 1.7;
		color: #574338;
	}

	.controls,
	.field {
		display: grid;
		gap: 0.6rem;
	}

	.field span {
		font-size: 0.9rem;
		font-weight: 700;
		color: #644735;
	}

	textarea,
	input {
		width: 100%;
		border: 1px solid rgba(125, 84, 48, 0.18);
		border-radius: 1.2rem;
		background: rgba(255, 255, 255, 0.86);
		padding: 0.95rem 1rem;
		font-size: 1rem;
		color: inherit;
		box-sizing: border-box;
	}

	textarea {
		resize: vertical;
		min-height: 18rem;
		line-height: 1.55;
	}

	textarea:focus,
	input:focus {
		outline: 2px solid #d97732;
		outline-offset: 2px;
	}

	.control-row {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		align-items: end;
		justify-content: space-between;
	}

	.field-compact {
		min-width: 11rem;
		max-width: 12rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	button {
		border: 0;
		border-radius: 999px;
		padding: 0.9rem 1.3rem;
		font-weight: 700;
		font-size: 0.98rem;
		cursor: pointer;
		transition:
			transform 160ms ease,
			box-shadow 160ms ease,
			background-color 160ms ease;
	}

	button:hover:enabled {
		transform: translateY(-1px);
	}

	button:disabled {
		cursor: not-allowed;
		opacity: 0.45;
	}

	.primary {
		background: #2f7562;
		color: #fff8f1;
		box-shadow: 0 12px 24px rgba(47, 117, 98, 0.24);
	}

	.secondary {
		background: #efe0cd;
		color: #5a3b28;
	}

	.stats,
	.boards-summary {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.5rem;
		color: #644d40;
	}

	.stats p,
	.boards-summary p,
	.empty-state p {
		margin: 0;
	}

	.boards-panel {
		display: grid;
		gap: 1rem;
	}

	.board-list {
		display: grid;
		gap: 1.5rem;
	}

	.print-only {
		display: none;
	}

	.board-page {
		border-radius: 1.7rem;
		padding: 1.5rem;
	}

	.board-header {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		align-items: end;
		margin-bottom: 1.25rem;
	}

	.board-header h2 {
		font-size: clamp(2rem, 4vw, 3.2rem);
	}

	.board-note {
		max-width: 18rem;
		text-align: right;
		color: #6f5949;
	}

	.board-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.7rem;
	}

	.board-cell {
		aspect-ratio: 1;
		border-radius: 1rem;
		border: 1px solid rgba(116, 80, 47, 0.18);
		padding: 0.75rem;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(247, 237, 224, 0.92)), #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-family: 'IBM Plex Sans', 'Helvetica Neue', sans-serif;
		font-size: clamp(0.9rem, 1.35vw, 1.05rem);
		line-height: 1.3;
	}

	.empty-state {
		border-radius: 1.6rem;
		padding: 3rem 1.5rem;
		text-align: center;
		color: #675346;
	}

	.empty-title {
		font-weight: 700;
		margin-bottom: 0.5rem;
	}

	@media (max-width: 900px) {
		.page-shell {
			padding: 1rem;
		}

		.hero-panel {
			grid-template-columns: 1fr;
		}

		.hero-copy h1 {
			max-width: 12ch;
		}

		.board-header {
			flex-direction: column;
			align-items: start;
		}

		.board-note {
			text-align: left;
		}

		.board-grid {
			gap: 0.45rem;
		}

		.board-cell {
			padding: 0.45rem;
			font-size: 0.8rem;
		}
	}

	@media print {
		:global(body) {
			background: white;
		}

		.page-shell,
		.boards-panel {
			padding: 0;
		}

		.no-print {
			display: none;
		}

		.print-only {
			display: block;
		}

		.print-board-page {
			box-sizing: border-box;
			height: 273mm;
			padding: 0;
			break-after: page;
			page-break-after: always;
		}

		.print-board-page:last-child {
			break-after: auto;
			page-break-after: auto;
		}

		.print-board-header {
			display: flex;
			justify-content: space-between;
			align-items: end;
			gap: 8mm;
			margin-bottom: 6mm;
		}

		.print-board-grid {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}

		.print-board-cell {
			aspect-ratio: 1;
			background: white;
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 3mm;
			text-align: center;
			border-right: 1px solid #3c3027;
			border-bottom: 1px solid #3c3027;
			box-sizing: border-box;
		}

		.print-board-cell:nth-child(5n + 1) {
			border-left: 1px solid #3c3027;
		}

		.print-board-cell:nth-child(-n + 5) {
			border-top: 1px solid #3c3027;
		}

		.print-board-cell span {
			font-size: 12pt;
			font-family: 'IBM Plex Sans', 'Helvetica Neue', sans-serif;
			line-height: 1.2;
		}
	}
</style>

// src/utils/archivio.js
import archivioData from '../data/archivio.json';

export const CATEGORIE_PRINCIPALI = [
	{ slug: '7x7', nome: '7×7', descrizione: 'Sette brani per sette giorni.' },
	{ slug: 'deriva', nome: 'Deriva', descrizione: 'Esplorazioni sonore e percorsi laterali.' },
	{ slug: 'musicabbona', nome: 'Musicabbona', descrizione: 'La selezione principale numerata e gli speciali.' },
	{ slug: 'altre', nome: 'Altre raccolte', descrizione: 'Ospiti e uscite fuori serie.' },
];

export const MEMBRI_UFFICIALI = [
	'Salvo Maio aka Miscela Sonica',
	'Ambrogio Isgrò',
	'Franco Mancuso',
	'Fabrizio Scibilia',
	'Flm',
	'Tonino Mancuso aka Nessun Confine',
	'Marco Isgrò',
	'Nico Isgrò',
	'Enzo Bilardo',
	'Barfly Alessandro',
	'Il Rimanente',
	'Bartolo Mancuso',
	'Salvatore Parrocchiale',
	'Peppe Ragno',
	'Piero Lamancusa',
	'Benny Recupero',
];

const COLLABORATORI_FORZATI = new Set([
	'angela caprino',
	'alberto musco',
]);

const TITOLI_SOLO_HOME = new Set([
	'deriva',
	'7 x 7',
	'7x7',
	'7×7',
	'musicabbona - la playlist!',
	'musicabbona – la playlist!',
	'musicabbona — la playlist!',
]);

const TITOLI_ESCLUSI = new Set([
	'deriva songs',
	'musicabbona test',
	'musicabbona presenta',
	"musicabbona 50 - hip-hop italiano - gli anni '10",
	'7x7songs',
	'maledetta domenica',
	...TITOLI_SOLO_HOME,
]);

const DERIVA_ASSIGNMENTS = {
	1: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	2: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	3: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	4: { nome: 'Davide Fidone', ruolo: 'collaboratori' },
	5: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	6: { nome: 'Giuseppe La Bella', ruolo: 'collaboratori' },
	7: { nome: 'Il Rimanente', ruolo: 'membri' },
	8: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	9: { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	10: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	11: { nome: 'Franco Mancuso', ruolo: 'membri' },
	12: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	13: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	14: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	15: { nome: 'Il Rimanente', ruolo: 'membri' },
	16: { nome: 'Mario Palladino', ruolo: 'collaboratori' },
	17: { nome: 'Il Rimanente', ruolo: 'membri' },
	18: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	19: { nome: 'HC Lux', ruolo: 'collaboratori' },
	20: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	21: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	22: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	23: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	24: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	25: { nome: 'Il Rimanente', ruolo: 'membri' },
	26: { nome: 'Sebastiano "Lo Squalo" Cicero', ruolo: 'collaboratori' },
	27: { nome: 'Luca "Il Caciotta" Calabrò', ruolo: 'collaboratori' },
	28: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	29: { nome: 'Mario Palladino', ruolo: 'collaboratori' },
	30: { nome: 'Maurizio Calabrò', ruolo: 'collaboratori' },
	31: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	32: { nome: 'Il Rimanente', ruolo: 'membri' },
	33: { nome: 'Il Rimanente', ruolo: 'membri' },
	34: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	35: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	36: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	37: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	38: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	39: { nome: 'Mario Palladino', ruolo: 'collaboratori' },
	40: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	41: { nome: 'Il Rimanente', ruolo: 'membri' },
	42: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	43: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	44: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	45: { nome: 'Mario Palladino', ruolo: 'collaboratori' },
	46: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	47: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	48: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	49: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	50: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	51: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	52: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
};

const SEVEN_2025_ASSIGNMENTS = {
	'02/28': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'03/07': { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	'03/14': { nome: 'Enzo Bilardo', ruolo: 'membri' },
	'03/21': { nome: 'Benny Recupero', ruolo: 'membri' },
	'03/28': { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	'04/04': { nome: 'Nico Isgrò', ruolo: 'membri' },
	'04/11': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'04/18': { nome: 'Bartolo Mancuso', ruolo: 'membri' },
	'04/25': { nome: 'Fabrizio Scibilia', ruolo: 'membri' },
	'05/02': { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	'05/09': { nome: 'Peppe Ragno', ruolo: 'membri' },
	'05/16': { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	'05/23': { nome: 'Enzo Bilardo', ruolo: 'membri' },
	'05/30': { nome: 'Fabrizio Scibilia', ruolo: 'membri' },
	'06/06': { nome: 'Benny Recupero', ruolo: 'membri' },
	'06/13': { nome: 'Enzo Bilardo', ruolo: 'membri' },
	'06/20': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'06/27': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'07/04': { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	'07/11': { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	'07/18': { nome: 'Vera Genovese', ruolo: 'collaboratori' },
	'07/25': { nome: 'Francesco Midolo', ruolo: 'collaboratori' },
	'08/01': { nome: 'Francesca', ruolo: 'collaboratori' },
	'08/08': { nome: 'Salvatore Parrocchiale', ruolo: 'membri' },
	'08/15': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'08/22': { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	'08/29': { nome: 'Collettiva', ruolo: 'collettive' },
	'09/05': { nome: 'Nico Isgrò', ruolo: 'membri' },
	'09/12': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'09/19': { nome: 'Benny Recupero', ruolo: 'membri' },
	'09/26': { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	'10/03': { nome: 'Enzo Bilardo', ruolo: 'membri' },
	'10/10': { nome: 'Fabrizio Scibilia', ruolo: 'membri' },
	'10/17': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'10/24': { nome: 'Alessandro Corona aka Parallelo 44', ruolo: 'collaboratori' },
	'10/31': { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	'11/07': { nome: 'Salvatore Parrocchiale', ruolo: 'membri' },
	'11/14': { nome: 'Nico Isgrò', ruolo: 'membri' },
	'11/21': { nome: 'Marco Isgrò', ruolo: 'membri' },
	'11/28': { nome: 'Antonio Carcione', ruolo: 'collaboratori' },
	'12/05': { nome: 'Mario Palladino', ruolo: 'collaboratori' },
	'12/12': { nome: 'Radiorahim', ruolo: 'collaboratori' },
	'12/19': { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	'12/26': { nome: 'Collettiva', ruolo: 'collettive' },
};

const SEVEN_2026_ASSIGNMENTS = {
	1: { nome: 'Il Rimanente', ruolo: 'membri' },
	2: { nome: 'Alberto Musco', ruolo: 'collaboratori' },
	3: { nome: 'Barfly Alessandro', ruolo: 'membri' },
	4: { nome: 'Antonio Mamì', ruolo: 'collaboratori' },
	5: { nome: 'Marco Isgrò', ruolo: 'membri' },
	6: { nome: 'Angela Caprino', ruolo: 'collaboratori' },
	7: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	8: { nome: 'Oratio', ruolo: 'collaboratori' },
	9: { nome: 'Salvatore Parrocchiale', ruolo: 'membri' },
	10: { nome: 'Piero Lamancusa', ruolo: 'membri' },
	11: { nome: 'Salvatore Capritta', ruolo: 'collaboratori' },
	12: { nome: 'Il Rimanente', ruolo: 'membri' },
	13: { nome: 'Marco Salanitri', ruolo: 'collaboratori' },
	14: { nome: 'Tonino Mancuso aka Nessun Confine', ruolo: 'membri' },
	15: { nome: 'Oscar Basile', ruolo: 'collaboratori' },
	16: { nome: 'Barfly Alessandro', ruolo: 'membri' },
	17: { nome: 'Marcello Tamà', ruolo: 'collaboratori' },
	18: { nome: 'Matteo Bedendo', ruolo: 'collaboratori' },
	19: { nome: 'HC Lux', ruolo: 'collaboratori' },
	20: { nome: 'Bartolo Mancuso', ruolo: 'membri' },
	21: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	22: { nome: 'Fabrizio Scibilia', ruolo: 'membri' },
	23: { nome: 'Mirko Boncaldo', ruolo: 'collaboratori' },
	24: { nome: 'Salvatore Parrocchiale', ruolo: 'membri' },
	25: { nome: 'Sergio Etna', ruolo: 'collaboratori' },
	26: { nome: 'Marco Isgrò', ruolo: 'membri' },
	27: { nome: 'Roberto Sbergio', ruolo: 'collaboratori' },
	28: { nome: 'Davide Raimondo', ruolo: 'collaboratori' },
	29: { nome: 'Tullio Chiaramonte', ruolo: 'collaboratori' },
	30: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	31: { nome: 'Marco Salanitri', ruolo: 'collaboratori' },
	32: { nome: 'Piero Lamancusa', ruolo: 'membri' },
	33: { nome: 'Alberto Musco', ruolo: 'collaboratori' },
	34: { nome: 'Tadd Euro', ruolo: 'collaboratori' },
	35: { nome: 'Fabrizio Scibilia', ruolo: 'membri' },
	36: { nome: 'Salvo Bonaceto', ruolo: 'collaboratori' },
	37: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	38: { nome: 'Edoardo', ruolo: 'collaboratori' },
	39: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	40: { nome: 'Mata', ruolo: 'collaboratori' },
	41: { nome: 'Flm', ruolo: 'membri' },
	42: { nome: 'DJ Hanghelos', ruolo: 'collaboratori' },
	43: { nome: 'Angela Caprino', ruolo: 'collaboratori' },
	44: { nome: 'Salvo Maio aka Miscela Sonica', ruolo: 'membri' },
	45: { nome: 'Davide Leto', ruolo: 'collaboratori' },
	46: { nome: 'Piero Lamancusa', ruolo: 'membri' },
	47: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	48: { nome: 'Salvatore Parrocchiale', ruolo: 'membri' },
	49: { nome: 'Oliviero Holly Manzoni', ruolo: 'collaboratori' },
	50: { nome: 'asdirrup⛤rsi', ruolo: 'collaboratori' },
	51: { nome: 'Marco Isgrò', ruolo: 'membri' },
	52: { nome: 'Martin', ruolo: 'collaboratori' },
	53: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	54: { nome: 'Roberto Sbergio', ruolo: 'collaboratori' },
	55: { nome: 'Ambrogio Isgrò', ruolo: 'membri' },
	56: { nome: 'Tadd Euro', ruolo: 'collaboratori' },
	57: { nome: 'Piero Lamancusa', ruolo: 'membri' },
	58: { nome: 'Angela Caprino', ruolo: 'collaboratori' },
	59: { nome: 'Benny Recupero', ruolo: 'membri' },
	60: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	61: { nome: 'Barfly Alessandro', ruolo: 'membri' },
	62: { nome: 'Antonio Carcione', ruolo: 'collaboratori' },
	63: { nome: 'Oliviero Holly Manzoni', ruolo: 'collaboratori' },
	64: { nome: 'Roberto Sbergio', ruolo: 'collaboratori' },
	65: { nome: 'Lucia Isgrò', ruolo: 'collaboratori' },
	66: { nome: 'IlpoteredellaD', ruolo: 'collaboratori' },
	67: { nome: 'Piero Lamancusa', ruolo: 'membri' },
	68: { nome: 'Tadd Euro', ruolo: 'collaboratori' },
	69: { nome: 'Fanino Grasso', ruolo: 'collaboratori' },
	70: { nome: 'Enzo Bilardo', ruolo: 'membri' },
	71: { nome: 'Piero Lamancusa', ruolo: 'membri' },
	72: { nome: 'Salvatore Parrocchiale', ruolo: 'membri' },
};

const NOMI_NOTI_IN_DESCRIZIONE = [
	...MEMBRI_UFFICIALI,
	...Object.values(DERIVA_ASSIGNMENTS).map((x) => x.nome),
	...Object.values(SEVEN_2025_ASSIGNMENTS).map((x) => x.nome),
	...Object.values(SEVEN_2026_ASSIGNMENTS).map((x) => x.nome),
].filter((n, i, arr) => n && n !== 'Collettiva' && arr.indexOf(n) === i);

const ECCEZIONI_COLLABORATORI_2025 = new Set(
	Object.entries(SEVEN_2025_ASSIGNMENTS)
		.filter(([, v]) => v.ruolo === 'collaboratori')
		.map(([mmdd]) => `musicabbona - 7 x 7 - 2025/${mmdd}`)
);

const MESI_IT = {
	gennaio: 1,
	febbraio: 2,
	marzo: 3,
	aprile: 4,
	maggio: 5,
	giugno: 6,
	luglio: 7,
	agosto: 8,
	settembre: 9,
	ottobre: 10,
	novembre: 11,
	dicembre: 12,
};

const DERIVA_2025_MMDD = {
	1: 1020, 2: 1027, 3: 1103, 4: 1110, 5: 1117, 6: 1124,
	7: 1201, 8: 1208, 9: 1215, 10: 1222, 11: 1229,
};

const DERIVA_2026_MMDD = {
	12: 105, 13: 114, 14: 121, 15: 128, 16: 204, 17: 211, 18: 218, 19: 225,
	20: 304, 21: 311, 22: 318, 23: 325, 24: 401, 25: 408, 26: 415, 27: 422,
	28: 429, 29: 506, 30: 513, 31: 520, 32: 527, 33: 603, 34: 610, 35: 617,
	36: 624, 37: 701, 38: 812, 39: 819, 40: 826, 41: 902, 42: 909, 43: 916,
	44: 923, 45: 930, 46: 1007, 47: 1021, 48: 1028, 49: 1104, 50: 1111,
	51: 1118, 52: 1125,
};

const DERIVA_EXTRA_2026_MMDD = {
	1: 708, 2: 715, 3: 722, 4: 729, 5: 805,
};

export function slugify(text) {
	return String(text || '')
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function normArtistKey(name) {
	return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function normalizeTitleKey(rawTitle) {
	return String(rawTitle || '')
		.trim()
		.toLowerCase()
		.replace(/[\u2018\u2019]/g, "'")
		.replace(/\s+/g, ' ');
}

function getNumeroMusicabbona(title) {
	const match = (title ?? '').trim().match(/^musicabbona\s+0?(\d{1,2})(?:\b|\s|-|:)/i);
	return match ? Number(match[1]) : null;
}

function getNumeroMusicabbonaExtra(title) {
	const match = (title ?? '').trim().match(/^musicabbona\s*(?:-|\u2013|\u2014)?\s*extra\s+0*(\d{1,3})(?:\b|\s|-|:)/i);
	return match ? Number(match[1]) : null;
}

function getNumero7x72026(title) {
	const match = (title ?? '').trim().match(/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2026\s*(?:-|\u2013|\u2014)?\s*0?(\d{1,3})/i);
	return match ? Number(match[1]) : null;
}

function getNumeroDeriva(title) {
	const match = (title ?? '').trim().match(/^deriva\s+0*(\d{1,3})(?:\b|\s|-|:)/i);
	return match ? Number(match[1]) : null;
}

function getNumeroDerivaExtra(title) {
	const match = (title ?? '').trim().match(/^deriva\s*(?:-|\u2013|\u2014)?\s*extra\s+0*(\d{1,3})(?:\b|\s|-|:)/i);
	return match ? Number(match[1]) : null;
}

function estraiMmdd7x72025(title) {
	const t = (title ?? '').trim().toLowerCase();
	if (!/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2025/i.test(t)) return '';
	const matchSlash = t.match(/2025\/(\d{1,2})\/(\d{1,2})/);
	if (matchSlash) {
		return `${String(Number(matchSlash[1])).padStart(2, '0')}/${String(Number(matchSlash[2])).padStart(2, '0')}`;
	}
	return '';
}

function isPlaylistExtra(title) {
	return /\bextra\b/i.test((title ?? '').trim());
}

function estraiAutoreExtra(title) {
	const t = (title ?? '').trim();
	const parts = t.split(/\s*(?:-|\u2013|\u2014|\|)\s*/);
	if (parts.length >= 2) {
		const candidate = parts[parts.length - 1].trim();
		if (candidate && !/\bextra\b/i.test(candidate)) {
			return candidate;
		}
	}
	const afterExtra = t.replace(/^.*?\bextra\b\s*(?:0*\d{1,3})?\s*(?:-|\u2013|\u2014|:)?\s*/i, '').trim();
	return afterExtra || t;
}

export function estraiCuratoreDaDescrizione(descrizione, fallbackNome = '') {
	const desc = String(descrizione || '').trim();
	if (desc) {
		const descLower = desc.toLowerCase();
		const trovato = NOMI_NOTI_IN_DESCRIZIONE.find((nome) =>
			descLower.includes(nome.toLowerCase())
		);
		if (trovato) return trovato;

		const matchFormula = desc.match(
			/(?:a\s+cura\s+(?:di|delle?|dei)|curat[oaie]\s+da|selezion[ae]\s+(?:di|da)|a\s+firma\s+(?:di|delle?|dei))\s+([A-ZÀ-ÿ0-9][\wÀ-ÿ.'’"⛤\s-]+?)(?=$|[.,;–—\-]\s|\s+per\s+|\s+su\s+|\s+con\s+)/i
		);
		if (matchFormula && matchFormula[1]) {
			const candidato = matchFormula[1].trim().replace(/[.!,;]+$/, '');
			if (candidato.length >= 2 && candidato.length <= 60) {
				const noto = NOMI_NOTI_IN_DESCRIZIONE.find(
					(nome) => nome.toLowerCase() === candidato.toLowerCase()
				);
				return noto || candidato;
			}
		}
	}

	return fallbackNome || 'Musicabbona';
}

export function costruisciDescrizioneCuratore(playlist) {
	const desc = String(playlist?.descrizione || '').trim();
	const isCollettiva = playlist?.curatoreRuolo === 'collettive';
	const nomeRecuperato = isCollettiva
		? 'Collettiva'
		: String(playlist?.curatore || '').trim();

	if (isCollettiva) {
		const href = '/curatori?ruolo=collettive';
		if (!desc) {
			return { prima: '', nome: 'Collettiva', dopo: '', href, isCollettiva: true };
		}
		const matchColl = desc.match(/\bcollettiv[ae]\b/i);
		if (matchColl && typeof matchColl.index === 'number') {
			const idx = matchColl.index;
			return {
				prima: desc.slice(0, idx),
				nome: matchColl[0],
				dopo: desc.slice(idx + matchColl[0].length),
				href,
				isCollettiva: true,
			};
		}
		return {
			prima: `${desc} · `,
			nome: 'Collettiva',
			dopo: '',
			href,
			isCollettiva: true,
		};
	}

	const href = nomeRecuperato
		? `/curatori?curatore=${encodeURIComponent(nomeRecuperato)}`
		: '/curatori';

	if (!nomeRecuperato) {
		return { prima: desc, nome: '', dopo: '', href, isCollettiva: false };
	}

	if (desc) {
		const lowerDesc = desc.toLowerCase();
		const lowerNome = nomeRecuperato.toLowerCase();
		const pos = lowerDesc.indexOf(lowerNome);
		if (pos !== -1) {
			return {
				prima: desc.slice(0, pos),
				nome: desc.slice(pos, pos + nomeRecuperato.length),
				dopo: desc.slice(pos + nomeRecuperato.length),
				href,
				isCollettiva: false,
			};
		}
		return {
			prima: `${desc} · A cura di `,
			nome: nomeRecuperato,
			dopo: '',
			href,
			isCollettiva: false,
		};
	}

	return {
		prima: 'A cura di ',
		nome: nomeRecuperato,
		dopo: '',
		href,
		isCollettiva: false,
	};
}

function isPlaylistCollettiva(title, categoriaSlug) {
	const t = (title ?? '').trim();
	const numMb = getNumeroMusicabbona(t);
	if (categoriaSlug === 'musicabbona' && numMb !== null && numMb >= 1 && numMb <= 50 && !isPlaylistExtra(t)) {
		return true;
	}
	if (/song\s+of\s+the\s+day/i.test(t)) return true;
	if (/^musicabbona\s*(?:-|\u2013|\u2014)\s*la\s+playlist!?$/i.test(t)) return true;
	if (/^musicabbona\s*(?:-|\u2013|\u2014)?\s*ypsig\s*rock/i.test(t)) return true;
	const mmdd25 = estraiMmdd7x72025(t);
	if (mmdd25 && SEVEN_2025_ASSIGNMENTS[mmdd25]?.ruolo === 'collettive') return true;
	return false;
}

function risolviAssociazionePlaylist(title, categoriaSlug, descrizione = '') {
	const t = (title ?? '').trim();

	if (isPlaylistExtra(t)) {
		return {
			ruolo: 'extra',
			curatore: estraiAutoreExtra(t),
		};
	}

	if (isPlaylistCollettiva(t, categoriaSlug)) {
		return {
			ruolo: 'collettive',
			curatore: 'Collettiva',
		};
	}

	const numDeriva = getNumeroDeriva(t);
	if (numDeriva !== null && DERIVA_ASSIGNMENTS[numDeriva]) {
		return {
			ruolo: DERIVA_ASSIGNMENTS[numDeriva].ruolo,
			curatore: DERIVA_ASSIGNMENTS[numDeriva].nome,
		};
	}

	const mmdd25 = estraiMmdd7x72025(t);
	if (mmdd25 && SEVEN_2025_ASSIGNMENTS[mmdd25]) {
		return {
			ruolo: SEVEN_2025_ASSIGNMENTS[mmdd25].ruolo,
			curatore: SEVEN_2025_ASSIGNMENTS[mmdd25].nome,
		};
	}

	const num26 = getNumero7x72026(t);
	if (num26 !== null && SEVEN_2026_ASSIGNMENTS[num26]) {
		return {
			ruolo: SEVEN_2026_ASSIGNMENTS[num26].ruolo,
			curatore: SEVEN_2026_ASSIGNMENTS[num26].nome,
		};
	}

	const curatoreEstratto = estraiCuratoreDaDescrizione(descrizione, '');
	if (COLLABORATORI_FORZATI.has(normArtistKey(curatoreEstratto))) {
		return {
			ruolo: 'collaboratori',
			curatore: curatoreEstratto,
		};
	}

	return {
		ruolo: 'collaboratori',
		curatore: '',
	};
}

export function isPlaylistEsclusa(p) {
	const titolo = normalizeTitleKey(p.title ?? p.titolo ?? '');
	if (!titolo) return true;
	if (TITOLI_ESCLUSI.has(titolo)) return true;
	if (titolo.startsWith('musicabbona presenta')) return true;
	const rawCat = (p.category ?? p.categoria ?? p.serie ?? '').toLowerCase().trim();
	if (rawCat === 'maledetta-domenica' || rawCat.includes('maledetta domenica')) return true;
	return false;
}

function rilevaCategoriaSlug(p) {
	const rawCat = (p.category ?? p.categoria ?? p.serie ?? '').toLowerCase().trim();
	const rawTitle = (p.title ?? p.titolo ?? '').trim();
	const titolo = rawTitle.toLowerCase();
	if (/7\s*[x×]\s*7/.test(titolo)) return '7x7';
	if (rawCat === 'deriva' || titolo.startsWith('deriva')) return 'deriva';
	if (titolo.startsWith('musicabbona') || rawCat === 'musicabbona') return 'musicabbona';
	return 'altre';
}

function is7x7Membro2026(title, curatoreNome = '') {
	if (COLLABORATORI_FORZATI.has(normArtistKey(curatoreNome))) {
		return false;
	}
	const num26 = getNumero7x72026(title);
	if (num26 !== null && SEVEN_2026_ASSIGNMENTS[num26]) {
		return SEVEN_2026_ASSIGNMENTS[num26].ruolo === 'membri';
	}
	return /^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2026\s*(?:-|\u2013|\u2014)?\s*0?\d{1,3}\s*\*/i.test(
		(title ?? '').trim()
	);
}

function is7x7Membro2025(title, curatoreNome = '') {
	if (COLLABORATORI_FORZATI.has(normArtistKey(curatoreNome))) {
		return false;
	}
	const mmdd25 = estraiMmdd7x72025(title);
	if (mmdd25 && SEVEN_2025_ASSIGNMENTS[mmdd25]) {
		return SEVEN_2025_ASSIGNMENTS[mmdd25].ruolo === 'membri';
	}
	const normalized = (title ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
	return !ECCEZIONI_COLLABORATORI_2025.has(normalized);
}

function rilevaTipo7x7(p, categoriaSlug, curatoreNome = '') {
	if (categoriaSlug !== '7x7') return '';
	const title = (p.title ?? p.titolo ?? '').trim();
	if (/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2026\b/i.test(title)) {
		return is7x7Membro2026(title, curatoreNome) ? 'membri' : 'collaboratori';
	}
	if (/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2025\b/i.test(title)) {
		return is7x7Membro2025(title, curatoreNome) ? 'membri' : 'collaboratori';
	}
	return 'collaboratori';
}

function parseGiornoMeseNelTitolo(title) {
	const t = (title ?? '').trim().toLowerCase();
	const matchGiornoMese = t.match(/(\d{1,2})\s+([a-zàèéìòù]+)/i);
	if (matchGiornoMese) {
		const giorno = Number(matchGiornoMese[1]);
		const mese = MESI_IT[matchGiornoMese[2].toLowerCase()] ?? 0;
		if (mese > 0) return mese * 100 + giorno;
	}
	for (const [nomeMese, numMese] of Object.entries(MESI_IT)) {
		if (t.includes(nomeMese)) return numMese * 100;
	}
	return null;
}

function parse7x7Data2025(title) {
	const t = (title ?? '').trim().toLowerCase();
	if (!/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2025/i.test(t)) return null;
	const matchSlash = t.match(/2025\/(\d{1,2})\/(\d{1,2})/);
	if (matchSlash) return Number(matchSlash[1]) * 100 + Number(matchSlash[2]);
	const rest = t.replace(
		/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2025\s*(?:-|\u2013|\u2014)?\s*/i,
		''
	);
	return parseGiornoMeseNelTitolo(rest) ?? 0;
}

export function getClassificazioneCronologica(title) {
	const cleanTitle = (title ?? '').trim();
	const numMb = getNumeroMusicabbona(cleanTitle);

	if (numMb !== null && numMb >= 1 && numMb <= 27) {
		return { year: '2018-2024', yearOrder: 2024, rank: numMb };
	}
	if (numMb !== null && numMb >= 28 && numMb <= 31) {
		return { year: '2025', yearOrder: 2025, rank: 100 + numMb };
	}

	const mmdd2025 = parse7x7Data2025(cleanTitle);
	if (mmdd2025 !== null && mmdd2025 <= 801) return { year: '2025', yearOrder: 2025, rank: 1000 + mmdd2025 };
	if (numMb !== null && (numMb === 32 || numMb === 33)) return { year: '2025', yearOrder: 2025, rank: 2000 + numMb };
	if (mmdd2025 !== null && mmdd2025 >= 808 && mmdd2025 <= 829) return { year: '2025', yearOrder: 2025, rank: 3000 + mmdd2025 };
	if (/^musicabbona\s*(?:-|\u2013|\u2014)?\s*ypsig\s*rock/i.test(cleanTitle)) return { year: '2025', yearOrder: 2025, rank: 4000 };
	if (numMb !== null && (numMb === 34 || numMb === 35)) return { year: '2025', yearOrder: 2025, rank: 5000 + numMb };
	if (mmdd2025 !== null && mmdd2025 >= 905) return { year: '2025', yearOrder: 2025, rank: 6000 + mmdd2025 };

	const numDeriva = getNumeroDeriva(cleanTitle);
	if (numDeriva !== null && numDeriva >= 1 && numDeriva <= 11) {
		return { year: '2025', yearOrder: 2025, rank: 6000 + DERIVA_2025_MMDD[numDeriva] + 0.5 };
	}
	if (mmdd2025 !== null) return { year: '2025', yearOrder: 2025, rank: 8000 + mmdd2025 };

	const num7x7 = getNumero7x72026(cleanTitle);
	const numMbExtra = getNumeroMusicabbonaExtra(cleanTitle);
	const numDerivaExtra = getNumeroDerivaExtra(cleanTitle);

	if (numMbExtra !== null) {
		const mmddExtra = numMbExtra === 1 ? 704 : (parseGiornoMeseNelTitolo(cleanTitle) ?? 704 + numMbExtra);
		return { year: '2026', yearOrder: 2026, rank: mmddExtra + 0.3 };
	}
	if (numDerivaExtra !== null) {
		const mmddDExtra = DERIVA_EXTRA_2026_MMDD[numDerivaExtra] ?? (805 + numDerivaExtra);
		return { year: '2026', yearOrder: 2026, rank: mmddDExtra + 0.4 };
	}
	if (numDeriva !== null && numDeriva >= 12) {
		const mmddDeriva26 = DERIVA_2026_MMDD[numDeriva] ?? (1125 + (numDeriva - 52));
		return { year: '2026', yearOrder: 2026, rank: mmddDeriva26 + 0.4 };
	}
	if (num7x7 !== null) {
		const rest7x7 = cleanTitle.replace(
			/^musicabbona\s*(?:-|\u2013|\u2014)?\s*7\s*[x×]\s*7\s*(?:-|\u2013|\u2014)?\s*2026\s*(?:-|\u2013|\u2014)?\s*0?\d{1,3}/i,
			''
		);
		const mmdd7x7 = parseGiornoMeseNelTitolo(rest7x7);
		if (mmdd7x7 !== null) return { year: '2026', yearOrder: 2026, rank: mmdd7x7 + 0.2 };
		const approxDay = Math.min(330, Math.round((num7x7 / 72) * 330));
		return { year: '2026', yearOrder: 2026, rank: (Math.floor(approxDay / 30) + 1) * 100 + (approxDay % 30) + 1 + 0.2 };
	}

	if (numMb !== null && numMb >= 36 && numMb <= 38) return { year: '2026', yearOrder: 2026, rank: 101 + (numMb - 36) };
	if (numMb !== null && (numMb === 39 || numMb === 40)) return { year: '2026', yearOrder: 2026, rank: 312 + (numMb - 39) };
	if (numMb !== null && numMb >= 41 && numMb <= 43) return { year: '2026', yearOrder: 2026, rank: 501 + (numMb - 41) };
	if (numMb === 44) return { year: '2026', yearOrder: 2026, rank: 605 };
	if (numMb === 45) return { year: '2026', yearOrder: 2026, rank: 720 };
	if (numMb === 46) return { year: '2026', yearOrder: 2026, rank: 925 };
	if (numMb !== null && (numMb === 47 || numMb === 48)) return { year: '2026', yearOrder: 2026, rank: 1112 + (numMb - 47) };
	if (numMb === 49) return { year: '2026', yearOrder: 2026, rank: 1126 };
	if (numMb !== null) return { year: '2026', yearOrder: 2026, rank: 1200 + numMb };
	return { year: '2026', yearOrder: 2026, rank: 1299 };
}

function toYouTubeMusicUrl(rawUrl, encodedTitle) {
	if (!rawUrl || rawUrl === '#') {
		return `https://music.youtube.com/search?q=${encodedTitle}`;
	}
	try {
		const u = new URL(rawUrl);
		const listId = u.searchParams.get('list');
		if (listId && (u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be'))) {
			return `https://music.youtube.com/playlist?list=${listId}`;
		}
	} catch {}
	return rawUrl;
}

const COPERTINE_STATICHE_HOME = {
	'7 x 7': '/images/cover-7x7.jpg',
	'7x7': '/images/cover-7x7.jpg',
	'7×7': '/images/cover-7x7.jpg',
	'deriva': '/images/cover-deriva.jpg',
	'musicabbona - la playlist!': '/images/cover-musicabbona.jpg',
	'musicabbona – la playlist!': '/images/cover-musicabbona.jpg',
	'musicabbona — la playlist!': '/images/cover-musicabbona.jpg',
};

function normalizzaPlaylist(p, idx) {
	const title = (p.title ?? p.titolo ?? '').trim();
	const titleKey = normalizeTitleKey(title);
	const encodedTitle = encodeURIComponent(title);
	const links = p.links || p.piattaforme || {};
	const chrono = getClassificazioneCronologica(title);
	const categoriaSlug = rilevaCategoriaSlug(p);
	const descrizioneFinale = p.description || p.theme || p.descrizione || '';
	const assoc = risolviAssociazionePlaylist(title, categoriaSlug, descrizioneFinale);

	const baseCuratore = assoc.curatore || p.author || p.curatore || 'Musicabbona';
	const curatoreNome =
		assoc.ruolo === 'collettive'
			? 'Collettiva'
			: estraiCuratoreDaDescrizione(descrizioneFinale, baseCuratore);

	const ruoloFinale =
		assoc.ruolo !== 'collettive' && COLLABORATORI_FORZATI.has(normArtistKey(curatoreNome))
			? 'collaboratori'
			: assoc.ruolo;

	const sevenType = rilevaTipo7x7(p, categoriaSlug, curatoreNome);
	const isDerivaExtra =
		categoriaSlug === 'deriva' && /^deriva\s*(?:-|\u2013|\u2014)?\s*extra\b/i.test(title);

	const curatoreBadge =
		ruoloFinale === 'membri'
			? 'MEMBRO'
			: ruoloFinale === 'collaboratori'
				? 'COLLABORATORE'
				: ruoloFinale === 'collettive'
					? 'COLLETTIVA'
					: 'EXTRA';

	const spotifyUrl = links.Spotify || links.spotify || p.spotify_url || '#';
	const rawYoutube = links.YouTube || links['YouTube Music'] || links.youtube || p.youtube_url || '';
	const youtubeUrl = toYouTubeMusicUrl(rawYoutube, encodedTitle);
	const amazonUrl = links['Amazon Music'] || links.Amazon || links.amazon || p.amazon_url || `https://music.amazon.it/search/${encodedTitle}`;
	const tidalUrl = links.TIDAL || links.Tidal || links.tidal || p.tidal_url || `https://listen.tidal.com/search?q=${encodedTitle}`;
	const qobuzUrl = links.Qobuz || links.qobuz || p.qobuz_url || `https://open.qobuz.com/search?q=${encodedTitle}`;

	const braniRaw = Array.isArray(p.tracks) ? p.tracks : p.brani || [];
	const brani = braniRaw.map((t, tIdx) => {
		const imgs = Array.isArray(t.album_images_urls) ? t.album_images_urls : [];
		return {
			position: t.position || tIdx + 1,
			spotify_id: t.spotify_id || '',
			album_id: t.album_id || '',
			title: t.title || '(brano)',
			artists: Array.isArray(t.artists) ? t.artists : [],
			album: t.album || '',
			cover: imgs[imgs.length - 1] || imgs[0] || '',
			duration_ms: t.duration_ms || 0,
			spotify_url: t.spotify_url || '',
		};
	});

	const generi = Array.isArray(p.genres)
		? p.genres.map((g) => String(g).trim().toLowerCase()).filter(Boolean)
		: [];

	const artistiSet = new Set();
	for (const b of brani) {
		for (const a of b.artists) {
			if (a) artistiSet.add(a.trim());
		}
	}

	const copertinaStatica = COPERTINE_STATICHE_HOME[titleKey] || '';
	const copertinaFinale = copertinaStatica || p.cover || p.copertina || '';

	return {
		...p,
		id: p.id || p.spotify_id || `pl-${idx}`,
		title,
		titolo: title,
		copertina: copertinaFinale,
		curatore: curatoreNome,
		curatoreRuolo: ruoloFinale,
		curatoreTag: curatoreNome,
		curatoreBadge,
		data: chrono.year === '2018-2024' ? '2018–2024' : chrono.year,
		descrizione: descrizioneFinale,
		brani,
		generi,
		artistiList: Array.from(artistiSet),
		categoriaSlug,
		sevenType,
		isDerivaExtra,
		displayYear: chrono.year,
		yearOrder: chrono.yearOrder,
		chronoRank: chrono.rank,
		originalIndex: idx,
		urls: {
			spotify: spotifyUrl,
			youtube: youtubeUrl,
			amazon: amazonUrl,
			tidal: tidalUrl,
			qobuz: qobuzUrl,
		},
	};
}

export function getTutteLePlaylist() {
	const rawList = Array.isArray(archivioData) ? archivioData : archivioData?.playlists || [];
	return rawList
		.filter((p) => !isPlaylistEsclusa(p))
		.map((p, idx) => normalizzaPlaylist(p, idx))
		.sort((a, b) => {
			if (a.yearOrder !== b.yearOrder) return b.yearOrder - a.yearOrder;
			if (a.chronoRank !== b.chronoRank) return b.chronoRank - a.chronoRank;
			return a.originalIndex - b.originalIndex;
		});
}

export function getPlaylistMasterHome() {
	const rawList = Array.isArray(archivioData) ? archivioData : archivioData?.playlists || [];
	return rawList
		.map((p, idx) => ({ p, idx, key: normalizeTitleKey(p.title ?? p.titolo ?? '') }))
		.filter(({ key }) => TITOLI_SOLO_HOME.has(key))
		.map(({ p, idx }) => normalizzaPlaylist(p, idx));
}

export function getCuratoriECollettive() {
	const playlists = getTutteLePlaylist();
	const membriMap = new Map();
	const collabMap = new Map();
	const extraMap = new Map();
	const collettive = [];

	for (const nomeMembro of MEMBRI_UFFICIALI) {
		membriMap.set(nomeMembro, {
			nome: nomeMembro,
			ruolo: 'membri',
			etichetta: 'MEMBRO',
			playlists: [],
		});
	}

	for (const pl of playlists) {
		const ruolo = pl.curatoreRuolo;
		const nome = (pl.curatore || '').trim();

		if (ruolo === 'collettive') {
			collettive.push(pl);
			continue;
		}

		if (ruolo === 'extra') {
			const autore = nome || estraiAutoreExtra(pl.title);
			if (!extraMap.has(autore)) {
				extraMap.set(autore, {
					nome: autore,
					ruolo: 'extra',
					etichetta: 'EXTRA',
					playlists: [],
				});
			}
			extraMap.get(autore).playlists.push(pl);
			continue;
		}

		if (ruolo === 'membri') {
			const targetNome = nome || MEMBRI_UFFICIALI[0];
			if (!membriMap.has(targetNome)) {
				membriMap.set(targetNome, {
					nome: targetNome,
					ruolo: 'membri',
					etichetta: 'MEMBRO',
					playlists: [],
				});
			}
			membriMap.get(targetNome).playlists.push(pl);
			continue;
		}

		if (nome) {
			if (!collabMap.has(nome)) {
				collabMap.set(nome, {
					nome,
					ruolo: 'collaboratori',
					etichetta: 'COLLABORATORE',
					playlists: [],
				});
			}
			collabMap.get(nome).playlists.push(pl);
		}
	}

	const sortAlfabetico = (a, b) =>
		String(a.nome || '').localeCompare(String(b.nome || ''), 'it', { sensitivity: 'base' });

	const membri = Array.from(membriMap.values()).sort(sortAlfabetico);
	const collaboratori = Array.from(collabMap.values()).sort(sortAlfabetico);
	const extra = Array.from(extraMap.values()).sort(sortAlfabetico);
	const tutti = [...membri, ...collaboratori].sort(sortAlfabetico);

	return {
		tutti,
		membri,
		collaboratori,
		collettive,
		extra,
	};
}

export function getTuttiIGeneri(playlists = null) {
	const list = playlists || getTutteLePlaylist();
	const counts = new Map();
	for (const p of list) {
		for (const g of p.generi || []) {
			counts.set(g, (counts.get(g) || 0) + 1);
		}
	}
	return Array.from(counts.entries())
		.map(([nome, count]) => ({ nome, count }))
		.sort((a, b) => b.count - a.count || a.nome.localeCompare(b.nome, 'it'));
}

export function getArtistsMetaMap() {
	return (archivioData && typeof archivioData === 'object' && archivioData.artists_meta) || {};
}

export function getTuttiGliArtisti() {
	const playlists = [...getPlaylistMasterHome(), ...getTutteLePlaylist()];
	const metaMap = getArtistsMetaMap();
	const bySlug = new Map();

	for (const pl of playlists) {
		for (const tr of pl.brani || []) {
			for (const rawName of tr.artists || []) {
				const name = String(rawName || '').trim();
				const slug = slugify(name);
				if (!name || !slug) continue;

				if (!bySlug.has(slug)) {
					const mb = metaMap[normArtistKey(name)] || {};
					bySlug.set(slug, {
						slug,
						name: mb.name || name,
						type: mb.type || '',
						country: mb.country || '',
						begin: mb.begin || '',
						end: mb.end || '',
						ended: Boolean(mb.ended),
						disambiguation: mb.disambiguation || '',
						genres: Array.isArray(mb.genres) ? mb.genres : [],
						musicbrainzUrl: mb.musicbrainz_url || '',
						playlistsMap: new Map(),
						brani: [],
					});
				}

				const entry = bySlug.get(slug);
				if (!entry.playlistsMap.has(pl.id)) {
					entry.playlistsMap.set(pl.id, pl);
				}
				entry.brani.push({
					title: tr.title,
					album: tr.album,
					playlistId: pl.id,
					playlistTitle: pl.title,
					playlistYear: pl.displayYear,
					spotifyUrl: tr.spotify_url,
				});
			}
		}
	}

	return Array.from(bySlug.values())
		.map((a) => ({
			...a,
			playlists: Array.from(a.playlistsMap.values()),
		}))
		.sort((a, b) => b.playlists.length - a.playlists.length || a.name.localeCompare(b.name, 'it'));
}

export function getPlaylistPerCategoria(categoria, playlists = null) {
	const slug = typeof categoria === 'string'
		? categoria.trim().toLowerCase()
		: String(categoria?.slug || categoria?.categoria || '').trim().toLowerCase();

	const list = Array.isArray(playlists) ? playlists : getTutteLePlaylist();

	if (!slug || slug === 'tutte' || slug === 'all') {
		return list;
	}

	const categoriePrincipaliSlugs = new Set(
		CATEGORIE_PRINCIPALI.map((c) => c.slug).filter((s) => s !== 'altre')
	);

	if (slug === 'altre') {
		return list.filter((p) => !categoriePrincipaliSlugs.has(p.categoriaSlug));
	}

	return list.filter((p) => p.categoriaSlug === slug);
}
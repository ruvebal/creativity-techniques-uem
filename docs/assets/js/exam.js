/**
 * exam.js — Alpine.js interactive training exam.
 * Modes: study (instant feedback) · exam (timed) · review (after submit).
 * Supports multichoice, truefalse, matching, essay (self-check).
 */
function registerExamApp() {
	Alpine.data('examApp', () => ({
		mode: 'study',
		currentIndex: 0,
		answers: {},
		matchingAnswers: {},
		matchingLocked: {},
		essayText: {},
		essayRevealed: {},
		submitted: false,
		score: 0,
		timerSeconds: 0,
		timerInterval: null,
		durationMinutes: 90,
		questions: [],
		questionFractions: {},
		questionPoints: {},
		questionTypes: {},
		matchingCorrect: {},
		totalQuestions: 0,
		totalPoints: 0,
		scorablePoints: 0,
		storageKey: 'exam-training-v1',

		init(opts = {}) {
			if (opts.storageKey) this.storageKey = opts.storageKey;
			if (opts.durationMinutes) this.durationMinutes = opts.durationMinutes;

			const slides = document.querySelectorAll('.exam-slide');
			this.questions = [];
			this.scorablePoints = 0;

			slides.forEach((slide) => {
				const id = slide.dataset.qId || slide.id.replace('slide-', '');
				const type = slide.dataset.qType || 'multichoice';
				const pts = parseFloat(slide.dataset.qPoints); // decimals: 0.12, 2.5 …
				this.questions.push({ id, type });
				this.questionTypes[id] = type;
				this.questionPoints[id] = Number.isFinite(pts) ? pts : 0;
				if (type !== 'essay') this.scorablePoints += this.questionPoints[id];

				if (type === 'multichoice' || type === 'truefalse') {
					const fractions = [];
					slide.querySelectorAll('.exam-answer-btn').forEach((btn) => {
						fractions.push(parseInt(btn.dataset.fraction || '0', 10) || 0);
					});
					this.questionFractions[id] = fractions;
				}

				if (type === 'matching') {
					this.matchingCorrect[id] = Array.from(
						slide.querySelectorAll('.exam-match-select'),
					).map((sel) => sel.dataset.correct || '');
					this.matchingAnswers[id] = this.matchingAnswers[id] || {};
				}
			});

			this.totalQuestions = this.questions.length;
			this.totalPoints = Math.round(Object.values(this.questionPoints).reduce((a, b) => a + b, 0) * 100) / 100;
			this.scorablePoints = Math.round(this.scorablePoints * 100) / 100;

			const hash = window.location.hash;
			if (hash.includes('mode=exam')) this.setMode('exam');

			this._restore();

			document.addEventListener('keydown', (e) => {
				if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT')) {
					return;
				}
				const key = e.key.toUpperCase();
				const q = this.questions[this.currentIndex];
				if (!q) return;
				if (q.type === 'truefalse' && (key === 'T' || key === 'F')) {
					this.selectAnswer(q.id, key === 'T' ? 0 : 1);
				} else if (['A', 'B', 'C', 'D'].includes(key) && (q.type === 'multichoice' || q.type === 'truefalse')) {
					this.selectAnswer(q.id, key.charCodeAt(0) - 65);
				}
				if (e.key === 'Enter' && this.mode === 'exam' && !this.submitted) {
					this.submitExam();
				}
			});
		},

		setMode(mode) {
			// Review is open any time except in the middle of a timed attempt.
			if (mode === 'review' && this.mode === 'exam' && !this.submitted) return;
			if (mode === 'exam' && this.submitted) return;
			this.mode = mode;
			window.location.hash = `mode=${mode}`;
			if (mode === 'exam' && !this.submitted) this.startTimer();
			else this.stopTimer();
			if (mode === 'study' && !this.submitted) {
				// keep answers for study continuity
			}
		},

		prevQuestion() {
			if (this.currentIndex > 0) this.currentIndex--;
		},
		nextQuestion() {
			if (this.currentIndex < this.totalQuestions - 1) this.currentIndex++;
		},
		goTo(idx) {
			if (idx >= 0 && idx < this.totalQuestions) this.currentIndex = idx;
		},

		resetExam() {
			if (!confirm('Reset all answers?')) return;
			this.stopTimer();
			this.answers = {};
			this.matchingAnswers = {};
			this.matchingLocked = {};
			this.essayText = {};
			this.essayRevealed = {};
			this.submitted = false;
			this.score = 0;
			this.timerSeconds = 0;
			this.currentIndex = 0;
			this.mode = 'study';
			window.location.hash = 'mode=study';
			document.querySelectorAll('.exam-match-select').forEach((s) => {
				s.value = '';
			});
			document.querySelectorAll('.exam-essay-input').forEach((t) => {
				t.value = '';
			});
			try {
				localStorage.removeItem(this.storageKey);
			} catch (e) {}
		},

		handleEscape() {
			if (this.mode === 'exam' && !this.submitted) {
				if (confirm('Leave the mock exam? Your progress is kept.')) this.setMode('study');
			}
		},

		selectAnswer(qId, answerIdx) {
			if (this.mode === 'review') return;
			if (this.mode === 'study' && this.answers[qId] !== undefined && this.answers[qId] !== null) return;
			const fractions = this.questionFractions[qId];
			if (!fractions || answerIdx >= fractions.length) return;
			this.answers[qId] = answerIdx;
			this._save();
			if (this.mode === 'study') {
				setTimeout(() => {
					if (this.currentIndex < this.totalQuestions - 1) this.nextQuestion();
				}, 1100);
			}
		},

		selectMatching(qId, rowIdx, value) {
			if (!this.matchingAnswers[qId]) this.matchingAnswers[qId] = {};
			this.matchingAnswers[qId][rowIdx] = value;
			this._save();
		},

		lockMatching(qId) {
			const expected = this.matchingCorrect[qId] || [];
			const got = this.matchingAnswers[qId] || {};
			for (let i = 0; i < expected.length; i++) {
				if (!got[i]) {
					alert('Complete every match before checking.');
					return;
				}
			}
			this.matchingLocked[qId] = true;
			this._save();
		},

		setEssay(qId, value) {
			this.essayText[qId] = value;
			this._save();
		},

		revealEssay(qId) {
			this.essayRevealed[qId] = true;
			this._save();
		},

		isAnswered(qId) {
			const type = this.questionTypes[qId];
			if (type === 'matching') return !!this.matchingLocked[qId] || this.mode === 'exam' && this._matchingComplete(qId);
			if (type === 'essay') return !!this.essayRevealed[qId] || !!(this.essayText[qId] || '').trim();
			return this.answers[qId] !== undefined && this.answers[qId] !== null;
		},

		_matchingComplete(qId) {
			const expected = this.matchingCorrect[qId] || [];
			const got = this.matchingAnswers[qId] || {};
			return expected.every((_, i) => !!got[i]);
		},

		isCorrect(qId) {
			const type = this.questionTypes[qId];
			if (type === 'essay') return true; // unscored practice
			if (type === 'matching') {
				const expected = this.matchingCorrect[qId] || [];
				const got = this.matchingAnswers[qId] || {};
				if (!expected.length) return false;
				return expected.every((ans, i) => got[i] === ans);
			}
			const idx = this.answers[qId];
			if (idx === undefined || idx === null) return false;
			const fractions = this.questionFractions[qId];
			return fractions && fractions[idx] > 0;
		},

		submitExam() {
			if (this.answeredCount < this.totalQuestions) {
				if (
					!confirm(
						`You answered ${this.answeredCount} of ${this.totalQuestions}. Submit anyway?`,
					)
				) {
					return;
				}
			}
			// Lock all matchings for scoring
			for (const q of this.questions) {
				if (q.type === 'matching' && this._matchingComplete(q.id)) {
					this.matchingLocked[q.id] = true;
				}
				if (q.type === 'essay') this.essayRevealed[q.id] = true;
			}
			this.submitted = true;
			this.stopTimer();
			this._calculateScore();
			this._save();
			this.setMode('review');
			this.currentIndex = 0;
		},

		_calculateScore() {
			let total = 0;
			for (const q of this.questions) {
				if (q.type === 'essay') continue;
				if (this.isCorrect(q.id)) total += this.questionPoints[q.id] || 0;
			}
			this.score = Math.round(total * 100) / 100;
		},

		startTimer() {
			this.stopTimer();
			this.timerSeconds = this.durationMinutes * 60;
			this.timerInterval = setInterval(() => {
				this.timerSeconds--;
				if (this.timerSeconds <= 0) {
					this.timerSeconds = 0;
					this.submitExam();
				}
			}, 1000);
		},

		stopTimer() {
			if (this.timerInterval) {
				clearInterval(this.timerInterval);
				this.timerInterval = null;
			}
		},

		get answeredCount() {
			return this.questions.filter((q) => this.isAnswered(q.id)).length;
		},

		get progressPercent() {
			if (this.totalQuestions === 0) return 0;
			return Math.round((this.answeredCount / this.totalQuestions) * 100);
		},

		get timerDisplay() {
			const m = Math.floor(this.timerSeconds / 60);
			const s = this.timerSeconds % 60;
			return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
		},

		get scorePct() {
			if (this.scorablePoints === 0) return 0;
			return Math.round((this.score / this.scorablePoints) * 100);
		},

		getDisplayIndex(qId) {
			const idx = this.questions.findIndex((q) => q.id === qId);
			return idx >= 0 ? idx + 1 : '?';
		},

		_save() {
			try {
				localStorage.setItem(
					this.storageKey,
					JSON.stringify({
						answers: this.answers,
						matchingAnswers: this.matchingAnswers,
						matchingLocked: this.matchingLocked,
						essayText: this.essayText,
						essayRevealed: this.essayRevealed,
						submitted: this.submitted,
						score: this.score,
						currentIndex: this.currentIndex,
					}),
				);
			} catch (e) {}
		},

		_restore() {
			try {
				const raw = localStorage.getItem(this.storageKey);
				if (!raw) return;
				const data = JSON.parse(raw);
				if (data.answers) this.answers = data.answers;
				if (data.matchingAnswers) this.matchingAnswers = data.matchingAnswers;
				if (data.matchingLocked) this.matchingLocked = data.matchingLocked;
				if (data.essayText) this.essayText = data.essayText;
				if (data.essayRevealed) this.essayRevealed = data.essayRevealed;
				if (data.currentIndex !== undefined) this.currentIndex = data.currentIndex;
				if (data.submitted) {
					this.submitted = true;
					this._calculateScore();
				}
				// Restore matching selects / essays
				requestAnimationFrame(() => {
					for (const [qId, rows] of Object.entries(this.matchingAnswers || {})) {
						const slide = document.getElementById(`slide-${qId}`);
						if (!slide) continue;
						slide.querySelectorAll('.exam-match-select').forEach((sel, i) => {
							if (rows[i] != null) sel.value = rows[i];
						});
					}
					for (const [qId, text] of Object.entries(this.essayText || {})) {
						const ta = document.getElementById(`essay-${qId}`);
						if (ta) ta.value = text;
					}
				});
			} catch (e) {}
		},
	}));
}

if (window.Alpine) registerExamApp();
else document.addEventListener('alpine:init', registerExamApp);

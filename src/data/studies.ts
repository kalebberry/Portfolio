export type StudyCategoryId =
	| 'design-composition'
	| 'motion-interaction'
	| 'creative-coding'
	| 'engineering-explorations';

export interface StudyCategory {
	id: StudyCategoryId;
	number: string;
	title: string;
	description: string;
}

export interface StudyEntry {
	slug: string;
	title: string;
	category: StudyCategoryId;
	categoryLabel: string;
	year: string;
	status: string;
	ratio: '16/9' | '4/3' | '3/4' | 'square';
	variant: 'tall' | 'wide' | 'dark' | 'silver';
	summary: string;
	focus: string;
	context: string;
	exploration: string[];
	takeaway: string;
}

export const studyCategories: StudyCategory[] = [
	{
		id: 'design-composition',
		number: '01',
		title: 'Design & Composition',
		description:
			'Grid systems, negative space, proportion, and typographic pacing explored through native CSS.',
	},
	{
		id: 'motion-interaction',
		number: '02',
		title: 'Motion & Interaction',
		description:
			'Tactile transitions, refracted-light cues, and accessible movement patterns that respect reduced motion.',
	},
	{
		id: 'creative-coding',
		number: '03',
		title: 'Creative Coding',
		description:
			'Lightweight visual experiments built with CSS geometry, gradients, and aspect-ratio framing.',
	},
	{
		id: 'engineering-explorations',
		number: '04',
		title: 'Engineering Explorations',
		description:
			'Architecture notes on zero-runtime layout tools, component contracts, and human-centered workflows.',
	},
];

export const studies: StudyEntry[] = [
	{
		slug: 'spatial-rhythm-grids',
		title: 'Spatial Rhythm & Asymmetric Grids',
		category: 'design-composition',
		categoryLabel: 'Design & Composition',
		year: '2026',
		status: 'Study',
		ratio: '4/3',
		variant: 'tall',
		summary:
			'Balancing explicit 12-track spans with open negative space so editorial sections breathe without feeling random.',
		focus: 'CSS Grid · Container Queries',
		context:
			'Most marketing grids fill every track symmetrically. This study explores intentional asymmetry — pairing dense copy columns with quiet vertical intervals and consistent alignment axes.',
		exploration: [
			'Offset tracks using native grid-column-start and explicit spans in Vaelis.',
			'Container-query collapse points so asymmetric rows stack cleanly without orphan whitespace.',
			'Consistent vertical baseline intervals across alternating light and muted bands.',
		],
		takeaway:
			'Restraint in track usage makes each content block easier to scan than filling every column equally.',
	},
	{
		slug: 'typographic-hierarchy',
		title: 'Typographic Scale & Editorial Hierarchy',
		category: 'design-composition',
		categoryLabel: 'Design & Composition',
		year: '2026',
		status: 'Study',
		ratio: '3/4',
		variant: 'silver',
		summary:
			'Using fluid clamp() steps, uppercase display markers, and strict line measures to guide readers effortlessly.',
		focus: 'Type Scale · Readability',
		context:
			'When headings, metadata, and body copy compete for attention, pages feel noisy. This study tests clear separation using a fluid scale and constrained reading widths.',
		exploration: [
			'Pairing display headlines with wide-tracked mono eyebrows for immediate section scanning.',
			'Capping body paragraphs between 42ch and 62ch for comfortable long-form reading.',
			'Maintaining consistent spacing between headings, rules, and supporting copy.',
		],
		takeaway:
			'Clear hierarchy comes more from spacing and measure than from stacking decorative styles.',
	},
	{
		slug: 'refracted-glass-surfaces',
		title: 'Refracted Light & Glass Borders',
		category: 'motion-interaction',
		categoryLabel: 'Motion & Interaction',
		year: '2026',
		status: 'Study',
		ratio: '16/9',
		variant: 'dark',
		summary:
			'Layered backdrop blur, masked prismatic borders, and restrained specular sheen in pure CSS.',
		focus: 'CSS Masks · Hover States',
		context:
			'Heavy glassmorphism often distracts from content. This study distills refraction down to a 1px prismatic edge and subtle hover highlight that fits a calm monochrome interface.',
		exploration: [
			'Using mask-composite: exclude to render sharp 1px gradient borders with rounded corners.',
			'Tuning subtle saturation and brightness inside backdrop-filter for neutral surfaces.',
			'Sliding specular sheen strictly on pointer hover and keyboard focus.',
		],
		takeaway:
			'Keeping refraction at the edges lets a monochrome palette gain warmth without losing discipline.',
	},
	{
		slug: 'reduced-motion-transitions',
		title: 'Calm Transitions & Reduced Motion',
		category: 'motion-interaction',
		categoryLabel: 'Motion & Interaction',
		year: '2026',
		status: 'Study',
		ratio: '4/3',
		variant: 'wide',
		summary:
			'Designing hover, underline, and reveal transitions that clarify state while honoring user motion preferences.',
		focus: 'Accessibility · CSS Transitions',
		context:
			'Interaction feedback should confirm intent without distracting the reader. Every transition in this exploration pairs transform-only motion with a clean prefers-reduced-motion fallback.',
		exploration: [
			'Scale-based bottom rules that draw smoothly from the leading edge.',
			'Consistent easing curves across links, controls, and surface transitions.',
			'Instant state changes when prefers-reduced-motion: reduce is active.',
		],
		takeaway:
			'Accessible motion feels responsive when active and completely invisible when disabled.',
	},
	{
		slug: 'editorial-gradient-plates',
		title: 'Monochrome Gradient Plates',
		category: 'creative-coding',
		categoryLabel: 'Creative Coding',
		year: '2026',
		status: 'Study',
		ratio: 'square',
		variant: 'dark',
		summary:
			'Composing tonal placeholder plates with pure CSS gradients to evaluate page rhythm before final artwork.',
		focus: 'CSS Gradients · Visual Pacing',
		context:
			'Before photography or illustrations are finalized, blank gray boxes distort contrast decisions. Tonal plates let light and dark weights be balanced early in layout design.',
		exploration: [
			'Mixing silver, warm light, and deep charcoal gradient plates across neighboring bands.',
			'Checking visual weight across mixed 3:4, 4:3, and golden aspect ratios.',
			'Avoiding SVG bloat in favor of lightweight CSS surfaces.',
		],
		takeaway:
			'Evaluating tonal balance early prevents awkward visual jumps when final media drops in.',
	},
	{
		slug: 'css-aspect-ratio-framing',
		title: 'Proportional Media Framing',
		category: 'creative-coding',
		categoryLabel: 'Creative Coding',
		year: '2026',
		status: 'Study',
		ratio: '3/4',
		variant: 'tall',
		summary:
			'Testing 3:4, 4:3, square, and golden ratio frames together to build steady editorial cadence.',
		focus: 'aspect-ratio · object-fit',
		context:
			'Consistent framing keeps mixed portrait and landscape visuals aligned across responsive viewports without layout shift.',
		exploration: [
			'Using Vaelis vl-ratio presets for predictable intrinsic proportions.',
			'Preventing cumulative layout shift by matching image dimensions to frame ratios.',
			'Pairing tall detail frames beside compact landscape overviews.',
		],
		takeaway:
			'Intentional ratios turn disparate visuals into a cohesive editorial sequence.',
	},
	{
		slug: 'zero-runtime-layout-systems',
		title: 'Zero-Runtime Layout Architecture',
		category: 'engineering-explorations',
		categoryLabel: 'Engineering Explorations',
		year: '2026',
		status: 'Exploration',
		ratio: '4/3',
		variant: 'silver',
		summary:
			'Structuring a reusable CSS composition layer with cascade layers, logical properties, and static checks.',
		focus: '@layer · Native CSS',
		context:
			'Modern browsers handle grids, subgrids, container queries, and aspect ratios natively. This exploration documents how to package those capabilities without JavaScript overhead.',
		exploration: [
			'Encapsulating layout rules inside @layer vl-grid so author CSS overrides cleanly.',
			'Using logical properties for direction-agnostic spacing and borders.',
			'Keeping APIs explicit and small enough to learn in one sitting.',
		],
		takeaway:
			'Small, predictable primitives outperform large utility frameworks when maintainability matters.',
	},
	{
		slug: 'human-centered-ai-workflows',
		title: 'Human-Centered AI Collaboration',
		category: 'engineering-explorations',
		categoryLabel: 'Engineering Explorations',
		year: '2026',
		status: 'Exploration',
		ratio: '16/9',
		variant: 'wide',
		summary:
			'Notes on using AI for leverage while keeping architectural judgment, debugging, and ownership with the engineer.',
		focus: 'Workflows · Ownership',
		context:
			'AI speeds up boilerplate and exploration, yet uncritical delegation erodes engineering understanding. This study outlines practical guardrails used inside Kangae.',
		exploration: [
			'Separating tedious execution from core design and reasoning work.',
			'Verifying outputs against source files, tests, and browser behavior.',
			'Returning control once a blocker is cleared.',
		],
		takeaway:
			'The best AI workflow strengthens your independent judgment instead of replacing it.',
	},
];

export const featuredStudies: StudyEntry[] = [
	studies[0],
	studies[2],
	studies[4],
	studies[6],
];

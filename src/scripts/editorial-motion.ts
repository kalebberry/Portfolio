import gsap from 'gsap';

const initEditorialMotion = () => {
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion) return;

	if (document.documentElement.dataset.motionInit === 'true') return;
	document.documentElement.dataset.motionInit = 'true';

	// Apply smooth, unhurried fade-and-rise reveals consistently across every page
	// (home, about, work case studies, studies archive, individual study pages).
	const revealGroups = Array.from(
		document.querySelectorAll<HTMLElement>(
			[
				'.ed-section-header',
				'.ed-pause__inner',
				'.ed-experience-intro',
				'.ed-role-featured',
				'.ed-overlap-wrap',
				'.ed-contact-list',
				'.ed-matrix',
				'.ed-mixed-row',
				'.ed-study-preview',
				'.ed-study-collection',
				'.ed-meta-row',
				'.ed-list-ruled',
				'.ed-experiment-frame',
				'.ed-next-bar',
				'.ed-band .vl-grid',
			].join(', ')
		)
	).filter((el, index, all) => {
		// Avoid nesting a revealed element inside another revealed ancestor.
		return !all.some((other) => other !== el && other.contains(el));
	});

	if (!revealGroups.length) return;

	const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
	const pending: HTMLElement[] = [];

	revealGroups.forEach((el) => {
		const rect = el.getBoundingClientRect();
		if (rect.top > viewportHeight * 0.94) {
			gsap.set(el, { opacity: 0, y: 16, force3D: true, willChange: 'transform, opacity' });
			pending.push(el);
		}
	});

	if (!pending.length) return;

	const observer = new IntersectionObserver(
		(entries, obs) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const target = entry.target as HTMLElement;
				obs.unobserve(target);

				gsap.to(target, {
					opacity: 1,
					y: 0,
					duration: 0.95,
					ease: 'power2.out',
					force3D: true,
					clearProps: 'transform,opacity,willChange',
				});
			});
		},
		{
			rootMargin: '0px 0px -4% 0px',
			threshold: 0.02,
		}
	);

	pending.forEach((el) => observer.observe(el));
};

initEditorialMotion();

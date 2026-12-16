// Impact section: six headline numbers, each with a small data graphic and the evidence behind it.
// To update a number, edit its evidence list below: the headline counts are derived from the lists.
// Numbers cover the last five calendar years (January 2022 to December 2026). Last checked: 16 December 2026.
(function () {
    const grid = document.getElementById('impact-grid');
    if (!grid) return;

    // ---------- Evidence ----------
    const BULLETIN = 'https://www.rki.de/DE/Aktuelles/Publikationen/Epidemiologisches-Bulletin/';

    const policy = [
        { meta: 'WHO · 2026', title: 'Guidance for using modelling for immunization decision-making', url: 'https://iris.who.int/items/42a73034-7e6e-4363-af5e-8ede95675828', text: 'Stefan Flasche was part of the WHO advisory subgroup that oversaw the guidance and provided technical input.' },
        { meta: 'STIKO · 2026', title: 'Pneumococcal vaccination for children and adolescents with risk factors', url: BULLETIN + '2026/02_26.pdf', text: 'Stefan Flasche is a co-author of the recommendation and its scientific justification.' },
        { meta: 'WHO · 2025', title: 'Position paper on protecting infants against RSV', url: 'https://www.who.int/publications/i/item/WER10022', text: 'Cites our cost-effectiveness analysis of maternal vaccination and monoclonal antibodies.' },
        { meta: 'WHO · 2025', title: 'Position paper on pneumococcal conjugate vaccines in children under 5', url: 'https://www.who.int/publications/i/item/who-wer10039-411-437', text: 'Cites our trial of reduced-dose PCV10 schedules in Viet Nam.' },
        { meta: 'STIKO · 2025', title: 'RSV vaccination of older adults: addition of an mRNA vaccine', url: BULLETIN + '2025/15_25.pdf', text: 'Stefan Flasche is a co-author of the recommendation and its scientific justification.' },
        { meta: 'STIKO · 2024', title: 'RSV vaccination for adults aged 75 and over, and for those aged 60 to 74 at higher risk', url: BULLETIN + '2024/32_24.pdf', text: 'Cites our RSV transmission modelling for Germany. Stefan Flasche is a co-author.' },
        { meta: 'STIKO · 2024', title: 'Nirsevimab to protect newborns and infants against RSV', url: BULLETIN + '2024/26_24.pdf', text: 'Cites our RSV transmission modelling for Germany. Stefan Flasche is a co-author.' },
        { meta: 'JCVI · 2023', title: 'RSV immunisation programme for infants and older adults in the UK', url: 'https://www.gov.uk/government/publications/rsv-immunisation-programme-jcvi-advice-7-june-2023/respiratory-syncytial-virus-rsv-immunisation-programme-for-infants-and-older-adults-jcvi-full-statement-11-september-2023', text: 'Cites three RSV modelling studies co-authored by David Hodgson.' }
    ];

    const advisory = [
        { short: 'STIKO', meta: 'Germany', title: 'Standing Committee on Vaccination (STIKO)', url: 'https://www.rki.de/EN/Topics/Infectious-diseases/Immunisation/STIKO/Members/members-node.html', text: 'Stefan Flasche, member' },
        { short: 'IVIR-AC', meta: 'WHO', title: 'Immunization and Vaccines-related Implementation Research Advisory Committee (IVIR-AC)', url: 'https://www.who.int/groups/immunization-and-vaccines-related-implementation-research-advisory-committee', text: 'Stefan Flasche, member' },
        { short: 'SAGE', meta: 'WHO', title: 'SAGE Working Group on Pneumococcal Vaccines', url: 'https://www.who.int/groups/strategic-advisory-group-of-experts-on-immunization/working-groups/pneumococcal-vaccines', text: 'Stefan Flasche, expert member' },
        { short: 'JCVI', meta: 'United Kingdom', title: 'Joint Committee on Vaccination and Immunisation (JCVI), pneumococcal sub-committee', url: 'https://www.gov.uk/government/policy-advisory-groups/joint-committee-on-vaccination-and-immunisation', text: 'Stefan Flasche, member' },
        { short: 'SPI-M-O', meta: 'United Kingdom · COVID-19 response', title: 'Scientific Pandemic Influenza Group on Modelling, Operational sub-group (SPI-M-O)', url: 'https://www.gov.uk/government/publications/scientific-advisory-group-for-emergencies-sage-coronavirus-covid-19-response-membership/list-of-participants-of-sage-and-related-sub-groups#scientific-pandemic-influenza-group-on-modelling-spi-m-o', text: 'Billy Quilty, participant during the pandemic' }
    ];

    // [place, papers since 2022 with a co-author based there], from PubMed affiliations
    const places = [
        ['United Kingdom', 86], ['Australia', 31], ['United States', 19], ['The Gambia', 13], ['China', 11],
        ['Japan', 11], ['Kenya', 11], ['South Africa', 11], ['Hong Kong', 8], ['South Korea', 8], ['Switzerland', 8],
        ['Netherlands', 7], ['Viet Nam', 7], ['Finland', 6], ['India', 6], ['Qatar', 6], ['Denmark', 5], ['Malawi', 5],
        ['Somaliland', 5], ['Belgium', 4], ['France', 3], ['Brazil', 2], ['Singapore', 2], ['Canada', 1], ['Fiji', 1],
        ['Israel', 1], ['Mongolia', 1], ['New Zealand', 1], ['Norway', 1], ['Philippines', 1], ['Saudi Arabia', 1],
        ['Spain', 1], ['Sweden', 1], ['Tanzania', 1], ['Uganda', 1]
    ];

    // B-IDDE training sessions; ym = year-month, used by the timeline graphic
    const bidde = [
        ['2026-12', 'IDD career pathways and opportunities', 'Berit Lange, Finlay Campbell, Frank Sandmann, Stefan Scholz, Zoe Ingram and Stefanie Althoff'],
        ['2026-11', 'Scientific communication through visualization', 'Stefan Flasche', 'https://stefanflasche.github.io/2026_10-BIDDE-Vis/'],
        ['2026-10', 'Epidemic modelling with the R package pomp', 'Matthieu Domenech de Cellès and MPI team', 'https://github.com/cakussmaul/pompWorkshop'],
        ['2026-09', 'Reproducible, AI-assisted modelling and data science projects', 'Andreas Handel', 'https://www.andreashandel.com/presentations/2026-09-BIDDE-tutorial/'],
        ['2026-07', 'A whirlwind tour of MCMC samplers and diagnostics', 'David Hodgson', 'https://bidde.ccgh-idd.de/bidde_sampler_talk.pdf'],
        ['2026-06', 'An introduction to health economic analyses in IDD', 'Sebastian Gruhn and Ulrich Reinacher'],
        ['2026-05', 'Behind the data: infectious disease diagnostics for data scientists', 'Anna Fruehauf and Nadine Olk'],
        ['2026-04', 'A hitchhiker’s guide to vibe coding in IDD', 'Billy Quilty', 'https://github.com/ccgh-idd/hitchhikers_guide_to_vibe_coding_in_idd'],
        ['2026-03', 'Introduction to phylogenetic inference', 'Matej Kriznar', 'https://github.com/ccgh-idd/Phylogenetics-Workshop'],
        ['2026-02', 'Introduction to R Shiny', 'Hugo Soubrier', 'https://github.com/ccgh-idd/shiny-intro'],
        ['2026-01', 'ODIN2 for model fitting', 'Julia Mayer', 'https://github.com/ccgh-idd/odin-monty-training'],
        ['2025-12', 'Introduction to MCMC', 'Ayaka Monoi', 'https://github.com/ccgh-idd/bayesintro'],
        ['2025-11', 'Epiverse for outbreak analyses', 'Carmen Tamayo Cuartero', 'https://epiverse-trace.github.io/learn.html'],
        ['2025-10', 'Docker', 'Matej Kriznar', 'https://github.com/ccgh-idd/Docker-Workshop']
    ].map(([ym, title, text, url]) => ({ ym, title, text, url, meta: monthYear(ym) }));

    const workshops = [
        ['2026-11', 'The future of vaccines: CCGH Industry Dialogue', 'Academic researchers, global health specialists and vaccine manufacturers in Berlin', 'https://vaccevent.ccgh-idd.de/'],
        ['2026-05', 'Joint scientific networking event with HZI Braunschweig', 'With the Helmholtz Centre for Infection Research'],
        ['2025-06', 'Humanitarian Modelling Dialogue (HUMOD)', 'Two-day workshop with LSHTM at the WHO Hub in Berlin', 'https://globalhealth.charite.de/en/metas/news/artikel/detail/humanitarian_modelling_dialogue_workshop_bridging_modelling_humanitarian_action']
    ].map(([ym, title, text, url]) => ({ ym, title, text, url, meta: monthYear(ym) }));

    // B-IDDE meetings with a seminar only, before training sessions were added (newest first)
    const biddeSeminars = ['2025-09', '2025-07', '2025-06', '2025-04', '2025-02', '2024-12', '2024-11', '2024-10'];

    // PING online meetings since 2022 (newest first), from ping.ccgh-idd.de
    const ping = ['2026-11', '2026-09', '2026-06', '2026-03', '2026-01', '2025-11', '2025-09', '2025-07', '2025-04', '2025-01',
        '2024-11', '2024-09', '2024-06', '2024-04', '2024-02', '2023-12', '2023-09', '2023-07', '2023-05', '2023-03', '2023-01',
        '2022-11', '2022-09', '2022-06', '2022-03', '2022-01'];

    const repo = (name, text) => ({ title: name, text, url: 'https://github.com/ccgh-idd/' + name });
    const repos = {
        'Training material': [
            repo('Modelling_course', 'Short course on data analytics and modelling'),
            repo('Phylogenetics-Workshop', 'Entry-level introduction to phylogenetic methods'),
            repo('Docker-Workshop', 'Hands-on introduction to Docker'),
            repo('bayesintro', 'Bayesian inference with an SIR model'),
            repo('odin-monty-training', 'Deterministic and stochastic SIR models in odin'),
            repo('shiny-intro', 'Building R Shiny dashboards'),
            repo('ai-augmented-r-coding-workshop', 'Using GitHub Copilot with R'),
            repo('hitchhikers_guide_to_vibe_coding_in_idd', 'Copilot agents and reproducible research'),
            repo('gitresources', 'Resources for learning Git and GitHub')
        ],
        'Research code': [
            repo('cop-transvir-rsv', 'Mucosal IgA and protection from RSV infection'),
            repo('cop-transvir-sarscov2', 'SARS-CoV-2 antibody kinetics and correlates of protection'),
            repo('rsv-phylo-vac', 'RSV vaccination and viral evolution')
        ],
        'Websites': [
            repo('IDD', 'This website'),
            repo('BIDDE', 'Berlin Infectious Disease Dynamics Expertise network'),
            repo('PING', 'Pneumococci & Pneumonia Interest Group')
        ]
    };

    const repoColours = { 'Training material': 'accent', 'Research code': 'light', 'Websites': 'hollow' };

    // Citations received per year by team members' papers (OpenAlex); 2026 is to mid-December
    const citationsPerYear = [[2022, 964], [2023, 797], [2024, 798], [2025, 840], [2026, 850]];
    const topPapers = [
        ['217 citations · Lancet Global Health · 2020', 'Routine childhood immunisation during the COVID-19 pandemic in Africa: a benefit–risk analysis', '10.1016/S2214-109X(20)30308-9'],
        ['156 citations · Lancet Public Health · 2021', 'Quarantine and testing strategies in contact tracing for SARS-CoV-2', '10.1016/S2468-2667(20)30308-X'],
        ['135 citations · Science · 2021', 'The impact of population-wide rapid antigen testing on SARS-CoV-2 prevalence in Slovakia', '10.1126/science.abf9648'],
        ['128 citations · Eurosurveillance · 2020', 'Estimating the infection and case fatality ratio for COVID-19 using data from the Diamond Princess', '10.2807/1560-7917.ES.2020.25.12.2000256'],
        ['127 citations · Lancet · 2016', 'Public health impact and cost-effectiveness of the RTS,S/AS01 malaria vaccine', '10.1016/S0140-6736(15)00725-4']
    ].map(([meta, title, doi]) => ({ meta, title, url: 'https://doi.org/' + doi }));

    const allRepos = Object.values(repos).flat();

    const stats = [
        {
            id: 'policy', value: policy.length, label: 'Policy documents informed', since: 'WHO, STIKO and JCVI', viz: vizDocs,
            note: 'National and WHO vaccine policy documents since 2022 that cite our research or name a team member as a contributor.',
            body: () => list(policy)
        },
        {
            id: 'advisory', value: advisory.length, label: 'Expert advisory groups', since: 'national and WHO', viz: vizAdvisory,
            note: 'Current and past roles of team members in groups advising on vaccination and epidemic response.',
            body: () => list(advisory)
        },
        {
            id: 'partners', value: places.length, label: 'Partner countries & territories', since: 'through joint publications', viz: vizPlaces,
            note: 'Where our co-authors outside Germany are based, with the number of shared papers. Based on PubMed affiliations of 93 papers published since 2022.',
            body: () => `<ul class="impact-places">${places.map(([name, n]) =>
                `<li><span>${name}</span><i style="--w:${n / places[0][1]}"></i><b>${n}</b></li>`).join('')}</ul>`
        },
        {
            id: 'training', value: workshops.length + bidde.length + biddeSeminars.length + ping.length, label: 'Training, workshops & meetings', since: 'including B-IDDE and PING', viz: vizTimeline,
            note: 'Events we organised or co-organised, including training and seminars for the Berlin Infectious Disease Dynamics Expertise network (<a href="https://bidde.ccgh-idd.de" target="_blank" rel="noopener">B-IDDE</a>) and meetings of the Pneumococci & Pneumonia Interest Group (<a href="https://ping.ccgh-idd.de" target="_blank" rel="noopener">PING</a>). We host the secretariat of both.',
            body: () => group('Workshops and dialogues', workshops, 'light') + group('B-IDDE training sessions', bidde, 'accent')
                + `<h4><i class="impact-key accent"></i>B-IDDE seminar meetings</h4>
                <p class="impact-text">${biddeSeminars.length} further meetings between ${monthYear(biddeSeminars.at(-1))} and ${monthYear(biddeSeminars[0])}, before training sessions were added. <a href="https://bidde.ccgh-idd.de" target="_blank" rel="noopener">See all seminars</a></p>`
                + `<h4><i class="impact-key hollow"></i>PING meetings</h4>
                <p class="impact-text">${ping.length} online meetings since ${monthYear(ping.at(-1))}, where members from Europe, Africa and beyond present current research. <a href="https://ping.ccgh-idd.de" target="_blank" rel="noopener">See all talks</a></p>`
                + '<p class="impact-foot">Coming up: our new <a href="https://course.ccgh-idd.de/" target="_blank" rel="noopener">two-week short course</a> on data analytics and modelling runs for the first time on 19–30 April 2027.</p>'
        },
        {
            id: 'repos', value: allRepos.length, label: 'Open GitHub repositories', since: 'code and teaching material', viz: vizRepos,
            note: 'Public repositories in our <a href="https://github.com/ccgh-idd" target="_blank" rel="noopener">GitHub organisation</a>.',
            body: () => Object.entries(repos).map(([name, items]) => group(name, items, repoColours[name])).join('')
        },
        {
            id: 'citations', value: 4200, suffix: '+', label: 'Citations', since: 'of team members’ papers', viz: vizCitations,
            note: 'Citations received since January 2022 by 169 papers of current team members and guest researchers, including work from before they joined the group. The bars show citations per year. Source: OpenAlex, December 2026.',
            body: () => group('Most cited since 2022', topPapers)
        }
    ];

    // ---------- Evidence markup ----------
    function monthYear(ym) {
        const [y, m] = ym.split('-');
        return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    }

    function list(items) {
        return `<ul class="impact-list">${items.map(i => `<li>
            ${i.meta ? `<span class="impact-meta">${i.meta}</span>` : ''}
            ${i.url ? `<a href="${i.url}" target="_blank" rel="noopener">${i.title}</a>` : `<strong>${i.title}</strong>`}
            ${i.text ? `<p>${i.text}</p>` : ''}</li>`).join('')}</ul>`;
    }

    // key: the colour these items have in the tile's graphic
    function group(title, items, key) {
        return `<h4>${key ? `<i class="impact-key ${key}"></i>` : ''}${title}</h4>${list(items)}`;
    }

    // ---------- Graphics (240 × 90, every mark is one data point) ----------
    function svg(inner) {
        return `<svg class="impact-viz" viewBox="0 0 240 90" aria-hidden="true" focusable="false">${inner}</svg>`;
    }

    function vizDocs() {
        return svg(policy.map((_, i) => {
            const x = 2 + (i % 8) * 29.5;
            return `<g class="rise" style="--i:${i * 2}"><path class="line" d="M${x} 30h16l8 8v34h-24z"/><path class="line" d="M${x + 16} 30v8h8"/>
                <path class="accent-line" d="M${x + 5.5} 48h13M${x + 5.5} 55h13M${x + 5.5} 62h7"/></g>`;
        }).join(''));
    }

    function vizAdvisory() {
        return svg('<path class="line draw" pathLength="1" d="M22 34H218"/>' + advisory.map((a, i) => {
            const x = 22 + i * 196 / (advisory.length - 1);
            return `<g class="pop" style="--i:${3 + i * 3}"><circle class="node" cx="${x}" cy="34" r="13"/><circle class="accent" cx="${x}" cy="34" r="5"/>
                <text x="${x}" y="70">${a.short}</text></g>`;
        }).join(''));
    }

    // One ray per country or territory; longer = more shared papers
    function vizPlaces() {
        const max = Math.sqrt(places[0][1]);
        // longest ray in the middle, shorter ones alternating to either side
        const order = [];
        places.forEach((p, i) => (i % 2 ? order.push(p) : order.unshift(p)));
        return svg(order.map(([, n], i) => {
            const a = Math.PI * (0.03 + 0.94 * i / (places.length - 1));
            const r = 34 + 48 * Math.sqrt(n) / max;
            const x = 120 - Math.cos(a) * r * 1.9, y = 84 - Math.sin(a) * r;
            return `<path class="line draw" pathLength="1" style="--i:${i * 0.5}" d="M120 84L${x.toFixed(1)} ${y.toFixed(1)}"/>
                <circle class="accent pop" style="--i:${4 + i * 0.5}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/>`;
        }).join('') + '<circle class="light" cx="120" cy="84" r="5"/>');
    }

    // One dot per event, stacked by month
    function vizTimeline() {
        const month = ym => { const [y, m] = ym.split('-').map(Number); return y * 12 + m; };
        const first = month('2022-01'), last = month('2026-12'), stack = {};
        const x = m => 8 + (m - first) * 224 / (last - first);
        const dots = [...workshops.map(e => [e, 'light']), ...bidde.map(e => [e, 'accent']),
            ...biddeSeminars.map(ym => [{ ym }, 'accent']),
            ...ping.map(ym => [{ ym }, 'hollow'])]
            .sort((a, b) => month(a[0].ym) - month(b[0].ym))
            .map(([e, cls], i) => {
                const m = month(e.ym), level = stack[m] = (stack[m] || 0) + 1;
                return `<circle class="${cls} pop" style="--i:${i}" cx="${x(m).toFixed(1)}" cy="${67 - level * 9}" r="${cls === 'hollow' ? 2.4 : 3}"/>`;
            }).join('');
        return svg(`<path class="line draw" pathLength="1" d="M2 64H238"/>${dots}
            <text class="start" x="2" y="82">Jan 2022</text><text class="end" x="238" y="82">Dec 2026</text>`);
    }

    function vizRepos() {
        let i = 0;
        return svg(Object.entries(repos).map(([name, items]) => items.map(() => {
            const col = i % 8, row = Math.floor(i / 8);
            return `<rect class="${repoColours[name]} pop" style="--i:${i++}" x="${2 + col * 30}" y="${18 + row * 30}" width="22" height="22" rx="5"/>`;
        }).join('')).join(''));
    }

    function vizCitations() {
        const max = Math.max(...citationsPerYear.map(c => c[1]));
        const step = 236 / citationsPerYear.length;
        return svg(citationsPerYear.map(([year, n], i) => {
            const h = 62 * n / max;
            return `<rect class="accent grow" style="--i:${i}" x="${(2 + i * step).toFixed(1)}" y="${(66 - h).toFixed(1)}" width="${(step - 18).toFixed(1)}" height="${h.toFixed(1)}" rx="2"/>
                <text x="${(2 + i * step + (step - 18) / 2).toFixed(1)}" y="82">${year}</text>`;
        }).join(''));
    }

    // ---------- Tiles ----------
    const format = n => n.toLocaleString('en-GB');
    grid.innerHTML = stats.map(s => `
        <button type="button" class="impact-tile" id="impact-${s.id}" aria-expanded="false" aria-controls="impact-panel">
            ${s.viz()}
            <span class="impact-value" aria-hidden="true">${format(s.value)}${s.suffix || ''}</span>
            <span class="visually-hidden">${format(s.value)}${s.suffix || ''}</span>
            <span class="impact-label">${s.label}</span>
            <span class="impact-since">${s.since}</span>
            <span class="impact-cue">Evidence</span>
        </button>`).join('');
    const tiles = [...grid.querySelectorAll('.impact-tile')];

    const panel = document.createElement('div');
    panel.className = 'impact-panel';
    panel.id = 'impact-panel';
    panel.setAttribute('role', 'region');
    panel.hidden = true;
    grid.append(panel);

    // ---------- Scroll animation ----------
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function countUp(el, s) {
        const start = performance.now(), duration = 1400;
        const step = now => {
            const t = Math.min((now - start) / duration, 1);
            el.textContent = format(Math.round(s.value * (1 - Math.pow(1 - t, 3)))) + (s.suffix || '');
            if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    if (!still && 'IntersectionObserver' in window) {
        grid.classList.add('animate');
        const io = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, n) => {
            io.unobserve(e.target);
            setTimeout(() => {
                e.target.classList.add('in');
                countUp(e.target.querySelector('.impact-value'), stats[tiles.indexOf(e.target)]);
            }, n * 120);
        }), { threshold: 0.35 });
        tiles.forEach(t => {
            t.querySelector('.impact-value').textContent = '0';
            io.observe(t);
        });
    }

    // ---------- Evidence panel: opens under the row of the clicked tile ----------
    let open = null, hideTimer;

    function place(tile) {
        const row = tiles.filter(t => t.offsetTop === tile.offsetTop);
        row.at(-1).after(panel);
        panel.style.setProperty('--caret', `${tile.offsetLeft + tile.offsetWidth / 2}px`);
    }

    function close() {
        if (!open) return;
        open.setAttribute('aria-expanded', 'false');
        open = null;
        panel.classList.remove('open');
        hideTimer = setTimeout(() => { panel.hidden = true; }, still ? 0 : 400);
    }

    function show(tile) {
        const s = stats[tiles.indexOf(tile)];
        const top = tile.getBoundingClientRect().top;
        clearTimeout(hideTimer);
        if (open) open.setAttribute('aria-expanded', 'false');
        open = tile;
        tile.setAttribute('aria-expanded', 'true');

        panel.classList.remove('open');
        panel.hidden = true;
        place(tile);
        // keep the clicked tile where it was if a panel above it just closed
        window.scrollBy({ top: tile.getBoundingClientRect().top - top, behavior: 'instant' });

        panel.setAttribute('aria-label', `Evidence: ${s.label}`);
        panel.innerHTML = `<div class="impact-clip"><div class="impact-evidence">
            <button type="button" class="impact-close" aria-label="Close evidence">&times;</button>
            <h3>${s.label}</h3><p class="impact-note">${s.note}</p>${s.body()}</div></div>`;
        panel.querySelector('.impact-close').addEventListener('click', () => { close(); tile.focus({ preventScroll: true }); });
        panel.hidden = false;
        panel.offsetHeight; // start the opening transition from the closed state
        panel.classList.add('open');
    }

    tiles.forEach(t => t.addEventListener('click', () => (open === t ? close() : show(t))));
    grid.addEventListener('keydown', e => {
        if (e.key === 'Escape' && open) { const t = open; close(); t.focus({ preventScroll: true }); }
    });
    window.addEventListener('resize', () => { if (open) place(open); });
})();

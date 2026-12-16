// Impact section: six headline numbers, each with a small data graphic and the evidence behind it.
// Kept up to date automatically (impact-data.js, every three months): partner countries, citations,
// repositories, B-IDDE and PING meetings. See scripts/update_impact.py.
// Edited by hand, below: policy documents, advisory groups and workshops. Entries older than the
// five-year window drop out on their own.
(function () {
    const grid = document.getElementById('impact-grid');
    const data = window.impactData;
    if (!grid || !data) return;
    const { since } = data;

    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    // ---------- Evidence ----------
    const BULLETIN = 'https://www.rki.de/DE/Aktuelles/Publikationen/Epidemiologisches-Bulletin/';

    const policy = [
        { meta: 'WHO · 2026', title: 'Guidance for using modelling for immunization decision-making', url: 'https://iris.who.int/items/42a73034-7e6e-4363-af5e-8ede95675828', text: 'Cites the guidelines for multi-model comparisons we co-authored. Stefan Flasche was part of the subgroup that oversaw the guidance.' },
        { meta: 'WHO · 2025', title: 'Position paper on protecting infants against RSV', url: 'https://www.who.int/publications/i/item/WER10022', text: 'Cites our cost-effectiveness analysis of maternal vaccination and monoclonal antibodies.' },
        { meta: 'WHO · 2025', title: 'Position paper on pneumococcal conjugate vaccines in children under 5', url: 'https://www.who.int/publications/i/item/who-wer10039-411-437', text: 'Cites our trial of reduced-dose PCV10 schedules in Viet Nam.' },
        { meta: 'STIKO · 2024', title: 'RSV vaccination for adults aged 75 and over, and for those aged 60 to 74 at higher risk', url: BULLETIN + '2024/32_24.pdf', text: 'Cites our RSV transmission modelling for Germany.' },
        { meta: 'STIKO · 2024', title: 'Nirsevimab to protect newborns and infants against RSV', url: BULLETIN + '2024/26_24.pdf', text: 'Cites our RSV transmission modelling for Germany.' },
        { meta: 'JCVI · 2023', title: 'RSV immunisation programme for infants and older adults in the UK', url: 'https://www.gov.uk/government/publications/rsv-immunisation-programme-jcvi-advice-7-june-2023/respiratory-syncytial-virus-rsv-immunisation-programme-for-infants-and-older-adults-jcvi-full-statement-11-september-2023', text: 'Cites three RSV modelling studies co-authored by David Hodgson.' },
        { meta: 'ECDC · 2022', title: 'Guidance on ending the isolation period for people with COVID-19, third update', url: 'https://www.ecdc.europa.eu/en/publications-data/guidance-discharge-and-ending-isolation-people-covid-19', text: 'Cites our modelling of test-to-release from isolation, led by Billy Quilty.' },
        { meta: 'Welsh Government advisory group · 2022', title: 'Reduction in isolation period supported by lateral flow testing for cases of COVID-19', url: 'https://www.gov.wales/sites/default/files/publications/2022-02/technical-advisory-group-reduction-in-isolation-period-supported-by-LFT-for-cases-of-COVID-19.pdf', text: 'Cites our modelling of quarantine and testing of contacts, led by Billy Quilty.' }
    ].filter(d => Number(d.meta.slice(-4)) >= since);

    // until: last year of a role that has ended
    const advisory = [
        { short: 'STIKO', meta: 'Germany', title: 'Standing Committee on Vaccination (STIKO)', url: 'https://www.rki.de/EN/Topics/Infectious-diseases/Immunisation/STIKO/Members/members-node.html', text: 'Stefan Flasche, member' },
        { short: 'IVIR-AC', meta: 'WHO', title: 'Immunization and Vaccines-related Implementation Research Advisory Committee (IVIR-AC)', url: 'https://www.who.int/groups/immunization-and-vaccines-related-implementation-research-advisory-committee', text: 'Stefan Flasche, member' },
        { short: 'SAGE', meta: 'WHO', title: 'SAGE Working Group on Pneumococcal Vaccines', url: 'https://www.who.int/groups/strategic-advisory-group-of-experts-on-immunization/working-groups/pneumococcal-vaccines', text: 'Stefan Flasche, member' },
        { short: 'JCVI', meta: 'United Kingdom', title: 'Joint Committee on Vaccination and Immunisation (JCVI), pneumococcal sub-committee', url: 'https://www.gov.uk/government/policy-advisory-groups/joint-committee-on-vaccination-and-immunisation', text: 'Stefan Flasche, member' },
        { short: 'SPI-M-O', meta: 'United Kingdom', title: 'Scientific Pandemic Influenza Group on Modelling, Operational sub-group (SPI-M-O)', url: 'https://www.gov.uk/government/publications/scientific-advisory-group-for-emergencies-sage-coronavirus-covid-19-response-membership/list-of-participants-of-sage-and-related-sub-groups#scientific-pandemic-influenza-group-on-modelling-spi-m-o', text: 'Billy Quilty, member during the COVID-19 pandemic', until: 2022 }
    ].filter(a => !a.until || a.until >= since);

    // Shown with the advisory groups but not counted as one
    const fellowship = [
        { meta: 'WHO Hub for Pandemic and Epidemic Intelligence and Charité', title: 'Research Fellowship in Public Health Intelligence', url: 'https://globalhealth.charite.de/en/teaching_and_capacity_building_3/research_fellowship_in_public_health_intelligence/the_research_fellows', text: 'David Hodgson, Matej Kriznar and Billy Quilty, focal points for the joint fellows' }
    ];

    // [place, papers in the period with a co-author based there], from PubMed affiliations
    const places = data.places;

    // ym = year-month, used by the timeline graphic
    const bidde = data.biddeTrainings.map(t => ({ ...t, meta: monthYear(t.ym) }));
    const { biddeSeminars, ping } = data;

    const workshops = [
        ['2026-11', 'The future of vaccines: CCGH Industry Dialogue', 'Academic researchers, global health specialists and vaccine manufacturers in Berlin', 'https://vaccevent.ccgh-idd.de/'],
        ['2026-05', 'Joint scientific networking event with HZI Braunschweig', 'With the Helmholtz Centre for Infection Research'],
        ['2025-06', 'Humanitarian Modelling Dialogue (HUMOD)', 'Two-day workshop with LSHTM at the WHO Hub in Berlin', 'https://globalhealth.charite.de/en/metas/news/artikel/detail/humanitarian_modelling_dialogue_workshop_bridging_modelling_humanitarian_action']
    ].filter(([ym]) => parseInt(ym) >= since).map(([ym, title, text, url]) => ({ ym, title, text, url, meta: monthYear(ym) }));

    // Short descriptions; repositories not listed here show their GitHub description
    const repoText = {
        'Modelling_course': 'Short course on data analytics and modelling',
        'Phylogenetics-Workshop': 'Entry-level introduction to phylogenetic methods',
        'Docker-Workshop': 'Hands-on introduction to Docker',
        'bayesintro': 'Bayesian inference with an SIR model',
        'odin-monty-training': 'Deterministic and stochastic SIR models in odin',
        'shiny-intro': 'Building R Shiny dashboards',
        'ai-augmented-r-coding-workshop': 'Using GitHub Copilot with R',
        'hitchhikers_guide_to_vibe_coding_in_idd': 'Copilot agents and reproducible research',
        'gitresources': 'Resources for learning Git and GitHub',
        'cop-transvir-rsv': 'Mucosal IgA and protection from RSV infection',
        'cop-transvir-sarscov2': 'SARS-CoV-2 antibody kinetics and correlates of protection',
        'rsv-phylo-vac': 'RSV vaccination and viral evolution',
        'IDD': 'This website',
        'BIDDE': 'Berlin Infectious Disease Dynamics Expertise network',
        'PING': 'Pneumococci & Pneumonia Interest Group'
    };
    const repoType = ({ name, description }) =>
        /website/i.test(description) || name === 'PING' ? 'Websites'
            : /course|workshop|training|intro|guide|resources/i.test(name) ? 'Training material' : 'Research code';
    const repos = { 'Training material': [], 'Research code': [], 'Websites': [] };
    data.repos.forEach(r => repos[repoType(r)].push({
        title: r.name, text: repoText[r.name] || r.description, url: 'https://github.com/ccgh-idd/' + r.name
    }));

    const repoColours = { 'Training material': 'accent', 'Research code': 'light', 'Websites': 'hollow' };

    // Citations received per year by team members' papers (OpenAlex)
    const citationsPerYear = data.citations.perYear;
    const citationCount = citationsPerYear.reduce((sum, [, n]) => sum + n, 0);
    const topPapers = data.citations.top.map(p => ({
        meta: [`${p.citations} citations`, p.journal, p.year].filter(Boolean).join(' · '), title: p.title, url: p.url
    }));

    const allRepos = Object.values(repos).flat();

    const stats = [
        {
            id: 'policy', value: policy.length, label: 'Policy documents informed', since: 'including WHO, STIKO and JCVI', viz: vizDocs,
            note: `National and international policy and advisory documents since ${since} that cite our research.`,
            body: () => list(policy)
        },
        {
            id: 'advisory', value: advisory.length, label: 'Expert advisory groups', since: 'national and WHO', viz: vizAdvisory,
            note: 'Current and past roles of team members in groups advising on vaccination and epidemic response.',
            body: () => list(advisory) + group('Joint WHO–Charité fellowships', fellowship)
        },
        {
            id: 'partners', value: places.length, label: 'Partner countries & territories', since: 'through joint publications', viz: vizPlaces,
            note: `Where our co-authors outside Germany are based, with the number of shared papers. Based on PubMed affiliations of ${data.papers} papers published since ${since}.`,
            body: () => `<ul class="impact-places">${places.map(([name, n]) =>
                `<li><span>${esc(name)}</span><i style="--w:${n / places[0][1]}"></i><b>${n}</b></li>`).join('')}</ul>`
        },
        {
            id: 'training', value: workshops.length + bidde.length + biddeSeminars.length + ping.length, label: 'Training, workshops & meetings', since: 'including B-IDDE and PING', viz: vizTimeline,
            note: 'Events we organised or co-organised, including training and seminars for the Berlin Infectious Disease Dynamics Expertise network (<a href="https://bidde.ccgh-idd.de" target="_blank" rel="noopener">B-IDDE</a>) and meetings of the Pneumococci & Pneumonia Interest Group (<a href="https://ping.ccgh-idd.de" target="_blank" rel="noopener">PING</a>). We host the secretariat of both.',
            body: () => group('Workshops and dialogues', workshops, 'light') + group('B-IDDE training sessions', bidde, 'accent')
                + `<h4><i class="impact-key accent"></i>B-IDDE seminar meetings</h4>
                <p class="impact-text">${biddeSeminars.length} further meetings between ${monthYear(biddeSeminars.at(-1))} and ${monthYear(biddeSeminars[0])}, before training sessions were added. <a href="https://bidde.ccgh-idd.de" target="_blank" rel="noopener">See all seminars</a></p>`
                + `<h4><i class="impact-key hollow"></i>PING meetings</h4>
                <p class="impact-text">${ping.length} online meetings since ${monthYear(ping.at(-1))}, where members from Europe, Africa and beyond present current research. <a href="https://ping.ccgh-idd.de" target="_blank" rel="noopener">See all talks</a></p>`
                + (new Date() > new Date(2027, 3, 30) ? '' : '<p class="impact-foot">Coming up: our new <a href="https://course.ccgh-idd.de/" target="_blank" rel="noopener">two-week short course</a> on data analytics and modelling runs for the first time on 19–30 April 2027.</p>')
        },
        {
            id: 'repos', value: allRepos.length, label: 'Open GitHub repositories', since: 'code and teaching material', viz: vizRepos,
            note: 'Public repositories in our <a href="https://github.com/ccgh-idd" target="_blank" rel="noopener">GitHub organisation</a>.',
            body: () => Object.entries(repos).map(([name, items]) => group(name, items, repoColours[name])).join('')
        },
        {
            id: 'citations', value: Math.floor(citationCount / 100) * 100, suffix: '+', label: 'Citations', since: 'of team members’ papers', viz: vizCitations,
            note: `Citations received since January ${since} by ${data.citations.papers} papers of current team members and guest researchers, including work from before they joined the group. The bars show citations per year. Source: OpenAlex, ${monthYear(data.updated)}.`,
            body: () => group(`Most cited since ${since}`, topPapers)
        }
    ];

    // ---------- Evidence markup ----------
    function monthYear(ym) {
        const [y, m] = ym.split('-');
        return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    }

    function shortMonth(ym) {
        return monthYear(ym).replace(/^(\w{3})\w*/, '$1');
    }

    function list(items) {
        return `<ul class="impact-list">${items.map(i => `<li>
            ${i.meta ? `<span class="impact-meta">${esc(i.meta)}</span>` : ''}
            ${i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.title)}</a>` : `<strong>${esc(i.title)}</strong>`}
            ${i.text ? `<p>${esc(i.text)}</p>` : ''}</li>`).join('')}</ul>`;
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
        const step = Math.min(34, 211 / Math.max(policy.length - 1, 1));
        return svg(policy.map((_, i) => {
            const x = 2 + i * step;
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
        const first = month(`${since}-01`), last = month(data.updated), stack = {};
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
            <text class="start" x="2" y="82">Jan ${since}</text><text class="end" x="238" y="82">${shortMonth(data.updated)}</text>`);
    }

    function vizRepos() {
        const cols = Math.max(8, Math.ceil(data.repos.length / 2)), step = 240 / cols, size = step * 0.73;
        let i = 0;
        return svg(Object.entries(repos).map(([name, items]) => items.map(() => {
            const col = i % cols, row = Math.floor(i / cols);
            return `<rect class="${repoColours[name]} pop" style="--i:${i++}" x="${2 + col * step}" y="${18 + row * step}" width="${size}" height="${size}" rx="${size * 0.23}"/>`;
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

'use strict';
const MARKET_IMAGE = 'assets/spain_food_poster.jpg';
const SPAIN_PROMO_VIDEO = 'assets/spain_food_promo.mp4';
const STORE_KEY = 'sensory-court-v5-local';
const STAGES = [
    ['opening', 'OPENING', 'Opening statements'],
    ['review', 'RECESS', 'Private case review'],
    ['questions', 'EXAMINATION', 'Cross-examination'],
    ['concluded', 'CLOSED', 'Parties excused'],
    ['evidence', 'EVIDENCE', 'Evidence deliberation'],
    ['ruling', 'RULING', 'Judicial ruling'],
    ['done', 'FILED', 'Case archived']
];
const VERDICTS = [
    {
        id: 'artistic',
        name: 'Aesthetic framing — not established as misleading',
        desc: 'The framing may shape impressions, but the available evidence does not establish a misleading sensory claim.'
    },
    {
        id: 'potential',
        name: 'Potentially misleading sensory expectation',
        desc: 'Identify which sensory expectation, framing choice and evidence make this a defensible concern.'
    },
    {
        id: 'uncertain',
        name: 'Insufficient evidence for a firm judgement',
        desc: 'Explain what additional sensory evidence could reasonably strengthen this assessment.'
    }
];
const LANES = [
    ['visual', 'VISIBLE / FRAMING', 'What the photograph visibly shows'],
    ['inference', 'SENSORY INFERENCE', 'What a viewer imagines'],
    ['testimony', 'REPORTED EXPERIENCE', 'A situated account of sensing'],
    ['unknown', 'NOT ESTABLISHED', 'What remains uncertain']
];
const CASES = [
    {
        id: 0,
        code: '001',
        sense: 'HEARING',
        theme: 'hearing',
        title: 'The Silence Dispute',
        place: 'Santorini · Greece',
        icon: '◖',
        question: 'Can the framing of a scenic photograph reasonably lead viewers to expect a quiet soundscape?',
        issue: 'Whether a curated travel image encouraged an auditory expectation of quiet that the photograph itself could \
not establish.',
        plaintiff: 'A traveller who visited Santorini',
        defendant: 'A destination promotion agency',
        promo: 'assets/greece_promo.jpg',
        context: 'assets/greece_visitor.jpg',
        crop: 'assets/greece_visitor.jpg',
        promoCaption: 'The photograph before the court. Examine its visible details and possible auditory cues.',
        contextCaption: 'An alternative visitor viewpoint, taken separately. This is not the uncropped original of Exhibit A.\
',
        imageAlt: 'Santorini coastal architecture and sea at sunset',
        cropAlt: 'Santorini sunset, rooftops and visible visitors in a separate visitor photograph',
        allegation: 'A traveller alleges that the photograph encouraged an expectation of peace and quiet that differed from \
the sounds reported during the visit.',
        statementP: `Your Honour, I chose to visit because of that photograph! Look at the peaceful sea and beautiful view. \
I imagined a quiet escape, not conversations and footsteps around me.\n\nWhen I arrived, I heard people talking and tourist \
activity. That was nothing like the soundscape I had expected. How can they use an image like this to sell an escape, then say \
my hearing has nothing to do with it?`,
        statementD: `Your Honour, we strongly reject the accusation! We displayed a scenic view. We never promised a silent \
soundscape.\n\nPhotography is about selecting a frame. Are we now expected to photograph every person who could arrive, or somehow \
make a still image reproduce every conversation a visitor might hear? A beautiful frame is not a decibel reading!`,
        initial: [
            'The traveller’s auditory complaint seems persuasive.',
            'The agency’s defence about framing seems persuasive.',
            'I need to examine the sound-related evidence first.'
        ],
        inquiry: 'Which possible sound-related claim should the court investigate?',
        focuses: [
            'Whether the photograph suggests silence',
            'Whether visible people establish actual noise',
            'Whether the traveller’s account establishes a broader soundscape'
        ],
        senses: ['Sea / waves', 'Voices / conversations', 'Wind', 'Footsteps', 'Silence', 'Unknown'],
        photoChallenge: 'You can see more of the scene in the visitor photograph. But can a still image establish the actual \
sounds or their volume?',
        verdictPrompt: 'What can the court establish about the alleged auditory promise of quiet?',
        questionsP: [
            {
                q: 'Did the advertisement explicitly promise silence, or did the framing lead you to imagine it?',
                a: 'It did not literally say every sound would disappear. But the presentation strongly suggested peaceful quiet \
to me, and that auditory expectation influenced my choice.'
            },
            {
                q: 'Which sounds did you personally report hearing, and at what moment?',
                a: 'During my visit I heard conversation and people moving nearby. That is my own account of that moment, not \
a measurement of the whole destination at every time.'
            }
        ],
        questionsD: [
            {
                q: 'Could selecting a quiet-looking composition influence what viewers expect to hear?',
                a: 'It may influence what some viewers imagine. But that does not mean we intentionally guaranteed an auditory \
condition. An attractive view is not a recording.'
            },
            {
                q: 'Why was this particular scenery emphasised instead of visitor activity?',
                a: 'The composition was selected to emphasise the coast and buildings. We dispute that every unshown person \
amounts to concealed evidence of noise.'
            }
        ],
        exhibits: [
            [
                'Exhibit A · Scenic promotional image',
                'A selected visual representation of Santorini. It depicts the scenery, not the actual sound level.'
            ],
            [
                'Exhibit B · Alternative visitor viewpoint',
                'Another photograph contains visible visitors. It is not the original uncropped photograph and cannot by itself \
establish volume.'
            ],
            [
                'Exhibit C · Traveller’s account',
                'The traveller reports hearing conversations and footsteps during the visit. A personal account is not a universal \
measurement.'
            ],
            [
                'Exhibit D · Agency response',
                'The promoter says the photograph emphasised scenery and denies guaranteeing a quiet auditory environment.'
            ]
        ],
        clerkRecess: 'Your Honour, both parties describe sound using visual evidence. Which parts of their auditory claims can \
this court actually support?',
        clerkEnd: 'The hearing has ended. Separate what the photograph shows, what it might lead us to hear in our imagination,\
 and what was actually reported.'
    },
    {
        id: 1,
        code: '002',
        sense: 'TOUCH',
        theme: 'touch',
        title: 'The Comfort Dispute',
        place: 'Iceland · Blue Lagoon',
        icon: '◯',
        question: 'Can a visually inviting lagoon photograph support a promise about what a visitor’s skin and body will feel?',
        issue: 'Whether the lagoon’s photographic framing and hypothetical promotional language encouraged overly certain expectations \
of physical warmth and comfort.',
        plaintiff: 'A visitor to a geothermal lagoon',
        defendant: 'A geothermal tourism advertiser',
        promo: 'assets/iceland_promo_aurora.jpg',
        context: 'assets/iceland_visitor_cloudy.jpg',
        crop: 'assets/iceland_promo_aurora.jpg',
        defendantSupplement: 'assets/iceland_defendant_snow.jpg',
        plaintiffSupplement: 'assets/iceland_plaintiff_sunset.jpg',
        promoCaption: 'EXHIBIT A · Defendant promotional photograph. An aurora and vivid blue lagoon are visible. What bodily \
warmth or comfort might viewers infer?',
        contextCaption: 'EXHIBIT B · Plaintiff visitor photograph. People, handrails and a clouded sky are visible. It is a \
separate photograph, not the uncropped original of Exhibit A.',
        imageAlt: 'Defendant promotional photograph: one person standing near a blue lagoon beneath an aurora',
        contextAlt: 'Plaintiff visitor photograph: visitors in a lagoon under cloudy sky with entry handrails',
        cropAlt: 'Defendant promotional aurora photograph used for a simulated crop study',
        allegation: 'A visitor reports that imagined warmth and skin comfort did not match a physically uncomfortable visit.\
',
        statementP: `Your Honour, look at this lagoon! The water, the mist, the whole picture made me imagine warmth and physical \
comfort. I expected the experience to feel relaxing on my skin.\n\nInstead, I felt cold air and uncomfortable changes when moving \
between water and surroundings. You cannot build an advertisement around the appearance of comfort and then act surprised when \
visitors expect to feel it!`,
        statementD: `Your Honour, we will not accept responsibility for every individual reaction to temperature! We showed \
a lagoon. We did not guarantee what every person's skin would feel.\n\nConditions change and bodies differ. A photograph can \
provide visual clues about water and weather, but it cannot promise identical physical comfort to all visitors.`,
        initial: [
            'The reported physical discomfort makes the complaint persuasive.',
            'A photograph cannot guarantee bodily comfort for everyone.',
            'I need more tactile and environmental evidence.'
        ],
        inquiry: 'Which touch-related issue needs closer examination?',
        focuses: [
            'How the framing suggests warmth',
            'Whether temperature facts prove comfort',
            'Why bodies can experience the same conditions differently'
        ],
        senses: ['Warm water', 'Cool air', 'Wet skin', 'Pressure / texture', 'Relaxation', 'Unknown'],
        photoChallenge: 'Does the photographic emphasis on water allow the court to infer how warm or physically comfortable \
every visitor will feel?',
        verdictPrompt: 'What can the court establish about the alleged tactile promise of comfort?',
        questionsP: [
            {
                q: 'Which bodily sensations actually differed from those you imagined?',
                a: 'I report feeling cold air against my face and changes in warmth as I moved. That was different from the \
consistently soothing sensation I imagined from the image.'
            },
            {
                q: 'Did you expect comfort because of the image alone, or because of memories and descriptions?',
                a: 'The image strongly influenced me, but I accept that my past memories of warm baths and the promotional wording \
may also have shaped the expectation.'
            }
        ],
        questionsD: [
            {
                q: 'Was the photograph framed to emphasise warmth or the feeling of comfort?',
                a: 'The framing showcased the water and mist. It may evoke warmth, but an evocative composition does not establish \
how every body will feel.'
            },
            {
                q: 'What could the agency reasonably support about physical temperature versus comfort?',
                a: 'A documented water-temperature reading could support a condition at a certain time. But comfort depends \
on a visitor’s body, duration, wind and other conditions.'
            }
        ],
        exhibits: [
            [
                'Exhibit A · Defendant: aurora promotional image',
                'The defendant’s aurora photograph visually emphasises the striking lagoon atmosphere; it cannot directly verify \
skin temperature or bodily comfort.'
            ],
            [
                'Exhibit B · Plaintiff: cloudy visitor photograph',
                'The plaintiff’s first visitor image shows people, steps and a cloudy sky. A separate viewpoint is not an uncropped \
promotional image and cannot measure touch.'
            ],
            [
                'Exhibit C · Defendant: snowy-lagoon supplementary image',
                'Presented during cross-examination. The defendant points to visible snow and exposed surroundings as context;\
 the photograph does not measure air temperature.'
            ],
            [
                'Exhibit D · Plaintiff: sunset-lagoon supplementary image',
                'Presented in reply during cross-examination. The plaintiff shows visitors and water under different light, \
without claiming that pixels convey bodily sensation.'
            ],
            [
                'Exhibit E · Plaintiff: tactile experience testimony',
                'The traveller describes feeling cold air and changing warmth during a particular visit. This personal report \
is not a universal temperature measurement.'
            ],
            [
                'Exhibit F · Defendant: response on physical comfort',
                'The promoter disputes a universal comfort guarantee. A photographic scene cannot establish how every visitor’s \
body will feel.'
            ]
        ],
        clerkRecess: 'Your Honour, seeing mist and water is not the same as feeling them on your skin. Which claims are observation,\
 and which are tactile expectation?',
        clerkEnd: 'The dispute is about bodily sensation. Do not treat a visual impression or a hypothetical temperature reading \
as proof of everyone’s comfort.'
    },
    {
        id: 2,
        code: '003',
        sense: 'SMELL & TASTE',
        theme: 'flavour',
        title: 'The Flavour Dispute',
        place: 'Spain · Food Tourism',
        icon: '✳',
        question: 'Can carefully framed food imagery suggest aromas or flavours that a viewer has not smelled or tasted?',
        issue: 'Whether close-up market photography created unsupported expectations of aroma and flavour, and how much belongs \
to the viewer’s imagination.',
        plaintiff: 'A visitor to a food market',
        defendant: 'A culinary tourism campaign',
        promo: MARKET_IMAGE,
        context: 'assets/spain_visitor_dessert.jpg',
        crop: MARKET_IMAGE,
        plaintiffSupplement: 'assets/spain_visitor_seafood.jpg',
        promoCaption: 'A still image from the promotional food footage, offered for close examination of visual framing and \
imagined flavours.',
        contextCaption: 'Plaintiff Exhibit B · A visitor photograph of a plated dessert. Its appearance may evoke flavour and \
aroma expectations but cannot transmit them.',
        imageAlt: 'Promotional Spanish food still',
        contextAlt: 'Plaintiff visitor photograph of a Spanish flan dessert',
        cropAlt: 'Promotional food video still used for a same-image framing study',
        allegation: 'A visitor alleges that visually appealing food publicity, including a promotional image and video, encouraged \
aromas and flavours that differed from their later sensory experience.',
        statementP: `Your Honour, those beautiful food images and that promotional video persuaded me to go! Every close-up \
made the food look irresistible. I imagined wonderful aromas and rich tastes.\n\nBut the smells and the food I tasted were not \
what I expected. They used the appearance of food to sell an experience. How can they now pretend my senses had nothing to do \
with their photographs?`,
        statementD: `Your Honour, this accusation goes too far! We presented the food visually, including a short video. Neither \
a photograph nor moving images can transmit or guarantee a single flavour or aroma.\n\nPeople bring their own memories and preferences \
to an image. Must every photographer be liable for each taste a viewer imagines? A close-up is a composition, not a recipe for \
the visitor’s tongue!`,
        initial: [
            'The food image seems to have encouraged unsupported sensory expectations.',
            'The viewer’s own taste and smell memories may be decisive.',
            'I need more evidence about the image and sensory claims.'
        ],
        inquiry: 'Which smell- or taste-related question needs closer investigation?',
        focuses: [
            'Whether appearance suggests particular flavours',
            'Whether memories shape imagined aromas',
            'How a cropped food image differs from a sensory promise'
        ],
        senses: ['Sweet aroma', 'Fresh produce smell', 'Spice aroma', 'Sweet taste', 'Sour taste', 'Rich / savoury taste', 'Unknown'],
        photoChallenge: 'A tight food crop can focus attention on colour and texture. Does that establish how the food actually \
smelled or tasted?',
        verdictPrompt: 'What can the court establish about the alleged promise of aroma and flavour?',
        questionsP: [
            {
                q: 'Did the photograph promise a specific flavour or remind you of food you knew?',
                a: 'The appearance reminded me of earlier food experiences, but I also think the close-up presentation encouraged \
me to expect intense aromas and flavour.'
            },
            {
                q: 'Which smells and tastes personally differed from your expectation?',
                a: 'I report that the aromas in the surrounding market and the flavours I tasted differed from my imagined experience.\
 That is my perspective, not a laboratory assessment.'
            },
            {
                q: 'Did watching the promotional video influence the aromas or flavours you imagined?',
                a: 'Yes. The close-ups and changing food shots made me anticipate rich tastes and enticing aromas, although \
I could not actually smell or taste anything through the screen.'
            }
        ],
        questionsD: [
            {
                q: 'Could selecting an attractive food close-up shape viewers’ smell and taste expectations?',
                a: 'It may evoke associations. We chose to show how the food appeared. Evoking an aroma is not the same as guaranteeing \
its precise smell or flavour.'
            },
            {
                q: 'Would it matter if the caption guaranteed an especially delicious taste?',
                a: 'An explicit taste claim should be examined differently from a photograph alone. The court should judge the \
actual words and what evidence supports them.'
            },
            {
                q: 'What sensory promise does your Spanish food video actually make?',
                a: 'The moving close-ups show food and use celebratory Spanish text. They invite interest in cuisine, but they \
do not contain a verifiable measurement or guarantee of taste or aroma.'
            }
        ],
        exhibits: [
            [
                'Exhibit A · Selected promotional food still',
                'A selected frame from the promotional footage. Colour and texture may evoke aroma or flavour associations but \
cannot verify them.'
            ],
            [
                'Exhibit B · Plaintiff: dessert visitor photograph',
                'The plaintiff submits a dessert photograph. Its appearance alone cannot confirm sweetness, aroma or how the \
dish tasted.'
            ],
            [
                'Exhibit C · Visitor’s sensory testimony',
                'The visitor reports a mismatch between expected and experienced tastes and smells. The account is personal.\
'
            ],
            [
                'Exhibit D · Judge-created advertisement',
                'The judge’s own selected frame and caption show how visual choices might suggest sensory experiences. The creation \
is an experiment, not a real campaign.'
            ],
            [
                'Exhibit E · Defendant’s promotional food video',
                'The promoter submits a short video of Spanish food close-ups, accompanied by Spanish text. Moving images can \
encourage taste and smell expectations without transmitting either sensation.'
            ],
            [
                'Exhibit F · Plaintiff: seafood visitor photograph',
                'The plaintiff submits an additional photograph of a seafood dish during cross-examination. Its visible ingredients \
do not establish actual aroma or taste.'
            ]
        ],
        clerkRecess: 'Your Honour, does watching appealing food move across a screen tell your tongue what it will taste like? \
Examine both the footage and the photographic frame.',
        clerkEnd: 'The judge has also made framing choices. Assess the sensory effects of that creative act using the same standards \
applied to the parties.'
    }
];
const EXPANDED_QUESTIONS = [
    {
        P: [
            [
                'What exact moment during the visit made you believe the soundscape was different?',
                'The conversations and movement around the viewing point made me realise that the quiet I had imagined was not \
what I was hearing at that moment. I am describing my visit, not every hour of every day.'
            ],
            [
                'Did any written caption reinforce your expectation of quiet?',
                'The photograph was powerful on its own. If a caption used words like peaceful escape, that would have reinforced \
the idea. But I cannot claim it explicitly promised silence unless those words are in the evidence.'
            ],
            [
                'Could your desire for quiet have shaped your interpretation of the photograph?',
                'I wanted peace, of course! But that does not erase the role of a picture chosen to attract travellers. I accept \
that my own hopes were part of the expectation.'
            ]
        ],
        D: [
            [
                'Would you change the advertisement if you knew some viewers expected silence?',
                'We would consider clarifying any language that suggests guaranteed silence. But I will not accept that a scenic \
photograph is itself an acoustic warranty.'
            ],
            [
                'Do you have a recording proving how the location sounded when this image was taken?',
                'No such recording has been presented to this court. That is precisely why nobody should claim the image proves \
either silence or noise.'
            ],
            [
                'Can a photograph shape an expectation even without deliberately misleading anyone?',
                'Yes, an image can inspire imagination. The court must still ask whether a sensory promise was actually made \
and how the available evidence supports the claim.'
            ]
        ]
    },
    {
        P: [
            [
                'Was the discomfort caused by water, air, or the transition between them?',
                'For me, the sharp change between warm water and cooler air was the problem. That is how my skin felt; I cannot \
speak for every visitor.'
            ],
            [
                'Which visual detail most influenced your expectation of warmth?',
                'The steam rising above the water made me expect my whole body to feel comfortable. I now recognise that steam \
is a visible clue, not something my skin could feel through the screen.'
            ],
            [
                'Did you see a specific comfort guarantee before travelling?',
                'I remember the gentle, warm atmosphere suggested by the images, more than an explicit guarantee. My argument \
is about the bodily experience I was encouraged to imagine.'
            ]
        ],
        D: [
            [
                'Do you distinguish measured water temperature from subjective comfort?',
                'Absolutely. We can document a temperature at a particular moment; that cannot predict every visitor’s skin \
sensation, comfort, or response to cold air.'
            ],
            [
                'Could a close crop conceal visual clues about the surrounding weather?',
                'A tight crop may show less of the surroundings. That can affect viewers’ impressions, though the image alone \
still cannot establish what their bodies would feel.'
            ],
            [
                'Would you reconsider a caption claiming perfect physical relaxation?',
                'A universal guarantee of comfort is stronger than a picture of the lagoon. Such wording would need scrutiny \
and should not be confused with photographic scenery.'
            ]
        ]
    },
    {
        P: [
            [
                'Which flavours did the photograph cause you to expect?',
                'I imagined rich and fresh flavours from the close-up presentation. I had not tasted that particular food; those \
were expectations, not knowledge.'
            ],
            [
                'Did a previous meal influence your expected smell or taste?',
                'Yes, memories of other markets probably influenced me. But the promotional framing made those remembered flavours \
feel closely connected to this place.'
            ],
            [
                'Are you alleging that every dish tasted bad, or describing your own experience?',
                'I am describing my own disappointing tastes and the smells I encountered. I cannot establish how every visitor \
would experience every stall.'
            ]
        ],
        D: [
            [
                'Why was the food photographed so closely instead of showing the wider market?',
                'A close crop can help people see ingredients and presentation. We dispute that every missing market detail \
represents an intentional deception about taste or smell.'
            ],
            [
                'Could appearance invite an aroma without supplying olfactory evidence?',
                'Certainly. People associate visible ingredients with aromas. But those associations vary, and a photo does \
not transmit an actual smell.'
            ],
            [
                'Would you defend a caption that promised every visitor delicious flavours?',
                'A universal claim about taste would require a different kind of justification. We defend choosing the photographic \
frame, not every possible marketing claim anyone could attach to it.'
            ]
        ]
    }
];
CASES.forEach((item, index) => {
    ['P', 'D'].forEach(party => EXPANDED_QUESTIONS[index][party].forEach(([q, a]) => item['questions' + party].push({ q, a })));
});
function defaultCase() {
    return {
        customQuestions: [],
        reviewInterrupted: false,
        stage: 'intake',
        plaintiffDone: false,
        defendantDone: false,
        initial: '',
        focus: '',
        recessNotes: '',
        photoOpened: false,
        photoCompare: false,
        crop: { x: 13, y: 10, w: 75, h: 69 },
        marketImage: null,
        sensory: [],
        body: {},
        adCaption: '',
        selfChallenge: '',
        photoChallenge: '',
        questionsP: [],
        questionsD: [],
        evidence: {},
        support: [],
        verdict: '',
        rationale: '',
        rulingDone: false,
        supplementStep: 0,
        spainSupplement: false,
        activeWitness: '',
        activeResponse: '',
        activeQuestion: ''
    };
}
function makeDefault() {
    return {
        view: 'prologue',
        caseIndex: 0,
        cases: CASES.map(defaultCase),
        log: [],
        finalAnswer: '',
        finalReason: '',
        finalPrinciples: [],
        finalSaved: false
    };
}
function loadState() {
    try {
        const obj = JSON.parse(localStorage.getItem(STORE_KEY));
        if (!obj || !Array.isArray(obj.cases) || obj.cases.length !== 3)
            return makeDefault();
        const fresh = makeDefault();
        return {
            ...fresh,
            ...obj,
            cases: fresh.cases.map((x, i) => ({ ...x, ...obj.cases[i], crop: { ...x.crop, ...obj.cases[i].crop } })),
            log: Array.isArray(obj.log) ? obj.log.slice(-240) : []
        };
    }
    catch (e) {
        return makeDefault();
    }
}
let state = loadState();
let clerkBubbleTimer = null;
let activeDrawer = false;
const el = (id) => document.getElementById(id);
const esc = (v = '') => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;\
' }[c]));
const short = (s, n = 190) => String(s || '').length > n ? String(s).slice(0, n - 1) + '…' : String(s || '');
const save = () => {
    try {
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
    }
    catch (e) {
        console.warn('Local save unavailable', e);
    }
};
const current = () => state.cases[state.caseIndex];
const config = () => CASES[state.caseIndex];
const photoFor = (item, key) => item.id === 2 && current().marketImage && ['promo', 'crop'].includes(key) ? current().marketImage : item[key];
function spainVideoEvidence() {
    return `<section class="food-video-exhibit" aria-label="Defendant promotional video evidence"><div class="food-video-copy">\
<span class="label-caps label-dark">EXHIBIT E · DEFENDANT'S PROMOTIONAL FOOTAGE</span><h3>Spanish food, moving images, imagined \
flavour</h3><p>The promoter presents a short food video. Watch the close-ups and consider what they might suggest about aroma \
and taste—and what they cannot establish about either sensation.</p><p class="food-video-translation">The footage includes the \
Spanish words “Este es nuestro verdadero orgullo nacional” (“This is our true national pride”).</p></div><div class="food-video-frame">\
<video class="food-video-player" controls playsinline preload="metadata" poster="assets/spain_food_poster.jpg" aria-label="Promotional \
Spanish food video submitted by the defendant"><source src="${SPAIN_PROMO_VIDEO}" type="video/mp4">Your browser does not support \
embedded video.</video><span class="food-video-footnote">Promotional footage · Visual and audio context, not evidence of an \
actual smell or taste.</span></div></section>`;
}
const marketUpload = () => `<div class="sim-note"><strong>OPTIONAL LOCAL MARKET PHOTO</strong><br>You may provide your own photograph \
of a food market. It stays in this browser. <label class="field"><span>CHOOSE MARKET PHOTOGRAPH</span><input type="file" data-market="true" \
accept="image/jpeg,image/png,image/webp"></label></div>`;
const getStage = (c) => STAGES.findIndex(s => s[0] === c.stage);
function log(title, detail = '', caseId = null) {
    state.log.push({
        time: new Date().toLocaleString(),
        title,
        detail: short(detail, 750),
        caseId: caseId === null ? (state.view === 'case' ? state.caseIndex : null) : caseId
    });
    state.log = state.log.slice(-240);
    save();
    updateLogButton();
    if (activeDrawer)
        renderRecord();
}
function updateLogButton() {
    el('recordCount').textContent = state.log.length;
}
function clerk(msg, show = true) {
    el('clerkMessage').textContent = msg;
    if (show) {
        el('clerkBubble').hidden = false;
    }
    if (clerkBubbleTimer)
        clearTimeout(clerkBubbleTimer);
    clerkBubbleTimer = setTimeout(() => {
        el('clerkBubble').hidden = true;
    }, 15000);
}
function navigate(view, index) {
    state.view = view;
    if (typeof index === 'number')
        state.caseIndex = index;
    save();
    render();
    window.scrollTo(0, 0);
}
function setStage(stage) {
    const c = current();
    c.stage = stage;
    save();
    render();
    window.scrollTo(0, 0);
}
const GATED_ACTIONS = new Set(['start-review', 'start-questions', 'close-hearing', 'start-ruling', 'issue-ruling', 'save-final']);
const button = (text, act, more = '', classes = 'btn btn-dark') => {
    if (GATED_ACTIONS.has(act) && more.includes('disabled')) {
        return `<button type="button" class="${classes} gated-locked" data-action="${act}" title="Click to see what is still \
needed">${text}</button>`;
    }
    return `<button type="button" class="${classes}" data-action="${act}" ${more}>${text}</button>`;
};
function pic(src, alt, extra = '') {
    return `<img src="${esc(src)}" alt="${esc(alt)}" ${extra} loading="lazy" onerror="this.classList.add('image-failed')">`;
}
function render() {
    updateLogButton();
    let html = '';
    if (state.view === 'prologue')
        html = renderPrologue();
    else if (state.view === 'office')
        html = renderOffice();
    else if (state.view === 'case')
        html = renderCase();
    else if (state.view === 'final')
        html = renderFinal();
    else if (state.view === 'report')
        html = renderReport();
    el('view').innerHTML = html;
    el('homeBtn').title = 'Return to judge’s chambers';
    if (state.view === 'case' && current().stage === 'review')
        requestAnimationFrame(drawCrop);
}
function renderPrologue() {
    return `<section class="prologue antique-hero"><div class="prologue-copy"><span class="eyebrow">AN INTERACTIVE TRIAL OF \
INVISIBLE SENSATIONS</span><div class="gold-rule"></div><h1>Welcome,<br><span>Your Honour.</span></h1><p class="deck">Can the \
framing of promotional travel photographs create misleading expectations about what we will <em>hear, smell, taste and feel?</em>\
</p><p class="prologue-desc">Three travellers have brought disputes over unheard sounds, unfelt touch and untasted flavours.\
 The promoters deny making those sensory promises. You will hear both sides, examine what the photographs actually reveal, and \
reach your own judgement.</p><div class="button-set">${button(state.log.length ? 'CONTINUE TO CHAMBERS →' : 'ENTER THE COURT \
→', 'enter-office', '', 'btn btn-hero')}</div></div><div class="prologue-visual courtroom-hero"><div class="hero-building"><div \
class="hero-pediment">THE COURT OF SENSES</div><div class="hero-columns"><span></span><span></span><span></span><span></span>\
</div><div class="hero-steps"></div><div class="hero-seal">⚖<small>THE SENSORY COURT<br>HEAR THE UNHEARD</small></div></div>\
<div class="hero-case-paper"><span class="hero-case-eyebrow">DOCKET OF THE DAY</span><strong>What does a photograph make us \
believe we will sense?</strong><span>HEARING · TOUCH · SMELL · TASTE</span></div></div></section>`;
}
function statusText(c) {
    return c.rulingDone ? 'RULING ENTERED' : c.stage === 'intake' ? 'AWAITING HEARING' : 'IN PROGRESS · ' + c.stage.replace(/-/g, ' \
').toUpperCase();
}
function renderOffice() {
    const done = state.cases.filter(c => c.rulingDone).length;
    return `<section class="office office-antique"><div class="office-header"><span class="eyebrow">PRIVATE CHAMBERS · THE SENSORY \
COURT</span><h1>The docket is yours,<br><em>Your Honour.</em></h1><p class="office-head-sub">Three cases, four senses that a \
still photograph cannot directly convey. Hear the complaints, challenge the promoters, and examine the limits of photographic \
evidence.</p></div><div class="office-desk antique-desk"><div class="office-topline"><span>CASE FILES · SELECT A DOCKET</span>\
<span>${done} / 3 RULINGS ENTERED</span></div><div class="case-grid">${CASES.map((item, i) => {
        const c = state.cases[i];
        return `<button class="folder-card" type="button" data-action="open-case" data-index="${i}" aria-label="Open Case ${item.code},\
 ${item.sense}, ${item.title}"><span class="folder-number">${item.code}</span><span class="folder-sense">${item.sense}</span>\
<span class="folder-title">${esc(item.title)}</span><span class="folder-status">${statusText(c)} ↗</span></button>`;
    }).join('')}</div><div class="desk-bottom"><span class="desk-pen">The court hears what a photograph cannot.</span><span \
class="court-note">The clerk records each statement, question, exhibit and ruling. The court's judgements are yours to make.\
</span></div></div><div class="office-footer"><p>Three disputes. Four senses. One question: what can a photograph reasonably \
promise?</p>${done === 3 ? button('REVIEW FINAL JUDGEMENT →', 'go-final', '', 'btn btn-hero') : ''}</div></section>`;
}
function stageBar(c) {
    const pos = getStage(c);
    return `<div class="case-stage" aria-label="Court hearing progress"><div class="stage-list">${STAGES.map((s, i) => `<div \
class="stage-unit ${i === pos ? 'current' : ''} ${i < pos ? 'complete' : ''}" aria-current="${i === pos ? 'step' : 'false'}">\
<span>${String(i + 1).padStart(2, '0')}${i < pos ? ' ✓' : ''}</span><b>${s[1]}</b><span>${s[2]}</span></div>`).join('')}</div>\
</div>`;
}
function renderCase() {
    const item = config(), c = current();
    let body = '';
    switch (c.stage) {
        case 'intake':
            body = renderIntake(item, c);
            break;
        case 'opening':
            body = renderOpening(item, c);
            break;
        case 'review':
            body = renderReview(item, c);
            break;
        case 'questions':
            body = renderQuestions(item, c);
            break;
        case 'concluded':
            body = renderConcluded(item, c);
            break;
        case 'evidence':
            body = renderEvidence(item, c);
            break;
        case 'ruling':
            body = renderRuling(item, c);
            break;
        case 'done':
            body = renderDone(item, c);
            break;
        default: body = renderIntake(item, c);
    }
    return `<section class="case-shell"><div class="case-header"><div><span class="eyebrow">SENSORY COURT · DOCKET ${item.code}</span>\
<h1>${item.title}</h1><div class="case-subline">${item.place} · SENSE UNDER EXAMINATION: <strong>${item.sense}</strong></div>\
</div><div class="row"><span class="case-sense ${item.theme}">${item.icon} &nbsp; ${item.sense}</span>${button('← CHAMBERS', 'go-office', '', 'btn \
btn-outline btn-small')}</div></div>${c.stage === 'intake' ? '' : stageBar(c)}<div class="court-area"><article class="paper \
court-main court-paper">${body}</article><aside class="case-aside"><div class="aside-card"><span class="eyebrow">THE QUESTION \
BEFORE THE COURT</span><h3>${item.sense}</h3><p>${item.question}</p><div class="aside-clerk-line">${getAsideMessage(item, c)}</div>\
</div><div class="aside-card"><span class="eyebrow">CLERK'S DOCKET</span><div class="aside-status"><span>Opening statements</span>\
<strong>${c.plaintiffDone && c.defendantDone ? 'RECORDED' : 'PENDING'}</strong></div><div class="aside-status"><span>Private \
sensory review</span><strong>${['questions', 'concluded', 'evidence', 'ruling', 'done'].includes(c.stage) ? 'FILED' : '—'}</strong>\
</div><div class="aside-status"><span>Parties questioned</span><strong>${hasQuestion(c, 'P') && hasQuestion(c, 'D') ? 'RECORDED' : '—'}</strong>\
</div><div class="aside-status"><span>Judicial ruling</span><strong>${c.rulingDone ? 'SEALED' : 'PENDING'}</strong></div>${button('OPEN \
CLERK’S TRANSCRIPT', 'open-record', '', 'btn btn-outline btn-small')}</div></aside></div></section>`;
}
function getAsideMessage(item, c) {
    if (c.stage === 'intake')
        return 'First identify the sensory allegation. The case summary is not evidence that either party is correct.';
    if (c.stage === 'opening')
        return 'The clerk records the statements as disputed claims. Invite each party to speak.';
    if (c.stage === 'review')
        return item.clerkRecess;
    if (c.stage === 'questions')
        return 'Ask each party one substantive question. Their responses remain contestable evidence.';
    if (c.stage === 'concluded')
        return 'The hearing has ended, but the judicial ruling is still pending.';
    if (c.stage === 'evidence')
        return item.clerkEnd;
    if (c.stage === 'ruling')
        return 'A strong ruling identifies its sensory claim, evidence, limits and reasoning.';
    return 'Your judgement is preserved in the official record.';
}
function courtPerson(role, label, size = 'regular') {
    return `<div class="court-person ${role} ${size}" role="img" aria-label="Illustrated ${esc(label)}"><div class="person-hair">\
</div><div class="person-face"><i class="eye left"></i><i class="eye right"></i><i class="nose"></i><i class="mouth"></i></div>\
<div class="person-neck"></div><div class="person-jacket"><i class="lapel left"></i><i class="lapel right"></i><i class="shirt">\
</i></div></div>`;
}
function characterSpeech(role, txt) {
    return `<div class="actor-speech ${role}">${txt.split(/\n\n+/).map((part, i) => `<p class="speech-line" style="--delay:${i * .25}s">\
${esc(part)}</p>`).join('')}</div>`;
}
function courtroomScene(item, c, examination = false) {
    const bubble = (party) => c.activeWitness === party && c.activeResponse ? `<div class="actor-speech ${party === 'P' ? 'p' : 'd'} \
examination-bubble"><span class="speech-heading">${party === 'P' ? 'PLAINTIFF' : 'DEFENDANT'} · RESPONSE</span><p class="speech-line" \
style="opacity:1;animation:none">“${esc(c.activeResponse)}”</p></div>` : `<div class="speech-waiting">${examination ? 'Awaiting \
judicial questions' : 'Awaiting testimony'}</div>`;
    return `<div class="theatre-court ${examination ? 'examination-court' : ''}" id="liveCourtroom"><div class="theatre-wall">\
<span class="arch-panel"></span><span class="arch-panel"></span><span class="court-crest">⚖</span><span class="arch-panel"></span>\
<span class="arch-panel"></span></div><div class="theatre-label">IN THE HIGH COURT OF SENSORY EXPECTATIONS · ${item.sense}</div>\
<div class="theatre-parties"><div class="theatre-party plaintiff-party">${examination ? bubble('P') : c.plaintiffDone ? characterSpeech('p', item.statementP) : '<div \
class="speech-waiting">Awaiting testimony</div>'}<div class="actor-line">${courtPerson('plaintiff', 'plaintiff')}<div class="actor-name">\
THE TRAVELLER<small>PLAINTIFF</small></div></div></div><div class="theatre-party defendant-party">${examination ? bubble('D') : c.defendantDone ? characterSpeech('d', item.statementD) : '<div \
class="speech-waiting">Awaiting response</div>'}<div class="actor-line reverse">${courtPerson('defendant', 'defendant')}<div \
class="actor-name">THE PROMOTER<small>DEFENDANT</small></div></div></div></div><div class="judge-bench">${courtPerson('judge', 'presiding \
judge', 'large')}<div class="judge-plate">YOUR HONOUR <small>YOU ARE PRESIDING</small></div></div><div class="bench-rail"></div>\
</div>`;
}
function hasQuestion(c, party) {
    return (party === 'P' ? c.questionsP : c.questionsD).length > 0 || (c.customQuestions || []).some(q => q.party === party);
}
function renderIntake(item, c) {
    return `<span class="eyebrow dark">DOCKET INTAKE · PRELIMINARY BRIEFING</span><h2 class="court-section-title">Case file \
${item.code}</h2><span class="case-sense ${item.theme}">${item.sense}</span><p class="section-lead" style="margin-top:17px">\
The court has received a dispute about <strong>${item.sense.toLowerCase()}</strong> expectations associated with the framing \
of a travel photograph. This filing is an allegation, not a finding.</p><div class="case-info-grid"><dl class="data-field"><dt>\
CLAIMANT</dt><dd>The Traveller</dd></dl><dl class="data-field"><dt>RESPONDENT</dt><dd>Tourism Promotion</dd></dl><dl class="data-field">\
<dt>SENSORY ISSUE</dt><dd>${item.sense}</dd></dl><dl class="data-field"><dt>CASE LOCATION</dt><dd>${item.place}</dd></dl></div>\
<span class="label-caps label-dark">SUMMARY OF THE DISPUTE</span><div class="transcript-excerpt">${item.allegation}</div><span \
class="label-caps label-dark">EVIDENCE LISTED FOR REVIEW</span><div class="evidence-inventory"><div class="inventory-item">The \
photograph linked to the alleged sensory expectation</div><div class="inventory-item">A same-image framing exercise and additional \
visual context</div><div class="inventory-item">A visitor's account of ${item.sense.toLowerCase()} and its limits</div>${item.id === 2 ? '<div \
class="inventory-item">A promotional food video submitted by the promoter</div>' : ''}<div class="inventory-item">The promoter's \
response and the court's questions</div></div>${item.id === 2 ? marketUpload() : ''}<div class="button-set">${button('CALL THE \
CASE TO HEARING →', 'start-opening')}</div>`;
}
function statementCard(item, party, c) {
    const isP = party === 'P', done = isP ? c.plaintiffDone : c.defendantDone, can = isP ? !done : !!c.plaintiffDone && !done;
    return `<div class="testimony-control ${done ? 'done' : ''}"><div><strong>${isP ? 'PLAINTIFF' : 'DEFENDANT'}</strong><small>\
${isP ? 'THE TRAVELLER' : 'THE PROMOTER'}</small></div>${done ? `<span class="complete-label">✓ STATEMENT COMPLETE</span>` : button(isP ? 'PLAINTIFF,\
 YOU MAY SPEAK' : 'DEFENDANT, YOU MAY RESPOND', isP ? 'plaintiff-speak' : 'defendant-speak', can ? '' : 'disabled', 'btn btn-paper \
btn-small')}</div>`;
}
function renderOpening(item, c) {
    return `<span class="eyebrow dark">COURT IN SESSION · OPENING STATEMENTS</span><h2 class="court-section-title">The court \
will hear both sides.</h2><p class="section-lead">As presiding judge, invite each party to address the court. Their allegations \
and responses are recorded without being treated as proven facts.</p>${courtroomScene(item, c)}<div class="testimony-controls">\
${statementCard(item, 'P', c)}${statementCard(item, 'D', c)}</div>${c.plaintiffDone && c.defendantDone ? `<div class="message-inline">\
The clerk confirms that both statements concerning ${item.sense.toLowerCase()} expectations are entered into the record.</div>\
<label class="field"><span>YOUR PROVISIONAL VIEW — NOT YET A RULING</span><select data-field="initial"><option value="">Choose \
your first impression…</option>${item.initial.map((s, i) => `<option value="${i}" ${c.initial === String(i) ? 'selected' : ''}>\
${esc(s)}</option>`).join('')}</select></label><div class="button-set">${button('SUSPEND THE HEARING · PRIVATE REVIEW →', 'start-review', c.initial !== '' ? '' : 'disabled')}</div>\
` : ''}`;
}
function renderReview(item, c) {
    return `<span class="eyebrow dark">COURT IN RECESS · PRIVATE REVIEW</span><h2 class="court-section-title">Private sensory \
review</h2><p class="section-lead">Both opening statements are on record. The parties have temporarily withdrawn. Examine the \
photographic materials and prepare a sensory question to bring back to the hearing.</p><div class="sim-note"><strong>IMAGE EVIDENCE</strong>\
 · ${item.id === 2 ? 'The selected still originates from the promotional video. The framing experiment changes which parts of \
that still are visible; neither the still nor the video can establish a flavour or smell.' : 'Exhibits A and B are separate \
photographs. They are NOT a crop and its uncropped original. The framing study below uses only Exhibit A.'}</div>${item.id === 2 ? spainVideoEvidence() + marketUpload() : ''}<div \
class="photo-grid"><div class="photo-card"><figure>${pic(photoFor(item, 'promo'), item.imageAlt)}<figcaption><b>EXHIBIT A · \
${item.id === 1 ? "DEFENDANT / PROMOTIONAL PHOTO" : item.id === 2 ? "DEFENDANT / PROMOTIONAL FRAME" : "PROMOTIONAL PHOTOGRAPH"}</b>\
<br>${item.promoCaption}</figcaption></figure></div><div class="photo-card"><figure>${pic(photoFor(item, 'context'), item.contextAlt || item.cropAlt)}<figcaption>\
<b>EXHIBIT B · ${item.id === 1 || item.id === 2 ? "PLAINTIFF / VISITOR PHOTOGRAPH" : "ALTERNATIVE VISITOR VIEWPOINT"}</b><br>\
${item.contextCaption}</figcaption></figure></div></div><div class="button-set">${button('MARK IMAGES EXAMINED', 'mark-photos', c.photoOpened ? 'disabled' : '', 'btn \
btn-paper btn-small')}</div><hr class="ink-rule"><span class="label-caps label-dark">EXHIBIT C · SAME-IMAGE FRAMING EXPERIMENT</span>\
<h3 style="margin:10px 0">Move the frame. Keep the source.</h3><p class="form-note">Drag the gold border on the image, use the \
crop sliders, or choose a preset. This changes what a viewer can see; it does not change the destination’s actual ${item.sense.toLowerCase()} \
experience.</p>${renderFrameLab(item, c)}${renderSenseWorkbench(item, c)}<div class="message-inline"><b>THE COURT CLERK · REFLECTIVE \
INTERRUPTION</b><br>${item.photoChallenge}</div><label class="field"><span>YOUR PRIVATE NOTES · Optional</span><textarea data-field="recessNotes" \
rows="3" maxlength="1200" placeholder="Record a brief judicial note about framing, imagined ${item.sense.toLowerCase()}, or \
missing evidence…">${esc(c.recessNotes)}</textarea></label><label class="field"><span>ISSUE TO INVESTIGATE ON RESUMING THE HEARING</span>\
<select data-field="focus"><option value="">Select a sensory question…</option>${item.focuses.map((s, i) => `<option value="${i}" \
${c.focus === String(i) ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label><div class="button-set">${button('RESUME \
HEARING · QUESTION BOTH PARTIES →', 'start-questions', c.photoOpened && c.focus !== '' ? '' : 'disabled')}</div>`;
}
function renderFrameLab(item, c) {
    return `<div class="frame-study"><div><div class="frame-stage" id="frameStage">${pic(photoFor(item, 'crop'), item.cropAlt, 'id="frameSource"')}<div \
class="frame-box" id="frameBox" tabindex="0" role="slider" aria-label="Move photographic crop using the horizontal and vertical \
controls below" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(c.crop.x)}"></div></div><p class="frame-caption">\
Source: ${item.id === 2 ? 'the selected food market image' : 'the selected photographic exhibit'}. The highlighted rectangle \
shows your selected frame. Keyboard users can use the numeric sliders.</p></div><div class="frame-controls"><h4>Photographic \
frame</h4><div class="frame-buttons">${button('TIGHT', 'frame-preset', 'data-preset="tight"', 'btn btn-paper btn-small')}${button('BALANCED', 'frame-preset', 'data-preset="balanced"', 'btn \
btn-paper btn-small')}${button('WIDE', 'frame-preset', 'data-preset="wide"', 'btn btn-paper btn-small')}</div>${[['x', 'HORIZONTAL'], ['y', 'VERTICAL'], ['w', 'WIDTH'], ['h', 'HEIGHT']].map(([k, l]) => `<label \
class="range-line"><span>${l}</span><input type="range" min="${k === 'w' || k === 'h' ? 25 : 0}" max="${k === 'w' || k === 'h' ? 100 : 100}" \
step="1" data-crop="${k}" value="${c.crop[k]}" aria-label="${l.toLowerCase()} of photo crop"><output data-range-output="${k}">\
${Math.round(c.crop[k])}%</output></label>`).join('')}<div class="frame-preview" id="framePreview"><canvas id="frameCanvas" \
role="img" aria-label="Preview of your selected crop"></canvas></div><p class="frame-caption">YOUR SELECTED FRAME · ${Math.round(c.crop.w)}% \
× ${Math.round(c.crop.h)}% of source dimensions.</p></div></div>`;
}
function renderSenseWorkbench(item, c) {
    let extra = '';
    if (item.id === 0) {
        extra = `<div class="evidence-tags">${item.senses.map(s => `<button class="tag-pill" aria-pressed="${c.sensory.includes(s)}" \
data-action="sense-tag" data-value="${esc(s)}">${esc(s)}</button>`).join('')}</div><div class="note-sheet"><strong>HEARING NOTE \
· IMAGINED, NOT RECORDED</strong>These labels record possible sounds a viewer might infer from visual cues. They do not measure \
the real location. <br><b>Recorded:</b> ${c.sensory.length ? esc(c.sensory.join(' · ')) : 'None yet'}</div>`;
    }
    else if (item.id === 1) {
        const zones = [['face', 'FACE'], ['shoulders', 'SHOULDERS'], ['hands', 'HANDS'], ['water', 'BODY IN WATER'], ['legs', 'LEGS']];
        extra = `<div class="touch-body"><div class="body-figure"><div class="body-silhouette"><i class="body-head"></i><i class="body-torso">\
</i><i class="body-arm left"></i><i class="body-arm right"></i><i class="body-leg left"></i><i class="body-leg right"></i>${zones.map(([k, name]) => `<button \
class="body-hotspot ${k} ${c.body.selected === k ? 'active' : ''}" type="button" data-action="body-zone" data-zone="${k}" aria-label="Select \
${name} on touch map">${c.body[k] ? '✓' : '+'}</button>`).join('')}</div><span class="small muted">Touch each area to consider \
sensation</span></div><div><div class="workbench-title">BODY ZONE: ${esc((c.body.selected || 'face').toUpperCase())}</div><p \
class="form-note">What might this part of your body feel? This is an imagined bodily map, not measured skin temperature.</p>\
<div class="evidence-tags">${['Warm', 'Cool', 'Wet', 'Pressure / texture', 'Comfortable', 'Unknown'].map(s => `<button class="tag-pill" \
aria-pressed="${c.body[c.body.selected || 'face'] === s}" data-action="body-tag" data-value="${esc(s)}">${esc(s)}</button>`).join('')}</div>\
<div class="note-sheet"><strong>TOUCH MAP RECORD</strong>${zones.map(([k, name]) => `${name}: ${esc(c.body[k] || 'not assigned')}`).join('<br>\
')}</div></div></div>`;
    }
    else {
        extra = `<div class="dual-palettes"><div class="palette-box"><h4>SMELL · AROMA</h4><p class="form-note">Aromas you imagine \
from appearances</p>${['Sweet aroma', 'Fresh produce smell', 'Spice aroma', 'Unknown'].map(s => `<button class="tag-pill" aria-pressed="${c.sensory.includes(s)}" \
data-action="sense-tag" data-value="${esc(s)}">${esc(s)}</button>`).join('')}</div><div class="palette-box"><h4>TASTE · FLAVOUR</h4>\
<p class="form-note">Flavours you imagine, not tasted facts</p>${['Sweet taste', 'Sour taste', 'Rich / savoury taste', 'Unknown \
taste'].map(s => `<button class="tag-pill" aria-pressed="${c.sensory.includes(s)}" data-action="sense-tag" data-value="${esc(s)}">\
${esc(s)}</button>`).join('')}</div></div><div class="note-sheet"><strong>YOUR IMAGINED SENSORY PALETTE</strong>${esc(c.sensory.join(' \
· ') || 'Nothing selected. An unknown sensory experience is also valid.')}</div><hr class="ink-rule"><h3>Judicial experiment: \
become the advertiser</h3><p class="form-note">The frame above is now your mock food-market advertisement. Choose a caption: \
the clerk will later compare your own sensory suggestion with your rulings in other cases.</p><div class="choice-grid">${[
            'Experience an unforgettable taste of the market.',
            'Discover a colourful selection of food at the market.',
            'Explore this market; flavours and aromas vary.'
        ].map((s, i) => `<label class="choice"><input type="radio" name="adCaption" value="${i}" ${c.adCaption === String(i) ? 'checked' : ''}>\
<span>${esc(s)}</span></label>`).join('')}</div>`;
    }
    return `<div class="sense-workbench"><div class="workbench-title">${item.id === 0 ? 'AUDITORY INFERENCE SHEET' : item.id === 1 ? 'IMAGINED \
TOUCH MAP' : 'SMELL & TASTE PALETTE'}</div><p class="form-note">The purpose is to examine what the selected image may cause \
viewers to imagine, not to establish a sensory measurement.</p>${extra}</div>`;
}
function renderQuestions(item, c) {
    const questionCard = (party) => {
        const isP = party === 'P', list = isP ? item.questionsP : item.questionsD, answered = isP ? c.questionsP : c.questionsD;
        const custom = (c.customQuestions || []).filter(q => q.party === party);
        return `<section class="interrogation-card"><div class="interrogation-head">${courtPerson(isP ? 'plaintiff' : 'defendant', isP ? 'plaintiff' : 'defendant')}<div>\
<span class="label-caps label-dark">QUESTION THE ${isP ? 'PLAINTIFF' : 'DEFENDANT'}</span><h3>${isP ? 'The Traveller' : 'The \
Promoter'}</h3><p class="form-note">Choose your line of examination. The witness speaks in the courtroom above.</p></div></div>\
<div class="question-list">${list.map((q, i) => `<button class="question-button ${answered.includes(i) ? 'asked' : ''}" data-action="ask-question" \
data-party="${party}" data-index="${i}" ${answered.includes(i) ? 'disabled' : ''}>${answered.includes(i) ? '✓ QUESTION RECORDED \
— ' : ''}${esc(q.q)}</button>`).join('')}</div><form class="custom-question" data-custom-form="${party}"><label class="field">\
<span>YOUR OWN QUESTION TO THE ${isP ? 'PLAINTIFF' : 'DEFENDANT'}</span><textarea name="customQuestion" maxlength="350" rows="2" \
placeholder="Ask a question about photographic framing and ${item.sense.toLowerCase()} expectations…" required></textarea></label>\
<button type="submit" class="btn btn-paper btn-small">ENTER QUESTION INTO RECORD</button><p class="form-note">Your own question \
is recorded verbatim. Select a prepared question above to hear a witness response.</p></form>${custom.length ? `<div class="custom-history">\
<span class="label-caps label-dark">YOUR QUESTIONS ON RECORD</span>${custom.map(q => `<p>“${esc(q.text)}” <span>— Entered into \
the court record.</span></p>`).join('')}</div>` : ''}</section>`;
    };
    let supplements = '';
    if (item.id === 1) {
        const ready = c.supplementStep >= 2;
        supplements = `<div class="supplement-hearing"><span class="eyebrow dark">ADDITIONAL VISUAL EVIDENCE · TOUCH</span><h3>\
Both parties seek to introduce new photographs.</h3><p class="form-note">The promoter has examined the traveller's first image.\
 Hear the defendant's response and supplementary photograph first, then the traveller's reply. Both photographs remain visual \
evidence, not measurements of skin sensations.</p>
      <div class="supplement-actions"><div class="supplement-action"><span>1 · DEFENDANT</span>${c.supplementStep >= 1 ? '<strong>\
✓ EXHIBIT C SUBMITTED</strong>' : button('DEFENDANT, SUBMIT YOUR EVIDENCE →', 'submit-defendant-supplement', '', 'btn btn-dark \
btn-small')}</div><div class="supplement-action"><span>2 · PLAINTIFF</span>${c.supplementStep >= 2 ? '<strong>✓ EXHIBIT D SUBMITTED</strong>\
' : button('PLAINTIFF, SUBMIT YOUR REPLY →', 'submit-plaintiff-supplement', c.supplementStep >= 1 ? '' : 'disabled', 'btn btn-dark \
btn-small')}</div></div>
      <div class="supplement-gallery">${c.supplementStep >= 1 ? supplementImage(item.defendantSupplement, 'EXHIBIT C · DEFENDANT', 'Snowy \
lagoon environment · a visible condition, not a tactile reading') : ''}${c.supplementStep >= 2 ? supplementImage(item.plaintiffSupplement, 'EXHIBIT \
D · PLAINTIFF', 'Sunset lagoon visitor image · a separate view and a personal experience claim') : ''}</div>
      ${!ready ? '<div class="supplement-pending">Hear both supplementary submissions before judicial questioning begins.</div>\
' : '<div class="message-inline">The clerk has entered both supplementary photographs into the docket. You may now question \
either party about the touch-related claims.</div>'}
    </div>`;
    }
    else if (item.id === 2) {
        supplements = `<div class="supplement-hearing"><span class="eyebrow dark">ADDITIONAL VISUAL EVIDENCE · SMELL & TASTE</span>\
<h3>The traveller requests to submit another food photograph.</h3><p class="form-note">The visitor can submit the seafood dish \
as an additional viewpoint. Neither this photograph nor the defendant's video can establish actual flavour or aroma.</p>${c.spainSupplement ? '<div \
class="message-inline">✓ PLAINTIFF EXHIBIT F ENTERED INTO THE RECORD</div>' : button('PLAINTIFF, SUBMIT THE ADDITIONAL PHOTOGRAPH \
→', 'submit-spain-supplement', '', 'btn btn-paper btn-small')}${c.spainSupplement ? supplementImage(item.plaintiffSupplement, 'EXHIBIT \
F · PLAINTIFF', 'Seafood dish from the visitor’s perspective; taste and smell remain unverified') : ''}</div>`;
    }
    const canQuestion = item.id !== 1 || c.supplementStep >= 2;
    return `<span class="eyebrow dark">COURT RESUMED · CROSS-EXAMINATION</span><h2 class="court-section-title">Question the \
witnesses.</h2><p class="section-lead">The plaintiff is on the left; the defendant on the right; you preside from the bench.\
 Their responses appear above the characters. Examine the testimony and the limitations of photographic ${item.sense.toLowerCase()} \
claims.</p>${courtroomScene(item, c, true)}<div class="judge-question-bar"><span>YOUR MOST RECENT QUESTION / EVIDENCE ORDER</span>\
<strong>${esc(c.activeQuestion || 'The parties await the court’s direction.')}</strong></div><div class="transcript-excerpt">\
<b>QUESTION IDENTIFIED DURING RECESS</b>${esc(item.focuses[Number(c.focus)] || 'No priority selected')}${c.recessNotes ? `<br>\
<span class="muted">Your note: ${esc(c.recessNotes)}</span>` : ''}</div>${supplements}${item.id === 2 ? spainVideoEvidence() : ''}${canQuestion ? `<div \
class="examination-choices">${questionCard('P')}${questionCard('D')}</div>${hasQuestion(c, 'P') && hasQuestion(c, 'D') ? `<div \
class="message-inline"><b>CLERK'S REFLECTIVE CHALLENGE</b><br>${item.id === 0 ? 'Both sides rely on visual information to discuss \
sound. Which claims report an actual listening experience, and which are imagined?' : item.id === 1 ? 'Four photos now appear \
in the record. Which, if any, can establish how the lagoon actually felt against skin?' : 'You have produced your own image.\
 Would you hold its sensory suggestions to the same standard as the promoter’s?'}</div><label class="field"><span>OPTIONAL JUDICIAL \
RESPONSE</span><textarea data-field="selfChallenge" rows="2" placeholder="Record how the sensory evidence affects your judgement…">\
${esc(c.selfChallenge)}</textarea></label><div class="button-set">${button('CONCLUDE THE HEARING · EXCUSE BOTH PARTIES →', 'close-hearing')}</div>\
` : ''}</div>` : '<div class="message-inline">The defendant and plaintiff must first place their supplementary photographs on \
the record.</div>'}`;
}
function renderConcluded(item, c) {
    return `<span class="eyebrow dark">HEARING CONCLUDED · RULING PENDING</span><div class="court-closed"><span class="eyebrow \
dark">THE PARTIES HAVE BEEN EXCUSED</span><h3>All testimony has been entered into the record.</h3><p>The plaintiff and defendant \
have withdrawn. The court will now review the evidence independently, before reaching a judgement about ${item.sense.toLowerCase()} \
expectations.</p><div class="gold-rule" style="margin:17px auto"></div><span class="stamp-small">HEARING CONCLUDED</span></div>\
<div class="transcript-excerpt"><b>COURT CLERK</b>“Your Honour, the courtroom is quiet now. The parties have made competing \
sensory claims; the court must decide which are supported, which are inferred, and which remain unknown.”</div><div class="button-set">\
${button('MOVE TO THE EVIDENCE DESK →', 'start-evidence')}</div>`;
}
function exhibitMedia(item, i) {
    const refs = item.id === 1 ? [item.promo, item.context, item.defendantSupplement, item.plaintiffSupplement] : item.id === 2 ? [item.promo, item.context, null, null, null, item.plaintiffSupplement] : [];
    const src = refs[i];
    if (item.id === 2 && i === 4)
        return `<div class="evidence-media-video"><video controls playsinline preload="metadata" poster="assets/spain_food_poster.\
jpg"><source src="${SPAIN_PROMO_VIDEO}" type="video/mp4"></video></div>`;
    return src ? `<div class="evidence-media">${pic(src, `${item.exhibits[i][0]} visual evidence`)}</div>` : '';
}
function supplementImage(src, label, caption) {
    return `<figure class="supplement-photo">${pic(src, label)}<figcaption><strong>${label}</strong><span>${caption}</span></figcaption>\
</figure>`;
}
function renderEvidence(item, c) {
    const classified = Object.keys(c.evidence).length;
    return `<span class="eyebrow dark">PRIVATE DELIBERATION</span><h2 class="court-section-title">The sensory evidence desk</h2>\
<p class="section-lead">The parties have left. Examine what each item can reasonably establish about <strong>${item.sense.toLowerCase()}</strong>\
. Choose the strongest evidentiary role of at least three exhibits. An item can have limits even when it provides useful information.\
</p><div class="sim-note">A reported sensory experience is personal testimony. A visible cue is not, by itself, a sound, touch,\
 smell or taste measurement.</div>${item.exhibits.map((e, i) => `<section class="evidence-card"><span class="label-caps label-dark">\
ITEM ${i + 1}</span><h4>${esc(e[0])}</h4>${exhibitMedia(item, i)}<p>${esc(e[1])}</p><span class="small muted">SELECT THE STRONGEST \
EVIDENTIARY ROLE:</span><div class="evidence-options">${LANES.map(l => `<button data-action="classify" data-index="${i}" data-lane="${l[0]}" \
type="button" class="${c.evidence[i] === l[0] ? 'selected' : ''}" aria-pressed="${c.evidence[i] === l[0]}">${l[1]}</button>`).join('')}</div>\
</section>`).join('')}<div class="note-sheet"><strong>CLERK'S CLASSIFICATION RECORD</strong>${classified} of ${item.exhibits.length} \
items classified. Your evidence classifications will be recorded by the court clerk.</div><div class="message-inline"><b>BEFORE \
THE RULING</b><br>${item.clerkEnd}</div><div class="button-set">${button('PREPARE SENSORY RULING →', 'start-ruling', classified >= 3 ? '' : 'disabled')}</div>\
`;
}
function renderRuling(item, c) {
    return `<span class="eyebrow dark">JUDICIAL RULING · ${item.sense}</span><h2 class="court-section-title">What can this photograph \
promise?</h2><p class="section-lead">${item.verdictPrompt} Your ruling should consider the photographic frame, any sensory claims,\
 testimony and uncertainty. </p><div class="ruling-list">${VERDICTS.map(v => `<label class="ruling-choice"><input type="radio" \
name="verdict" value="${v.id}" ${c.verdict === v.id ? 'checked' : ''}><span><strong>${v.name}</strong><small>${v.desc}</small>\
</span></label>`).join('')}</div><span class="label-caps label-dark">THE BASIS FOR YOUR RULING</span><p class="form-note">Select \
at least one exhibit you relied on. You may support a conclusion while still acknowledging evidentiary limits.</p>${item.exhibits.map((e, i) => `<label \
class="check-evidence"><input type="checkbox" data-support="${i}" ${c.support.includes(i) ? 'checked' : ''}><span><strong>${esc(e[0])}</strong>\
 · ${esc(short(e[1], 130))}</span></label>`).join('')}<label class="field"><span>YOUR REASONING · Optional note to the court \
clerk</span><textarea data-field="rationale" rows="4" maxlength="1600" placeholder="The photograph shows…, but what can be heard \
/ felt / smelled / tasted…">${esc(c.rationale)}</textarea></label><div class="message-inline"><b>COURT CLERK</b><br>Your ruling \
may remain uncertain. Any written notes are optional; the decision and selected evidence will be recorded.</div><div class="button-set">\
${button('ISSUE RULING · SEAL THE RECORD →', 'issue-ruling', c.verdict && c.support.length >= 1 ? '' : 'disabled')}</div>`;
}
function renderDone(item, c) {
    const v = VERDICTS.find(x => x.id === c.verdict);
    return `<div class="case-completion"><span class="eyebrow dark">OFFICIAL COURT RECORD</span><div class="big-stamp">CASE \
${item.code}<br>SEALED</div><h2>${item.sense} · Ruling entered</h2><p class="section-lead" style="margin:auto">${v?.name || 'Judgement'}<br>\
<br>${c.rationale.trim() ? `“${esc(c.rationale)}”` : `<span class="muted small">No additional written note submitted.</span>\
`}</p><hr class="ink-rule"><p class="small muted">The clerk has archived your statements examined, questions asked, supporting \
exhibits and judgement. </p><div class="button-set" style="justify-content:center">${button('RETURN TO THE JUDGE’S CHAMBERS \
→', 'go-office', '', 'btn btn-dark')}${button('VIEW THE RECORD', 'open-record', '', 'btn btn-paper')}${button('REVIEW THIS RULING', 'revisit-ruling', '', 'btn \
btn-paper')}</div></div>`;
}
function renderFinal() {
    const allDone = state.cases.every(c => c.rulingDone);
    if (!allDone)
        return `<section class="final-wrap"><div class="paper paper-inner center"><h2>The final court file remains sealed.</h2>\
<p>Enter a ruling on all three sensory cases before preparing the final judgement.</p>${button('RETURN TO CHAMBERS', 'go-office')}</div>\
</section>`;
    return `<section class="final-wrap"><div class="final-hero"><span class="eyebrow">THE FINAL SENSORY JUDGEMENT</span><h1>\
The court now<br>judges itself.</h1><p class="deck" style="margin:auto">You have heard three disputes over senses a still photograph \
cannot directly convey. Review your judgements before addressing the research question.</p></div><div class="paper paper-inner \
final-summary"><span class="eyebrow dark">THREE RULINGS ON THE RECORD</span><div class="summary-grid" style="margin-top:18px">\
${CASES.map((item, i) => {
        const c = state.cases[i];
        return `<div class="summary-card"><span class="label-caps label-dark">CASE ${item.code} · ${item.sense}</span><h3>${item.title}</h3>\
<p><b>${esc(VERDICTS.find(x => x.id === c.verdict)?.name || '')}</b></p><p>${esc(short(c.rationale, 210))}</p></div>`;
    }).join('')}</div></div><div class="paper paper-inner final-form"><span class="eyebrow dark">THE RESEARCH QUESTION</span>\
<h2 style="margin:14px 0">Can the framing of promotional travel photographs create misleading expectations about what we will \
hear, smell, taste and feel?</h2><p class="section-lead">Your answer does not have to accuse every photographer. Weigh visual \
framing, imagined sensation, personal testimony and the limits of evidence.</p><div class="ruling-list">${[
        ['sometimes', 'Yes, in some circumstances'],
        ['not-alone', 'Not necessarily: framing alone is not enough'],
        ['depends', 'It depends on the sensory claim and evidence'],
        ['uncertain', 'I remain uncertain']
    ].map(o => `<label class="ruling-choice"><input type="radio" name="finalAnswer" value="${o[0]}" ${state.finalAnswer === o[0] ? 'checked' : ''}>\
<span><strong>${o[1]}</strong></span></label>`).join('')}</div><span class="label-caps label-dark">YOUR JUDICIAL PRINCIPLES</span>\
<p class="form-note">Select one or more principles you would carry into future judgements of visual images and non-visual senses.\
</p>${[
        'Aesthetic framing is not automatically deception.',
        'Explicit claims about sounds, touch, aromas or taste require support.',
        'A viewer’s memory and imagination also shape sensory expectations.',
        'More visual context does not equal direct sensory evidence.',
        'Personal sensory experiences should not be treated as universal.'
    ].map((s, i) => `<label class="check-evidence"><input type="checkbox" data-principle="${i}" ${state.finalPrinciples.includes(i) ? 'checked' : ''}>\
<span>${esc(s)}</span></label>`).join('')}<label class="field"><span>YOUR FINAL REASONING · Optional</span><textarea data-global="finalReason" \
rows="5" maxlength="2200" placeholder="Compare what you could see, what you imagined hearing / feeling / smelling / tasting,\
 and what the evidence could establish…">${esc(state.finalReason)}</textarea></label><div class="message-inline"><b>THE COURT \
CLERK</b><br>Your Honour, the record does not require a predetermined verdict. Please identify what your evidence can support,\
 and what it cannot.</div><div class="button-set">${button('SEAL FINAL JUDGEMENT →', 'save-final', state.finalAnswer && state.finalPrinciples.length ? '' : 'disabled')}${button('RETURN \
TO CHAMBERS', 'go-office', '', 'btn btn-paper')}</div></div></section>`;
}
function renderReport() {
    const finalLabels = {
        sometimes: 'Yes, in some circumstances',
        'not-alone': 'Not necessarily: framing alone is not enough',
        depends: 'It depends on the sensory claim and evidence',
        uncertain: 'I remain uncertain'
    };
    return `<section class="report-page electronic-report"><div class="report-head"><span>THE SENSORY COURT</span><span>ELECTRONIC \
JUDGEMENT · PERSONAL RECORD</span></div><div class="report-halo">⚖</div><h2>Judicial Sensory Report</h2><p class="small muted">\
This report records your findings, evidence and decisions across the three sensory cases.</p><div class="report-row"><strong>\
RESEARCH QUESTION</strong><p>Can the framing of promotional travel photographs create misleading expectations about what we \
will hear, smell, taste and feel?</p></div>${CASES.map((item, i) => {
        const c = state.cases[i], v = VERDICTS.find(x => x.id === c.verdict);
        return `<div class="report-row"><span class="label-caps label-dark">CASE ${item.code} · ${item.sense}</span><h3>${item.title}</h3>\
<p><strong>Finding:</strong> ${esc(v?.name || 'Pending')}<br><strong>Judicial reasoning:</strong> ${esc(c.rationale || 'Not \
recorded')}<br><strong>Evidence considered:</strong> ${c.support.map(j => esc(item.exhibits[j][0])).join('; ') || 'None selected'}</p>\
</div>`;
    }).join('')}<div class="report-row"><h3>Final Judgement</h3><p><strong>Your position:</strong> ${esc(finalLabels[state.finalAnswer] || 'Not \
yet entered')}<br><strong>Chosen principles:</strong> ${state.finalPrinciples.map(i => esc([
        'Aesthetic framing is not automatically deception.',
        'Sensory claims require support.',
        'Memory and imagination matter.',
        'More visual context is not direct sensory evidence.',
        'Personal experience is not universal.'
    ][i])).join(' / ') || 'None selected'}<br><strong>Your reasoning:</strong> ${esc(state.finalReason || 'Not yet entered')}</p>\
</div><div class="report-foot"><span>ALL SENSES EXAMINED · HEARING / TOUCH / SMELL / TASTE</span><span>END OF ELECTRONIC REPORT</span>\
</div><div class="button-set">${button('VIEW CLERK’S COMPLETE TRANSCRIPT', 'open-record', '', 'btn btn-paper')}${button('RETURN \
TO CHAMBERS', 'go-office', '', 'btn btn-paper')}${button('REVIEW FINAL JUDGEMENT', 'go-final', '', 'btn btn-paper')}</div></section>\
`;
}
function setCaseField(key, value) {
    current()[key] = value;
    save();
}
function missingForAction(action, c = current()) {
    if (action === 'start-review')
        return c.initial === '' ? ['choose your provisional view of the case'] : [];
    if (action === 'start-questions') {
        const missing = [];
        if (!c.photoOpened)
            missing.push('mark the photographs as examined');
        if (c.focus === '')
            missing.push('choose the sensory issue to investigate');
        return missing;
    }
    if (action === 'close-hearing') {
        const missing = [];
        if (state.caseIndex === 1 && c.supplementStep < 2)
            missing.push('hear both supplementary photographic exhibits');
        if (!hasQuestion(c, 'P'))
            missing.push('question the plaintiff');
        if (!hasQuestion(c, 'D'))
            missing.push('question the defendant');
        return missing;
    }
    if (action === 'start-ruling') {
        const count = Object.keys(c.evidence).length;
        return count < 3 ? [`classify ${3 - count} more evidence ${3 - count === 1 ? 'item' : 'items'}`] : [];
    }
    if (action === 'issue-ruling') {
        const missing = [];
        if (!c.verdict)
            missing.push('select a ruling');
        if (!c.support.length)
            missing.push('select at least one supporting exhibit');
        return missing;
    }
    if (action === 'save-final') {
        const missing = [];
        if (!state.finalAnswer)
            missing.push('select your final judgement');
        if (!state.finalPrinciples.length)
            missing.push('select at least one judicial principle');
        return missing;
    }
    return [];
}
function showGateFeedback(btn, missing) {
    document.querySelectorAll('.gate-feedback').forEach(node => node.remove());
    document.querySelectorAll('.needs-attention').forEach(node => node.classList.remove('needs-attention'));
    const alert = document.createElement('div');
    alert.className = 'gate-feedback';
    alert.setAttribute('role', 'alert');
    alert.textContent = `(Still to complete: ${missing.join('; ')}.)`;
    btn.insertAdjacentElement('afterend', alert);
    const missingPhoto = missing.some(m => m.startsWith('mark the photographs'));
    const missingFocus = missing.some(m => m.startsWith('choose the sensory issue'));
    if (missingPhoto)
        document.querySelector('[data-action="mark-photos"]')?.classList.add('needs-attention');
    if (missingFocus)
        document.querySelector('[data-field="focus"]')?.classList.add('needs-attention');
    alert.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function maybeEnable() {
    for (const action of GATED_ACTIONS) {
        const btn = document.querySelector(`[data-action="${action}"]`);
        if (!btn)
            continue;
        const locked = missingForAction(action).length > 0;
        btn.disabled = false;
        btn.classList.toggle('gated-locked', locked);
        if (locked)
            btn.setAttribute('title', 'Click to see what is still needed');
        else
            btn.removeAttribute('title');
        if (!locked) {
            document.querySelectorAll('.gate-feedback').forEach(node => node.remove());
            document.querySelectorAll('.needs-attention').forEach(node => node.classList.remove('needs-attention'));
        }
    }
}
function handleAction(action, btn) {
    const c = current(), item = config();
    if (GATED_ACTIONS.has(action)) {
        const missing = missingForAction(action, c);
        if (missing.length) {
            showGateFeedback(btn, missing);
            return;
        }
    }
    switch (action) {
        case 'enter-office':
            navigate('office');
            clerk('Welcome, Your Honour. Three sensory cases await your judgement.');
            break;
        case 'go-office':
            navigate('office');
            clerk('The case files remain on your desk.');
            break;
        case 'open-case': {
            const id = Number(btn.dataset.index);
            navigate('case', id);
            clerk(`Case ${CASES[id].code}: ${CASES[id].sense.toLowerCase()} expectations are in dispute.`);
            break;
        }
        case 'start-opening':
            log('Case called to hearing', `${item.title} — disputed sense: ${item.sense}. The parties will now speak.`);
            setStage('opening');
            clerk('Court in session. Invite the plaintiff first, then hear the defendant’s response.');
            break;
        case 'plaintiff-speak':
            if (c.plaintiffDone)
                break;
            c.plaintiffDone = true;
            log('Plaintiff opening statement', 'Allegation presented to the court: ' + item.statementP);
            save();
            render();
            clerk('The plaintiff’s disputed sensory account has been recorded. Invite the defendant to respond.');
            break;
        case 'defendant-speak':
            if (!c.plaintiffDone || c.defendantDone)
                break;
            c.defendantDone = true;
            log('Defendant opening statement', 'Defence presented to the court: ' + item.statementD);
            save();
            render();
            clerk('Both parties’ sensory claims are on the record. Enter your provisional impression before recess.');
            break;
        case 'start-review':
            if (!c.plaintiffDone || !c.defendantDone || !c.initial) {
                if (c.initial === '')
                    return;
            }
            log('Court in recess', `Initial position: ${item.initial[Number(c.initial)]}. The judge begins a private review \
of framing and ${item.sense.toLowerCase()} evidence.`);
            setStage('review');
            clerk(item.clerkRecess);
            break;
        case 'mark-photos':
            if (c.photoOpened)
                break;
            c.photoOpened = true;
            log('Visual exhibits examined', `Opened the case’s promotional visual and contextual image. The two independent \
images are NOT presented as uncropped/cropped originals.`);
            save();
            render();
            clerk('The contextual image is not the original uncropped promotional photograph. The framing tool uses one source \
image.');
            break;
        case 'frame-preset': {
            const presets = {
                tight: { x: 32, y: 22, w: 52, h: 52 },
                balanced: { x: 13, y: 10, w: 75, h: 69 },
                wide: { x: 2, y: 2, w: 96, h: 95 }
            };
            c.crop = { ...presets[btn.dataset.preset] };
            save();
            render();
            log('Framing experiment changed', `Selected a ${btn.dataset.preset} frame on a single source image. The frame was \
chosen by the judge during review.`);
            if (!c.reviewInterrupted) {
                c.reviewInterrupted = true;
                save();
                interrupt('THE CLERK REQUESTS CLARIFICATION', item.photoChallenge);
            }
            break;
        }
        case 'sense-tag': {
            const s = btn.dataset.value;
            c.sensory = c.sensory.includes(s) ? c.sensory.filter(x => x !== s) : [...c.sensory, s];
            save();
            render();
            break;
        }
        case 'body-zone':
            c.body.selected = btn.dataset.zone;
            save();
            render();
            break;
        case 'body-tag':
            c.body[c.body.selected || 'face'] = btn.dataset.value;
            save();
            render();
            break;
        case 'start-questions':
            if (!c.photoOpened || c.focus === '')
                return;
            log('Recess review entered', `Sensory priority: ${item.focuses[Number(c.focus)]}. Judicial note: ${c.recessNotes}.\
 Imagined sensations: ${c.sensory.join(', ') || 'not specified'}. ${item.id === 1 ? 'Touch mapping: ' + JSON.stringify(c.body) : ''}${item.id === 2 ? ' \
Judge-selected advert caption: ' + ([
                'Experience an unforgettable taste of the market.',
                'Discover a colourful selection of food at the market.',
                'Explore this market; flavours and aromas vary.'
            ][Number(c.adCaption)] || 'None selected.') : ''}`);
            setStage('questions');
            clerk('The hearing has resumed. Question each side on the disputed senses and the limits of framing evidence.');
            break;
        case 'submit-defendant-supplement': {
            if (item.id !== 1 || c.supplementStep !== 0)
                break;
            c.supplementStep = 1;
            c.activeWitness = 'D';
            c.activeQuestion = 'Defendant submits a supplementary photograph (Exhibit C).';
            c.activeResponse = 'Your Honour, after seeing the traveller’s photograph, we submit this view of the lagoon surrounded \
by snow. The outdoor environment is visible; the advertisement never guaranteed how every visitor would feel the air against \
their skin. A compelling lagoon image is not a promise of identical comfort!';
            log('Defendant submitted supplementary Exhibit C', 'Snowy-lagoon photograph. The promoter emphasises outdoor context,\
 while acknowledging that images cannot measure skin temperature.');
            save();
            render();
            clerk('The defendant’s snowy-lagoon photo is now Exhibit C. The plaintiff may respond with further visual evidence.\
');
            break;
        }
        case 'submit-plaintiff-supplement': {
            if (item.id !== 1 || c.supplementStep !== 1)
                break;
            c.supplementStep = 2;
            c.activeWitness = 'P';
            c.activeQuestion = 'Plaintiff replies with supplementary photograph (Exhibit D).';
            c.activeResponse = 'Your Honour, their snowy scene only strengthens my point: there is more to physical comfort \
than beautiful water. My additional photograph shows another moment of the visitor experience. I felt changing air and water \
temperatures against my skin, not the uninterrupted comfort I imagined from the publicity!';
            log('Plaintiff submitted supplementary Exhibit D', 'Sunset-lagoon visitor photograph. The traveller invokes personal \
tactile testimony but the photograph does not itself prove comfort or cold.');
            save();
            render();
            clerk('The plaintiff’s sunset-lagoon photo is Exhibit D. Both parties may now be questioned about tactile expectation \
and actual experience.');
            break;
        }
        case 'submit-spain-supplement': {
            if (item.id !== 2 || c.spainSupplement)
                break;
            c.spainSupplement = true;
            c.activeWitness = 'P';
            c.activeQuestion = 'Plaintiff submits a supplementary seafood photograph (Exhibit F).';
            c.activeResponse = 'Your Honour, this is another dish I photographed during my visit. The promotional video made \
me imagine powerful aromas and flavours, but my personal experience was different. The appearance alone cannot tell you what \
I smelled or tasted.';
            log('Plaintiff submitted Exhibit F', 'A seafood visitor photograph was submitted as supplementary visual evidence \
in the smell-and-taste dispute.');
            save();
            render();
            clerk('The seafood photograph has been entered into the smell and taste case record.');
            break;
        }
        case 'ask-question': {
            const party = btn.dataset.party, idx = Number(btn.dataset.index), list = party === 'P' ? c.questionsP : c.questionsD, data = party === 'P' ? item.questionsP : item.questionsD;
            if (list.includes(idx))
                break;
            list.push(idx);
            c.activeWitness = party;
            c.activeQuestion = data[idx].q;
            c.activeResponse = data[idx].a;
            log(`${party === 'P' ? 'Plaintiff' : 'Defendant'} questioned`, `Judge: ${data[idx].q}\nWitness response: ${data[idx].a}`);
            save();
            render();
            clerk(party === 'P' ? 'The traveller’s response is testimony, not a universal sensory measurement.' : 'The promoter’s \
defence is recorded; a stated intention does not automatically settle how viewers might interpret the frame.');
            break;
        }
        case 'close-hearing':
            if (!hasQuestion(c, 'P') || !hasQuestion(c, 'D'))
                return;
            log('Evidentiary hearing concluded', `Both parties questioned about ${item.sense.toLowerCase()}. Their disputed \
sensory claims remain under judicial review.${c.selfChallenge ? ' Judge’s note: ' + c.selfChallenge : ''}`);
            setStage('concluded');
            clerk('Both parties are excused. The court must now separate visible information, sensory inference and reported \
experience.');
            break;
        case 'start-evidence':
            log('Private deliberation commenced', `The judge begins classifying visual and ${item.sense.toLowerCase()} material.\
`);
            setStage('evidence');
            clerk(item.clerkEnd);
            break;
        case 'classify': {
            const idx = Number(btn.dataset.index), lane = btn.dataset.lane;
            c.evidence[idx] = lane;
            log('Exhibit classified', `${item.exhibits[idx][0]} → ${LANES.find(x => x[0] === lane)?.[1]}. The classification \
is the judge’s choice.`);
            save();
            render();
            clerk(lane === 'testimony' ? 'A traveller’s sensory account is meaningful evidence of what they report experiencing;\
 its scope is not universal.' : lane === 'visual' ? 'Visible information is useful, but it cannot directly convey actual sound,\
 skin sensation, smell or taste.' : 'The court should state which sensory inference remains uncertain and which could be supported \
by another source.');
            break;
        }
        case 'start-ruling':
            if (Object.keys(c.evidence).length < 3)
                return;
            log('Evidence desk reviewed', Object.entries(c.evidence).map(([i, lane]) => `${item.exhibits[Number(i)][0]}: ${lane}`).join(';\
 '));
            setStage('ruling');
            clerk('Make a reasoned ruling. An open or uncertain conclusion is allowed.');
            break;
        case 'issue-ruling': {
            if (!c.verdict || !c.support.length)
                return;
            c.rulingDone = true;
            state.finalSaved = false;
            log('JUDICIAL RULING ENTERED', `${VERDICTS.find(v => v.id === c.verdict)?.name}. Optional notes: ${c.rationale || "none \
provided"}. Supporting evidence: ${c.support.map(i => item.exhibits[i][0]).join('; ')}.`);
            setStage('done');
            clerk(`Case ${item.code} is sealed. Your ${item.sense.toLowerCase()} ruling and reasons have been entered into the \
record.`);
            break;
        }
        case 'revisit-ruling':
            c.rulingDone = false;
            state.finalSaved = false;
            log('Case reopened for ruling review', `Case ${item.code} — previous ruling remains in the transcript for comparison.\
`);
            setStage('ruling');
            clerk('You may change or stand by your original conclusion; the clerk preserves both records.');
            break;
        case 'go-final':
            navigate('final');
            clerk('All three sensory cases have been heard. Review your principles before issuing the final judgement.');
            break;
        case 'save-final':
            if (!state.finalAnswer || !state.finalPrinciples.length)
                return;
            state.finalSaved = true;
            log('FINAL SENSORY JUDGEMENT SEALED', `Position: ${state.finalAnswer}. Principles: ${state.finalPrinciples.join(',\
 ')}. Reasons: ${state.finalReason}.`);
            navigate('report');
            clerk("Your electronic judgement is ready. The clerk's full transcript remains available in the record drawer.");
            break;
        case 'open-record':
            openRecord();
            break;
        default: break;
    }
}
function handleChange(e) {
    const t = e.target;
    if (t.matches('input[data-market]')) {
        const file = t.files?.[0];
        if (!file)
            return;
        if (!file.type.startsWith('image/')) {
            clerk('Please select a local image file.');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, 1300 / Math.max(img.naturalWidth, img.naturalHeight));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
                canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                current().marketImage = canvas.toDataURL('image/jpeg', .78);
                save();
                log('Local market image selected', 'The judge selected an optional locally supplied image for the Case 003 framing \
experiment.');
                render();
                clerk('Your own market photograph is now available in the third case.');
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
        return;
    }
    if (t.matches('[data-field]')) {
        setCaseField(t.dataset.field, t.value);
        if (t.dataset.field === 'initial') {
            log('Provisional position recorded', config().initial[Number(t.value)] || 'None');
            render();
        }
        else if (t.dataset.field === 'focus') {
            log('Recess priority selected', config().focuses[Number(t.value)] || 'None');
            render();
        }
        else
            maybeEnable();
        return;
    }
    if (t.matches('input[name="adCaption"]')) {
        setCaseField('adCaption', t.value);
        log('Judge-created advert caption', ([
            'Experience an unforgettable taste of the market.',
            'Discover a colourful selection of food at the market.',
            'Explore this market; flavours and aromas vary.'
        ][Number(t.value)]));
        render();
        return;
    }
    if (t.matches('input[name="verdict"]')) {
        setCaseField('verdict', t.value);
        render();
        return;
    }
    if (t.matches('[data-support]')) {
        const c = current(), idx = Number(t.dataset.support);
        c.support = t.checked ? [...new Set([...c.support, idx])] : c.support.filter(x => x !== idx);
        save();
        maybeEnable();
        return;
    }
    if (t.matches('input[name="finalAnswer"]')) {
        state.finalAnswer = t.value;
        save();
        render();
        return;
    }
    if (t.matches('[data-principle]')) {
        const idx = Number(t.dataset.principle);
        state.finalPrinciples = t.checked ? [...new Set([...state.finalPrinciples, idx])] : state.finalPrinciples.filter(i => i !== idx);
        save();
        maybeEnable();
        return;
    }
    if (t.matches('[data-global]')) {
        state[t.dataset.global] = t.value;
        save();
        maybeEnable();
        return;
    }
    if (t.matches('[data-crop]')) {
        const key = t.dataset.crop;
        current().crop[key] = Number(t.value);
        normalizeCrop();
        save();
        drawCrop();
        maybeEnable();
        return;
    }
}
function handleInput(e) {
    const t = e.target;
    if (t.matches('[data-crop]')) {
        const key = t.dataset.crop;
        current().crop[key] = Number(t.value);
        normalizeCrop();
        save();
        drawCrop();
        return;
    }
    if (t.matches('textarea[data-field]')) {
        setCaseField(t.dataset.field, t.value);
        maybeEnable();
        return;
    }
    if (t.matches('textarea[data-global]')) {
        state[t.dataset.global] = t.value;
        save();
        maybeEnable();
    }
}
function normalizeCrop() {
    const p = current().crop;
    p.w = Math.max(25, Math.min(100, p.w));
    p.h = Math.max(25, Math.min(100, p.h));
    p.x = Math.max(0, Math.min(100 - p.w, p.x));
    p.y = Math.max(0, Math.min(100 - p.h, p.y));
    for (const k of ['x', 'y', 'w', 'h']) {
        const input = document.querySelector(`[data-crop="${k}"]`);
        if (input)
            input.value = Math.round(p[k]);
        const out = document.querySelector(`[data-range-output="${k}"]`);
        if (out)
            out.textContent = Math.round(p[k]) + '%';
    }
}
function sourceFit() {
    const stage = el('frameStage'), img = el('frameSource');
    if (!stage || !img || !img.naturalWidth)
        return null;
    const box = stage.getBoundingClientRect();
    const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    return { x: (box.width - w) / 2, y: (box.height - h) / 2, w, h };
}
function drawCrop() {
    const stage = el('frameStage'), box = el('frameBox'), img = el('frameSource'), canvas = el('frameCanvas');
    if (!stage || !box || !img || !canvas)
        return;
    if (!img.complete || !img.naturalWidth) {
        img.onload = () => drawCrop();
        return;
    }
    const p = current().crop, f = sourceFit();
    if (!f)
        return;
    box.style.left = (f.x + p.x / 100 * f.w) + 'px';
    box.style.top = (f.y + p.y / 100 * f.h) + 'px';
    box.style.width = (p.w / 100 * f.w) + 'px';
    box.style.height = (p.h / 100 * f.h) + 'px';
    box.setAttribute('aria-valuenow', String(Math.round(p.x)));
    const cropW = img.naturalWidth * p.w / 100, cropH = img.naturalHeight * p.h / 100;
    canvas.width = 540;
    canvas.height = Math.max(60, Math.round(540 * cropH / cropW));
    const ctx = canvas.getContext('2d');
    if (ctx) {
        try {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, img.naturalWidth * p.x / 100, img.naturalHeight * p.y / 100, cropW, cropH, 0, 0, canvas.width, canvas.height);
        }
        catch (e) { }
    }
}
let pointerFrame = null;
function onFramePointerDown(e) {
    const b = e.target.closest('#frameBox');
    if (!b)
        return;
    const f = sourceFit();
    if (!f)
        return;
    const p = current().crop;
    pointerFrame = { pointer: e.pointerId, x: e.clientX, y: e.clientY, origX: p.x, origY: p.y, fit: f };
    b.setPointerCapture(e.pointerId);
    e.preventDefault();
}
function onFramePointerMove(e) {
    if (!pointerFrame || pointerFrame.pointer !== e.pointerId)
        return;
    const p = current().crop;
    const { x, y, origX, origY, fit } = pointerFrame;
    p.x = origX + (e.clientX - x) / fit.w * 100;
    p.y = origY + (e.clientY - y) / fit.h * 100;
    normalizeCrop();
    drawCrop();
}
function onFramePointerUp(e) {
    if (pointerFrame && pointerFrame.pointer === e.pointerId) {
        pointerFrame = null;
        save();
        log('Framing experiment adjusted', `The judge moved the simulated frame. Current position x=${Math.round(current().crop.x)}%,\
 y=${Math.round(current().crop.y)}%, size ${Math.round(current().crop.w)} × ${Math.round(current().crop.h)}%. This records the \
judge's selected frame.`);
        const c = current();
        if (!c.reviewInterrupted) {
            c.reviewInterrupted = true;
            save();
            interrupt('THE CLERK REQUESTS CLARIFICATION', config().photoChallenge);
        }
    }
}
function submitCustomQuestion(form) {
    const party = form.dataset.customForm, txt = form.querySelector('textarea[name="customQuestion"]')?.value.trim() || '';
    if (!txt)
        return;
    const c = current();
    c.customQuestions = c.customQuestions || [];
    c.customQuestions.push({ party, text: txt });
    c.activeWitness = '';
    c.activeQuestion = txt;
    c.activeResponse = '';
    log(`${party === 'P' ? 'Plaintiff' : 'Defendant'} — judge-authored question`, `Your Honour asked: ${txt}\nCourt clerk: The \
judge's own question was entered into the record.`);
    save();
    render();
    clerk('Your question has been entered into the court record.');
}
function interrupt(title, body) {
    const dialog = el('clerkInterruption');
    if (!dialog)
        return;
    el('interruptTitle').textContent = title;
    el('interruptText').textContent = body;
    dialog.hidden = false;
    el('interruptClose').focus();
}
function closeInterruption() {
    const dialog = el('clerkInterruption');
    if (dialog)
        dialog.hidden = true;
}
function renderRecord() {
    el('drawerLog').innerHTML = state.log.length ? state.log.slice().reverse().map(e => `<div class="log-item"><span class="log-time">\
${esc(e.time)} · ${e.caseId === null ? 'GENERAL' : `CASE ${CASES[e.caseId]?.code}`}</span><div class="log-title">${esc(e.title)}</div>\
<div class="log-detail">${esc(e.detail)}</div></div>`).join('') : '<p>No court actions have been recorded yet. Open a case to \
begin.</p>';
}
function openRecord() {
    activeDrawer = true;
    renderRecord();
    el('recordDrawer').classList.add('open');
    el('recordDrawer').setAttribute('aria-hidden', 'false');
    el('drawerBackdrop').hidden = false;
    el('drawerClose').focus();
}
function closeRecord() {
    activeDrawer = false;
    el('recordDrawer').classList.remove('open');
    el('recordDrawer').setAttribute('aria-hidden', 'true');
    el('drawerBackdrop').hidden = true;
    el('recordBtn').focus();
}
document.addEventListener('error', (event) => {
    const t = event.target;
    if (!(t instanceof HTMLImageElement) || t.dataset.failed === 'true')
        return;
    t.dataset.failed = 'true';
    t.style.display = 'none';
    const msg = document.createElement('div');
    msg.className = 'image-break';
    msg.innerHTML = '<small><strong>IMAGE NOT LOADED</strong><br>The market image could not be loaded. You can choose a local \
image in Case 003.</small>';
    t.insertAdjacentElement('afterend', msg);
}, true);
document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (btn && btn.closest('#view')) {
        if (btn.disabled)
            return;
        const action = btn.dataset.action;
        handleAction(action, btn);
        if (['submit-defendant-supplement', 'submit-plaintiff-supplement', 'submit-spain-supplement', 'ask-question'].includes(action)) {
            requestAnimationFrame(() => {
                const stage = document.getElementById('liveCourtroom');
                if (stage)
                    stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        }
        return;
    }
});
document.addEventListener('change', handleChange);
document.addEventListener('submit', e => {
    const form = e.target.closest('[data-custom-form]');
    if (form) {
        e.preventDefault();
        submitCustomQuestion(form);
    }
});
document.addEventListener('input', handleInput);
document.addEventListener('pointerdown', onFramePointerDown);
document.addEventListener('pointermove', onFramePointerMove);
document.addEventListener('pointerup', onFramePointerUp);
document.addEventListener('pointercancel', () => {
    pointerFrame = null;
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !el('clerkInterruption').hidden) {
        closeInterruption();
        return;
    }
    if (e.key === 'Escape' && activeDrawer)
        closeRecord();
    const b = e.target.closest('#frameBox');
    if (b && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const p = current().crop;
        if (e.key === 'ArrowUp')
            p.y -= 2;
        if (e.key === 'ArrowDown')
            p.y += 2;
        if (e.key === 'ArrowLeft')
            p.x -= 2;
        if (e.key === 'ArrowRight')
            p.x += 2;
        normalizeCrop();
        drawCrop();
        save();
    }
});
window.addEventListener('resize', () => {
    if (state.view === 'case' && current().stage === 'review')
        drawCrop();
});
el('homeBtn').addEventListener('click', () => navigate('office'));
el('recordBtn').addEventListener('click', openRecord);
el('clerkToggle').addEventListener('click', () => {
    if (el('clerkBubble').hidden) {
        el('clerkBubble').hidden = false;
        el('clerkToggle').setAttribute('aria-expanded', 'true');
    }
    else {
        openRecord();
    }
});
el('clerkBubbleClose').addEventListener('click', () => {
    el('clerkBubble').hidden = true;
    el('clerkToggle').setAttribute('aria-expanded', 'false');
});
el('drawerBackdrop').addEventListener('click', closeRecord);
el('drawerClose').addEventListener('click', closeRecord);
el('interruptClose').addEventListener('click', closeInterruption);
el('resetBtn').addEventListener('click', () => el('confirmDialog').showModal());
el('cancelReset').addEventListener('click', () => el('confirmDialog').close());
el('confirmReset').addEventListener('click', () => {
    localStorage.removeItem(STORE_KEY);
    state = makeDefault();
    el('confirmDialog').close();
    navigate('prologue');
    clerk('Court records cleared. You can begin a new hearing.');
});
render();
updateLogButton();

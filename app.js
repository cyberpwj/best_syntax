// App Logic
const SIMPLE_WORDS = new Set([
    // Pronouns, Determiners & Interrogatives
    'i', 'my', 'me', 'mine', 'we', 'our', 'us', 'ours', 'you', 'your', 'yours',
    'he', 'his', 'him', 'she', 'her', 'hers', 'it', 'its', 'they', 'their', 'them', 'theirs',
    'this', 'that', 'these', 'those', 'all', 'both', 'each', 'every', 'some', 'any', 'no', 'none',
    'what', 'where', 'when', 'why', 'how', 'who', 'whom', 'whose', 'which',

    // Modal Verbs & Auxiliaries
    'am', 'is', 'are', 'was', 'were', 'be', 'being', 'been',
    'do', 'does', 'did', 'done', 'doing',
    'have', 'has', 'had', 'having',
    'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must', 'can\'t', 'won\'t',

    // Prepositions & Positions
    'in', 'on', 'at', 'to', 'for', 'from', 'with', 'by', 'of', 'as', 'into', 'onto', 'about', 'above', 'below', 'under', 'over',
    'out', 'up', 'down', 'off', 'top', 'bottom', 'front', 'back', 'right', 'left', 'near', 'far', 'behind', 'next', 'beside',

    // Articles & Conjunctions
    'a', 'an', 'the', 'and', 'but', 'or', 'so', 'because', 'if', 'when',

    // Basic Verbs
    'go', 'goes', 'went', 'gone', 'going', 'see', 'sees', 'saw', 'seen', 'seeing',
    'come', 'comes', 'came', 'coming', 'take', 'takes', 'took', 'taken', 'taking', 'make', 'makes', 'made', 'making',
    'get', 'gets', 'got', 'getting', 'use', 'uses', 'used', 'using', 'tell', 'tells', 'told', 'telling',
    'show', 'shows', 'showed', 'showing', 'say', 'says', 'said', 'saying', 'want', 'wants', 'wanted',
    'know', 'knows', 'knew', 'knowing', 'think', 'thinks', 'thought', 'thinking', 'love', 'loves', 'loved',
    'save', 'saves', 'saved', 'open', 'opens', 'opened', 'stop', 'stops', 'stopped', 'help', 'helps', 'helped',
    'look', 'hear', 'eat', 'drink', 'sleep', 'run', 'walk', 'wait', 'laugh', 'smile', 'play', 'work', 'start',
    'read', 'reads', 'become', 'becomes', 'dry', 'dries', 'dried', 'live', 'lives', 'lived',

    // Basic Adjectives
    'good', 'bad', 'happy', 'sad', 'big', 'small', 'old', 'new', 'fast', 'slow', 'hot', 'cold', 'long', 'short',
    'tall', 'high', 'low', 'lower', 'easy', 'hard', 'simple', 'clean', 'dirty', 'true', 'false', 'rich', 'poor',
    'deep', 'large', 'wild', 'strong', 'green', 'red', 'blue', 'white', 'black', 'yellow', 'sorry', 'half',
    'real', 'rule', 'many', 'much', 'few', 'little', 'famous', 'well',

    // Basic Nouns
    'tom', 'toms', 'boy', 'girl', 'kid', 'kids', 'student', 'students', 'teacher', 'teachers', 'school', 'book', 'books',
    'home', 'house', 'room', 'rooms', 'city', 'cities', 'mountain', 'world', 'time', 'day', 'night', 'year', 'years',
    'today', 'yesterday', 'tomorrow', 'face', 'eyes', 'body', 'hand', 'foot', 'head', 'people', 'child', 'children',
    'father', 'mother', 'dad', 'mom', 'son', 'daughter', 'brother', 'sister', 'friend', 'doctor', 'truth', 'dream',
    'war', 'jungle', 'tiger', 'dog', 'cat', 'bird', 'fish', 'tree', 'flower', 'sky', 'sun', 'moon', 'star',
    'rain', 'snow', 'water', 'fire', 'food', 'foods', 'fruit', 'bread', 'milk', 'egg', 'meat', 'car', 'way', 'part', 'thing',
    'name', 'level', 'mg', 'tea', 'ball', 'puppy', 'air', 'space', 'story', 'park', 'art', 'life', 'video', 'river',
    'farm', 'family', 'baby', 'eye', 'box', 'man', 'woman',

    // Proper Nouns & Locations
    'nepal', 'everest', 'yosemite', 'seoul', 'korea', 'japan', 'china', 'america', 'africa', 'asia', 'europe', 'london', 'paris', 'hahoe', 'james', 'billy',

    // Basic Adverbs & Others
    'easily', 'very', 'too', 'really', 'again', 'now', 'then', 'soon', 'already', 'always', 'often', 'never', 'only', 'not', 'lot', 'lots',

    // Numbers
    'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'first'
]);

function isSimpleWord(word) {
    if (!word) return true;
    const cleanWord = word.toLowerCase().trim();
    if (SIMPLE_WORDS.has(cleanWord)) return true;

    // Plural/Possessive handling
    if (cleanWord.endsWith("'s") && SIMPLE_WORDS.has(cleanWord.slice(0, -2))) return true;
    if (cleanWord.endsWith("s") && SIMPLE_WORDS.has(cleanWord.slice(0, -1))) return true;
    if (cleanWord.endsWith("es") && SIMPLE_WORDS.has(cleanWord.slice(0, -2))) return true;
    if (cleanWord.endsWith("ies") && SIMPLE_WORDS.has(cleanWord.slice(0, -3) + 'y')) return true;

    return false;
}

let CURRENT_BOOK = 'start';
let ACTIVE_DATA = null;

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Default to Start
    switchBook('start');
}

function switchBook(bookId) {
    CURRENT_BOOK = bookId;

    // Update Active Data
    if (bookId === 'start') {
        ACTIVE_DATA = window.EXAM_DATA;
    } else if (bookId === 'basic') {
        // Chunilmun has a slightly different structure (chapters + units)
        // We'll use the units list for stats/search, but chapters for rendering
        ACTIVE_DATA = [];
        if (window.CHUNILMUN_DATA && window.CHUNILMUN_DATA.chapters) {
            window.CHUNILMUN_DATA.chapters.forEach(ch => ACTIVE_DATA.push(...ch.units));
        }
    } else if (bookId === 'essential') {
        ACTIVE_DATA = [];
        if (window.CHUNILMUN_ESSENTIAL_DATA && window.CHUNILMUN_ESSENTIAL_DATA.chapters) {
            window.CHUNILMUN_ESSENTIAL_DATA.chapters.forEach(ch => ACTIVE_DATA.push(...ch.units));
        }
    } else if (bookId === 'chunmunjang') {
        ACTIVE_DATA = [];
        if (window.CHUNMUNJANG_DATA && window.CHUNMUNJANG_DATA.chapters) {
            window.CHUNMUNJANG_DATA.chapters.forEach(ch => ACTIVE_DATA.push(...ch.units));
        }
    }

    if (!ACTIVE_DATA) {
        // If data not loaded (e.g. script order or missing file), verify
        console.error(`Data for ${bookId} not found.`);
        // Try fallback or alert?
        // alert(`Data for ${bookId} not loaded.`);
    }

    // Update Sidebar UI
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    if (bookId === 'start') {
        document.querySelector('.nav-item:nth-child(1)').classList.add('active');
        document.querySelector('#view-textbook h1').innerHTML = `어법끝 Start <span class="badge">Textbook</span>`;
    } else if (bookId === 'basic') {
        document.querySelector('.nav-item:nth-child(2)').classList.add('active');
        document.querySelector('#view-textbook h1').innerHTML = `천일문 Basic <span class="badge">Textbook</span>`;
    } else if (bookId === 'essential') {
        document.querySelector('.nav-item:nth-child(3)').classList.add('active');
        document.querySelector('#view-textbook h1').innerHTML = `천일문 핵심 <span class="badge">Textbook</span>`;
    } else if (bookId === 'chunmunjang') {
        document.querySelector('.nav-item:nth-child(4)').classList.add('active');
        document.querySelector('#view-textbook h1').innerHTML = `천문장 기본 <span class="badge">Textbook</span>`;
    }

    updateStats();
    renderTextbookView();

    // Auto-close sidebar on mobile after switching book
    if (window.innerWidth <= 1024) {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    }
}

// Mobile Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (!sidebar) return;
    sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
}


function updateStats() {
    if (!ACTIVE_DATA) return;
    const unitCount = ACTIVE_DATA.length;
    let pointCount = 0;
    ACTIVE_DATA.forEach(u => pointCount += u.points.length);

    document.getElementById('total-units').innerText = `Units: ${unitCount}`;
    document.getElementById('total-points').innerText = `Points: ${pointCount}`;
}

function switchTab(tabName) {
    // Currently only one tab 'textbook' is functional
    if (tabName === 'textbook') {
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        document.querySelector('.nav-item:nth-child(1)').classList.add('active');
    }
}

function getTranslation(sentence, unitId, idx) {
    if (CURRENT_BOOK === 'basic') {
        const unit = window.CHUNILMUN_DATA.chapters.flatMap(c => c.units).find(u => u.id === unitId);
        if (unit && unit.points && unit.points[0] && unit.points[0].translations && unit.points[0].translations[idx]) {
            return unit.points[0].translations[idx];
        }
        return "";
    } else if (CURRENT_BOOK === 'essential') {
        const unit = window.CHUNILMUN_ESSENTIAL_DATA.chapters.flatMap(c => c.units).find(u => u.id === unitId);
        if (unit && unit.points && unit.points[0] && unit.points[0].translations && unit.points[0].translations[idx]) {
            return unit.points[0].translations[idx];
        }
        return "";
    } else if (CURRENT_BOOK === 'chunmunjang') {
        const unit = window.CHUNMUNJANG_DATA.chapters.flatMap(c => c.units).find(u => u.id === unitId);
        if (unit && unit.points && unit.points[0] && unit.points[0].translations && unit.points[0].translations[idx]) {
            return unit.points[0].translations[idx];
        }
        return "";
    }
    return (window.TRANSLATIONS && window.TRANSLATIONS[sentence]) || "";
}

function highlightOptions(text) {
    return text.replace(/\[(.*?)\/(.*?)\]/g, '<span class="q-options">[$1 / $2]</span>');
}

function highlightOptionsAsAnswer(text) {
    // Current workaround: Remove brackets [ ] but keep A / B.
    // Ideally we would show only the correct answer, but data is missing.
    return text.replace(/\[(.*?)\/(.*?)\]/g, '<span class="q-answer-highlight">$1 / $2</span>');
}

function renderTextbookView() {
    const container = document.getElementById('textbook-list');
    container.innerHTML = '';

    if (!ACTIVE_DATA) return;

    // Check for Chunilmun style (Basic OR Essential)
    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (isChunilmun) {
        // Render by Chapters (Accordion) for Chunilmun
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : ((CURRENT_BOOK === 'essential') ? window.CHUNILMUN_ESSENTIAL_DATA : window.CHUNMUNJANG_DATA);

        if (dataRoot && dataRoot.chapters) {
            dataRoot.chapters.forEach(chapter => {
                const chapterGroup = document.createElement('div');
                chapterGroup.className = 'chapter-group active open';

                // Add Chapter Bulk Print Buttons
                // Note: stopPropagation to prevent toggling accordion when clicking buttons
                const buttons = `
                    <div class="header-buttons" style="margin-right: 15px; display:flex; gap:5px;" onclick="event.stopPropagation()">
                        <button class="btn-sm" onclick="printGroup('${chapter.name}', 'TEST_ORIGINAL')">원문</button>
                        <button class="btn-sm" onclick="printGroup('${chapter.name}', 'ANSWER_ORIGINAL')">정답</button>
                        <button class="btn-sm" onclick="printGroup('${chapter.name}', 'TEST_PARAPHRASED')">변형</button>
                        <button class="btn-sm" onclick="printGroup('${chapter.name}', 'ANSWER_PARAPHRASED')">정답</button>
                        <button class="btn-sm" onclick="printVocabBulk('${chapter.name}')">전체단어</button>
                    </div>
                `;

                chapterGroup.innerHTML = `
                    <div class="chapter-header" onclick="toggleChapter(this)">
                        <div class="ch-title-box">
                            <span class="folder-icon">📂</span> <span>${chapter.name}</span>
                        </div>
                        ${buttons}
                        <span class="chevron">▼</span>
                    </div>
                    <div class="chapter-content active"></div>
                `;
                const chapterContent = chapterGroup.querySelector('.chapter-content');

                chapter.units.forEach(unit => {
                    // Decorate unit with chapter name for card subtext
                    unit.chapter_name = chapter.name;
                    const card = createUnitCard(unit, true);
                    chapterContent.appendChild(card);
                });

                container.appendChild(chapterGroup);
            });
        }
    } else if (CURRENT_BOOK === 'chunmunjang' && window.CHUNMUNJANG_DATA) {
        // Render by Units (Accordion) for Chunmunjang
        if (window.CHUNMUNJANG_DATA.chapters && window.CHUNMUNJANG_DATA.chapters[0]) {
            window.CHUNMUNJANG_DATA.chapters[0].units.forEach(unit => {
                const chapterGroup = document.createElement('div');
                chapterGroup.className = 'chapter-group active open';

                const buttons = `
                    <div class="header-buttons" style="margin-right: 15px; display:flex; gap:5px;" onclick="event.stopPropagation()">
                        <button class="btn-sm" onclick="printGroup('${unit.id}', 'TEST_ORIGINAL')">원문</button>
                        <button class="btn-sm" onclick="printGroup('${unit.id}', 'ANSWER_ORIGINAL')">정답</button>
                        <button class="btn-sm" onclick="printGroup('${unit.id}', 'TEST_PARAPHRASED')">변형</button>
                        <button class="btn-sm" onclick="printGroup('${unit.id}', 'ANSWER_PARAPHRASED')">정답</button>
                        <button class="btn-sm" onclick="printVocabBulk('${unit.id}')">전체단어</button>
                    </div>
                 `;

                chapterGroup.innerHTML = `
                    <div class="chapter-header" onclick="toggleChapter(this)">
                        <div class="ch-title-box">
                            <span class="folder-icon">📂</span> <span>${unit.name}</span>
                        </div>
                        ${buttons}
                        <span class="chevron">▼</span>
                    </div>
                    <div class="chapter-content active"></div>
                 `;
                const chapterContent = chapterGroup.querySelector('.chapter-content');

                unit.points.forEach(point => {
                    const card = createUnitCard({
                        id: unit.id,
                        pointId: point.id,
                        name: point.name,
                        subTitle: unit.name,
                        sentenceCount: point.sentences.length
                    }, false);
                    chapterContent.appendChild(card);
                });
                container.appendChild(chapterGroup);
            });
        }
    } else if (CURRENT_BOOK === 'start' && window.EXAM_DATA) {
        // Render by Units (Accordion) for Eobeopkkeut Start
        window.EXAM_DATA.forEach(unit => {
            const chapterGroup = document.createElement('div');
            chapterGroup.className = 'chapter-group active open';

            // Unit Bulk Print Buttons
            const buttons = `
                <div class="header-buttons" style="margin-right: 15px; display:flex; gap:5px;" onclick="event.stopPropagation()">
                    <button class="btn-sm" onclick="printGroup('${unit.id}', 'TEST_ORIGINAL')">원문</button>
                    <button class="btn-sm" onclick="printGroup('${unit.id}', 'ANSWER_ORIGINAL')">정답</button>
                    <button class="btn-sm" onclick="printGroup('${unit.id}', 'TEST_PARAPHRASED')">변형</button>
                    <button class="btn-sm" onclick="printGroup('${unit.id}', 'ANSWER_PARAPHRASED')">정답</button>
                    <button class="btn-sm" onclick="printVocabBulk('${unit.id}')">전체단어</button>
                </div>
            `;

            chapterGroup.innerHTML = `
                <div class="chapter-header" onclick="toggleChapter(this)">
                    <div class="ch-title-box">
                        <span class="folder-icon">📂</span> <span>${unit.name}</span>
                    </div>
                    ${buttons}
                    <span class="chevron">▼</span>
                </div>
                <div class="chapter-content active"></div>
            `;
            const chapterContent = chapterGroup.querySelector('.chapter-content');

            unit.points.forEach(point => {
                const card = createUnitCard({
                    id: unit.id,
                    pointId: point.id,
                    name: point.name,
                    subTitle: unit.name,
                    sentenceCount: point.sentences.length
                }, false);
                chapterContent.appendChild(card);
            });

            container.appendChild(chapterGroup);
        });
    }
}

function toggleChapter(header) {
    const group = header.parentElement;
    const content = header.nextElementSibling;
    group.classList.toggle('open');
    content.classList.toggle('active');
}

function createUnitCard(data, isChunilmun) {
    const card = document.createElement('div');
    card.className = 'point-card';
    card.style.display = 'flex';
    card.style.justifyContent = 'space-between';
    card.style.alignItems = 'center';
    card.style.padding = '15px 20px';

    const unitId = data.id;
    const pointId = isChunilmun ? '01' : data.pointId;

    const title = data.name;
    const subtext = isChunilmun
        ? `${data.chapter_name} . ${data.points[0].sentences.length} Sentences`
        : `${data.subTitle} • ${data.sentenceCount} Sentences`;

    const buttonsHtml = `
        <div style="display: flex; gap: 8px;">
            <button class="btn-print" onclick="printPoint('${unitId}', '${pointId}', 'TEST_ORIGINAL')">
                <span class="icon">📄</span> 원문
            </button>
            <button class="btn-print" style="color:#e53e3e; border-color:#e53e3e;" onclick="printPoint('${unitId}', '${pointId}', 'ANSWER_ORIGINAL')">
                <span class="icon">✅</span> 정답
            </button>
            <button class="btn-print" onclick="printPoint('${unitId}', '${pointId}', 'TEST_PARAPHRASED')">
                <span class="icon">📝</span> 변형
            </button>
            <button class="btn-print" style="color:#e53e3e; border-color:#e53e3e;" onclick="printPoint('${unitId}', '${pointId}', 'ANSWER_PARAPHRASED')">
                <span class="icon">✅</span> 정답
            </button>
            <button class="btn-print" style="color:#2b6cb0; border-color:#2b6cb0;" onclick="printVocabulary('${unitId}', '${pointId}')">
                <span class="icon">📖</span> 단어
            </button>
        </div>
    `;

    card.innerHTML = `
        <div class="point-info" style="flex: 1; min-width: 0; margin-right: 20px;">
            <h3 class="point-title" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${title}</h3>
            <span class="point-subtitle">${subtext}</span>
        </div>
        ${buttonsHtml}
    `;

    return card;
}

/* Printing Logic */

// Bulk Print Handler
function printGroup(groupId, type) {
    if (type === 'VOCAB_PARAPHRASED') {
        // Special handling for Vocab (needs aggregating vocab list)
        // Check book type
        let unitId = null;
        // For Start: groupId is unit.id
        // For Chunilmun: groupId is chapter.name (name based map?)
        // Wait, printVocabulary uses unitId.
        // If Chunilmun, we iterate Chapter -> Units.
        // If Start, we iterate Unit -> Points.

        // Actually printVocabulary is designed to filter by UnitId.
        // For Chunilmun, if I pass unitId=null, it prints EVERYTHING currently loaded in ACTIVE_DATA?
        // No, printVocabulary takes (unitId, pointId).
        // I need to refactor printVocabulary to accept a filter function or list of points.

        // Refactor: Pass null to printVocabulary and let it figure out what to print?
        // Or create new function printVocabularyGroup(groupId).

        printVocabBulk(groupId);
        return;
    }

    const printContainer = document.getElementById('print-container');
    const today = new Date().toLocaleDateString('ko-KR');

    // Aggregate Data
    let itemsToPrint = []; // {unit, point}

    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (isChunilmun) {
        // Find Chapter by Name
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        const chapter = dataRoot.chapters.find(c => c.name === groupId);
        if (chapter) {
            chapter.units.forEach(u => {
                u.points.forEach(p => {
                    itemsToPrint.push({ unit: u, point: p });
                });
            });
        }
    } else if (CURRENT_BOOK === 'chunmunjang') {
        if (window.CHUNMUNJANG_DATA.chapters[0]) {
            const unit = window.CHUNMUNJANG_DATA.chapters[0].units.find(u => u.id === groupId);
            if (unit) {
                unit.points.forEach(p => { itemsToPrint.push({ unit: unit, point: p }); });
            }
        }
    } else {
        // Start: Find Unit by ID
        const unit = window.EXAM_DATA.find(u => u.id === groupId);
        if (unit) {
            unit.points.forEach(p => {
                itemsToPrint.push({ unit: unit, point: p });
            });
        }
    }

    if (itemsToPrint.length === 0) return;

    // Render Logic (Concatenate html)
    let bookTitle = '어법끝 Start';
    if (CURRENT_BOOK === 'basic') bookTitle = '천일문 Basic';
    else if (CURRENT_BOOK === 'essential') bookTitle = '천일문 핵심';
    else if (CURRENT_BOOK === 'chunmunjang') bookTitle = '천문장 기본';

    let isAnswerKey = (type === 'ANSWER_ORIGINAL' || type === 'ANSWER_PARAPHRASED');
    let isOriginal = (type === 'TEST_ORIGINAL' || type === 'ANSWER_ORIGINAL');

    let titleText = isAnswerKey ? `${bookTitle} [${isOriginal ? '원문 ' : ''}정답지]` : bookTitle;
    if (isOriginal && !isAnswerKey) titleText += " [원문]";

    let html = `
        <div class="print-header">
            <div class="header-top">
                <img src="img/best_logo.png" class="print-logo" alt="Logo">
                <h1>${titleText}</h1>
            </div>
            <div class="print-info-main">
                <span><b>${isChunilmun ? groupId : itemsToPrint[0].unit.name}</b></span>
                <span>(Bulk Print)</span>
            </div>
             <div class="print-info">
                <span>Date: ${today}</span>
            </div>
        </div>
        <div class="content">
    `;

    let globalIdx = 1;

    itemsToPrint.forEach(item => {
        const { unit, point } = item;
        const sentList = isOriginal ? (point.original_sentences || []) : point.sentences;

        // Sub-header for each section
        html += `<h3 style="margin-top:20px; border-bottom:1px solid #ddd;">${unit.name} - ${point.name}</h3>`;

        sentList.forEach((sent, idx) => {
            if (!sent) return;

            let questionContent = sent;
            if (isAnswerKey) {
                if (!isOriginal) {
                    // Paraphrased Answer Logic
                    if (CURRENT_BOOK === 'start' && window.ANSWER_DATA && window.ANSWER_DATA[unit.id] && window.ANSWER_DATA[unit.id][point.id]) {
                        questionContent = window.ANSWER_DATA[unit.id][point.id][idx];
                    } else {
                        questionContent = highlightOptionsAsAnswer(sent);
                    }
                }
                // If Original Answer, just use text (since we lack data), maybe bold?
                // Sent is already text.
            } else {
                // Test Mode
                if (!isOriginal) questionContent = highlightOptions(sent);
            }

            let translation = "";
            if (isAnswerKey) {
                // Try to get translation
                if (isChunilmun && isOriginal && CURRENT_BOOK === 'basic') {
                    // Chunilmun Basic Original Answer
                    translation = (point.original_translations && point.original_translations[idx]) || (point.translations && point.translations[idx]) || "";
                } else if (CURRENT_BOOK === 'chunmunjang') {
                    if (isOriginal) {
                        translation = (point.original_translations && point.original_translations[idx]) || "";
                    } else {
                        translation = (point.translations && point.translations[idx]) || "";
                    }
                } else if (CURRENT_BOOK === 'start' && isOriginal) {
                    translation = (point.original_translations && point.original_translations[idx]) || "";
                } else if (!isOriginal) {
                    translation = getTranslation(sent, unit.id, idx);
                } else {
                    translation = "(번역 데이터 없음)";
                }
            }

            html += `
            <div class="print-question">
                <div class="q-text">
                    <span class="q-num">${globalIdx}.</span> ${questionContent}
                </div>
                ${isAnswerKey ? `<div class="q-answer">${translation}</div>` : `<div class="q-space"></div>`}
            </div>
            `;
            globalIdx++;
        });
    });

    html += `<div class="print-footer">${SELECTED_TEACHER || ""}</div></div>`;
    printContainer.innerHTML = html;
    setPrintOrientation('portrait');

    setTimeout(() => {
        window.print();
    }, 100);
}

function printPoint(unitId, pointId, type) {
    console.log('printPoint called:', unitId, pointId, type);
    const printContainer = document.getElementById('print-container');
    const today = new Date().toLocaleDateString('ko-KR');

    // Fetch Data
    let unit, point;
    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (CURRENT_BOOK === 'start') {
        unit = window.EXAM_DATA.find(u => u.id === unitId);
        if (unit) point = unit.points.find(p => p.id === pointId);
    } else if (CURRENT_BOOK === 'chunmunjang') {
        const u = window.CHUNMUNJANG_DATA.chapters[0].units.find(u => u.id === unitId);
        if (u) {
            unit = u;
            point = u.points.find(p => p.id === pointId);
        }
    } else {
        // Chunilmun
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        // find unit
        dataRoot.chapters.forEach(c => {
            const u = c.units.find(u => u.id === unitId);
            if (u) {
                unit = u;
                point = u.points[0]; // Chunilmun structure usually 1 point
            }
        });
    }

    if (!unit || !point) {
        console.error('printPoint Error: Unit or Point not found.', { unitId, pointId, unit, point });
        alert(`인쇄 오류: 데이터를 찾을 수 없습니다. (Unit: ${unitId}, Point: ${pointId})`);
        return;
    }

    let bookTitle = '어법끝 Start';
    if (CURRENT_BOOK === 'basic') bookTitle = '천일문 Basic';
    else if (CURRENT_BOOK === 'essential') bookTitle = '천일문 핵심';
    else if (CURRENT_BOOK === 'chunmunjang') bookTitle = '천문장 기본';

    let isAnswerKey = (type === 'ANSWER_ORIGINAL' || type === 'ANSWER_PARAPHRASED');
    let isOriginal = (type === 'TEST_ORIGINAL' || type === 'ANSWER_ORIGINAL');

    let titleText = isAnswerKey ? `${bookTitle} [${isOriginal ? '원문 ' : ''}정답지]` : bookTitle;
    if (isOriginal && !isAnswerKey) titleText += " [원문]";

    let html = `
        <div class="print-header">
            <div class="header-top">
                <img src="img/best_logo.png" class="print-logo" alt="Logo">
                <h1>${titleText}</h1>
            </div>
            <div class="print-info-main">
                <span><b>${unit.name}</b></span>
                <span>${(isChunilmun && unit.chapter_name) ? unit.chapter_name : ((point.name && point.name !== unit.name && !point.name.includes(unit.name)) ? point.name : '')}</span>
            </div>
             <div class="print-info">
                <span>Date: ${today}</span>
                ${isAnswerKey ? '' : '<span>Score: _______ / 100</span>'}
            </div>
            ${isAnswerKey ? '' : `
            <div class="print-info" style="margin-top:5px; border-top:1px dotted #ccc; padding-top:5px;">
                <span>Class: __________</span>
                <span>Name: __________</span>
            </div>`}
        </div>
        <div class="content">
    `;

    const sentList = isOriginal ? (point.original_sentences || []) : point.sentences;

    if (sentList.length === 0 && isOriginal) {
        html += "<p>원문 데이터가 없습니다.</p>";
    }

    sentList.forEach((sent, idx) => {
        let questionContent = sent;
        if (isAnswerKey) {
            if (!isOriginal) {
                if (CURRENT_BOOK === 'start' && window.ANSWER_DATA && window.ANSWER_DATA[unitId] && window.ANSWER_DATA[unitId][pointId]) {
                    questionContent = window.ANSWER_DATA[unitId][pointId][idx];
                } else {
                    questionContent = highlightOptionsAsAnswer(sent);
                }
            }
        } else {
            if (!isOriginal) questionContent = highlightOptions(sent);
        }

        // Translation Logic
        let translation = "";
        if (isAnswerKey) {
            if (isChunilmun && isOriginal && CURRENT_BOOK === 'basic') {
                translation = (point.original_translations && point.original_translations[idx]) || (point.translations && point.translations[idx]) || "";
            } else if (CURRENT_BOOK === 'chunmunjang') {
                if (isOriginal) {
                    translation = (point.original_translations && point.original_translations[idx]) || "";
                } else {
                    translation = (point.translations && point.translations[idx]) || "";
                }
            } else if (CURRENT_BOOK === 'start' && isOriginal) {
                translation = (point.original_translations && point.original_translations[idx]) || "";
            } else if (!isOriginal) {
                translation = getTranslation(sent, unit.id, idx);
            } else {
                translation = getTranslation(sent, unit.id, idx) || "(번역 데이터 없음)";
            }
        }

        html += `
        <div class="print-question">
            <div class="q-text">
                <span class="q-num">${idx + 1}.</span> ${questionContent}
            </div>
            ${isAnswerKey ? `<div class="q-answer">${translation}</div>` : `<div class="q-space"></div>`}
        </div>
        `;
    });

    html += `</div>`;
    printContainer.innerHTML = html;
    setPrintOrientation('portrait');

    setTimeout(() => {
        window.print();
    }, 100);
}


// Basic School/Exam context words to add to filtering
const EXTRA_SIMPLE_WORDS = [
    // Previously added words
    'class', 'grade', 'test', 'exam', 'question', 'answer', 'score', 'number', 'page',
    'group', 'team', 'member', 'lesson', 'unit', 'point', 'start', 'end', 'middle',
    'morning', 'afternoon', 'evening', 'night', 'week', 'month', 'year', 'date',
    'hour', 'minute', 'second', 'moment', 'past', 'present', 'future',
    'problem', 'solution', 'example', 'sample', 'reason', 'result', 'cause', 'effect',
    'fact', 'idea', 'opinion', 'view', 'mind', 'heart', 'head', 'hand', 'foot',
    'person', 'friend', 'family', 'parent', 'adult', 'kid', 'baby',
    'place', 'area', 'space', 'center', 'side', 'front', 'back', 'top', 'bottom',
    'way', 'path', 'road', 'street',
    'thing', 'object', 'stuff', 'matter',
    'kind', 'type', 'sort', 'part', 'piece', 'bit', 'lot',
    'name', 'word', 'sentence', 'text', 'line', 'list',
    'study', 'learn', 'teach', 'know', 'understand', 'ask', 'answer',
    'try', 'check', 'pick', 'choose', 'select',
    'happen', 'occur', 'exist', 'seem', 'appear',
    'need', 'want', 'hope', 'wish', 'like', 'love', 'hate',
    'feel', 'think', 'believe', 'guess', 'suppose',
    'say', 'tell', 'speak', 'talk', 'hear', 'listen',
    'look', 'watch', 'see', 'show',
    'go', 'come', 'leave', 'stay', 'move', 'stop', 'wait',
    'eat', 'drink', 'sleep', 'wake',
    'buy', 'sell', 'pay', 'cost',
    'win', 'lose', 'miss', 'fail',
    'high', 'low', 'deep', 'shallow', 'wide', 'narrow', 'long', 'short',
    'big', 'small', 'large', 'tiny', 'huge',
    'fast', 'slow', 'quick',
    'hot', 'cold', 'warm', 'cool',
    'new', 'old', 'young',
    'good', 'bad', 'great', 'fine', 'nice', 'poor', 'rich',
    'same', 'different', 'similar',
    'real', 'true', 'false',
    'easy', 'hard', 'difficult', 'simple',
    'sure', 'certain', 'possible', 'likely',
    'important', 'main', 'major', 'minor',

    // Aggressive additions based on user feedback & common high school basics
    'noise', 'busy', 'color', 'colors', 'known', 'report', 'taught', 'best', 'mouth', 'around',
    'free', 'drive', 'driven', 'hit', 'town', 'towns', 'find', 'found', 'dust', 'soft', 'goal', 'write', 'written', 'hotel',
    'speed', 'faster', 'gift', 'gifts', 'simply', 'enjoy', 'file', 'files', 'math',
    'human', 'humans', 'air', 'fly', 'flight', 'ground', 'fall', 'fell', 'fallen',
    'kill', 'dead', 'death', 'die', 'born', 'birth',
    'sit', 'sat', 'stand', 'stood', 'walk', 'run', 'ran', 'jump',
    'read', 'reading', 'book', 'books', 'paper', 'letter',
    'music', 'song', 'sing', 'sound', 'voice',
    'picture', 'draw', 'drawn', 'paint', 'art',
    'money', 'cash', 'pay', 'paid', 'price', 'cheap', 'expensive',
    'doctor', 'nurse', 'hospital', 'medicine', 'sick', 'ill', 'pain',
    'happy', 'sad', 'angry', 'afraid', 'scared', 'fear',
    'sun', 'moon', 'star', 'sky', 'earth', 'sea', 'ocean', 'river',
    'quit', 'skill',
    'tree', 'flower', 'grass', 'plant', 'animal', 'dog', 'cat', 'bird', 'fish',
    'body', 'eye', 'nose', 'ear', 'arm', 'leg', 'hair',
    'wear', 'dress', 'clothes', 'shoe', 'shoes',
    'food', 'eat', 'ate', 'eaten', 'drink', 'drank', 'drunk', 'water', 'milk', 'bread', 'rice',
    'house', 'home', 'building', 'build', 'built',
    'car', 'bus', 'train', 'plane', 'bike', 'ship', 'boat',
    'computer', 'phone', 'game', 'play', 'player',
    'sport', 'sports', 'ball', 'soccer', 'baseball',
    'king', 'queen', 'prince', 'princess',
    'love', 'hate', 'like', 'dislike',
    'start', 'begin', 'began', 'begun', 'finish', 'end',
    'open', 'close', 'shut',
    'cut', 'hit', 'hurt', 'break', 'broke', 'broken',
    'catch', 'caught', 'throw', 'threw', 'thrown',
    'send', 'sent', 'get', 'got', 'gotten', 'give', 'gave', 'given',
    'keep', 'kept', 'loose', 'lost',
    'meet', 'met', 'leave', 'left',
    'feel', 'felt', 'smell', 'taste', 'touch',
    'hear', 'heard', 'listen',
    'will', 'would', 'shall', 'should',
    'can', 'could', 'may', 'might',
    'must', 'have', 'has', 'had',
    'do', 'did', 'done',
    'use', 'used', 'using',
    'job', 'work', 'office', 'company',
    // Months and Days
    'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
    'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday',
    // Colors
    'red', 'blue', 'green', 'yellow', 'black', 'white', 'gray', 'grey', 'purple', 'orange', 'pink', 'brown',
    // Common Adjectives
    'clean', 'dirty', 'full', 'empty', 'hungry', 'thirsty', 'tired', 'busy', 'lazy',
    'smart', 'clever', 'wise', 'stupid', 'foolish',
    'brave', 'coward', 'honest', 'dishonest',
    'safe', 'dangerous', 'luck', 'lucky',
    'famous', 'popular',
    'ready', 'already', 'yet',
    'able', 'unable',
    'succes', 'successful', 'success',
    'nature', 'natural',
    'history', 'historical',
    'science', 'scientific',
    'culture', 'cultural',
    'society', 'social',
    // P.P / Past forms of basic verbs (already added some but reinforcing)
    'made', 'went', 'saw', 'came', 'took', 'told', 'knew', 'thought', 'found',
    'wanted', 'needed', 'asked', 'liked', 'lived', 'died', 'worked', 'played',
    'studied', 'learned', 'taught', 'bought', 'sold', 'paid', 'met', 'sent',
    'got', 'stood', 'sat', 'ran', 'read', 'wrote', 'spoke', 'heard', 'felt',
    'kept', 'left', 'held', 'brought', 'built', 'lost', 'won', 'spent',
    'broken', 'hidden', 'fallen', 'taken', 'given', 'seen', 'done', 'known',
    'written', 'spoken', 'eaten', 'driven', 'ridden', 'chosen',
    'shown', 'grown', 'thrown', 'flown', 'drawn', 'blown'
];

EXTRA_SIMPLE_WORDS.forEach(w => SIMPLE_WORDS.add(w));


function printVocabulary(unitId, pointId) {
    const printContainer = document.getElementById('print-container');
    printContainer.innerHTML = ''; // Request clear

    // 1. Prepare Data
    let pointsToPrint = [];

    let targetUnits = ACTIVE_DATA;
    if (unitId) {
        targetUnits = targetUnits.filter(u => u.id === unitId);
    }

    targetUnits.forEach(unit => {
        let targetPoints = unit.points;
        if (unitId && pointId) {
            targetPoints = targetPoints.filter(p => p.id === pointId);
        }

        targetPoints.forEach(point => {
            if (!point.vocab) return;

            const filteredVocab = [];
            point.vocab.forEach(v => {
                if (!isSimpleWord(v.word)) {
                    filteredVocab.push(v);
                }
            });

            if (filteredVocab.length > 0) {
                // If vocab list is still too long for one column, we could potentially slice it
                // But for now, user asked to filter aggressively.
                // Let's rely on the aggressive filtering above.
                pointsToPrint.push({
                    unitName: unit.name,
                    pointName: point.name,
                    vocab: filteredVocab
                });
            }
        });
    });

    if (pointsToPrint.length === 0) {
        alert("출력할 단어가 없습니다.");
        return;
    }

    // 2. Render HTML
    // Cover Page (Restored & Adapted for Landscape)
    let html = `
        <div class="cover-page-landscape">
            <div class="cover-content">
                <img src="img/best_logo.png" class="cover-logo" alt="Logo">
                <div class="cover-main-title">${CURRENT_BOOK === 'basic' ? '천일문 Basic' : (CURRENT_BOOK === 'essential' ? '천일문 핵심' : '어법끝 Start')}</div>
                <div class="cover-sub-title">변형단어</div>
                
                <div class="cover-info">
                    Class: ____________________ &nbsp;&nbsp;&nbsp;&nbsp; Name: ____________________
                </div>
            </div>
        </div>
    `;

    // Pages (2 Points per Page)
    for (let i = 0; i < pointsToPrint.length; i += 2) {
        const left = pointsToPrint[i];
        const right = pointsToPrint[i + 1]; // might be undefined

        // Prevent blank page after last page
        const isLast = (i + 2 >= pointsToPrint.length);
        const pageStyle = isLast ? 'page-break-after: auto; break-after: auto;' : '';

        html += `
            <div class="vocab-landscape-page" style="${pageStyle}">
                <!-- Left Column -->
                <div class="vocab-column">
                    <div class="vocab-header">
                        <div class="vocab-unit-name">${left.unitName}</div>
                        <div class="vocab-point-name-box">${left.pointName}</div>
                    </div>
                    <div class="vocab-list-grid">
                        ${renderVocabItems(left.vocab)}
                    </div>
                </div>

                <!-- Right Column (if exists) -->
                ${right ? `
                <div class="vocab-column">
                    <div class="vocab-header">
                        <div class="vocab-unit-name">${right.unitName}</div>
                        <div class="vocab-point-name-box">${right.pointName}</div>
                    </div>
                    <div class="vocab-list-grid">
                        ${renderVocabItems(right.vocab)}
                    </div>
                </div>
                ` : `<div class="vocab-column"></div>`}
            </div>
        `;
    }

    printContainer.innerHTML = html;
    setPrintOrientation('landscape');

    setTimeout(() => {
        window.print();
    }, 100);
}

function renderVocabItems(words) {
    return words.map(w => `
        <div class="vocab-item-landscape">
            <div class="vocab-word-cell">${w.word}</div>
            <div class="vocab-meaning-cell">${w.meaning}</div>
        </div>
    `).join('');
}

function setPrintOrientation(orientation) {
    const styleId = 'print-orientation-style';
    let style = document.getElementById(styleId);
    if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        document.head.appendChild(style);
    }
    style.innerHTML = `@media print { @page { size: A4 ${orientation}; margin: 10mm; } }`;
}

function printVocabBulk(groupId) {
    const printContainer = document.getElementById('print-container');
    printContainer.innerHTML = '';

    // 1. Prepare Data
    let pointsToPrint = [];

    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (isChunilmun) {
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;

        let chaptersToProcess = [];
        if (groupId) {
            const c = dataRoot.chapters.find(c => c.name === groupId);
            if (c) chaptersToProcess.push(c);
        } else {
            // Null groupId -> Process ALL
            chaptersToProcess = dataRoot.chapters;
        }

        chaptersToProcess.forEach(chapter => {
            chapter.units.forEach(u => {
                u.points.forEach(p => {
                    const filteredVocab = (p.vocab || []).filter(v => !isSimpleWord(v.word));
                    if (filteredVocab.length > 0) {
                        pointsToPrint.push({
                            // Pass Chapter Name too
                            chapterName: chapter.name,
                            unitName: u.name,
                            pointName: p.name,
                            vocab: filteredVocab
                        });
                    }
                });
            });
        });
    } else if (CURRENT_BOOK === 'chunmunjang') {
        // Chunmunjang: Unit based
        let unitsToProcess = [];
        const allUnits = window.CHUNMUNJANG_DATA.chapters[0] ? window.CHUNMUNJANG_DATA.chapters[0].units : [];
        if (groupId) {
            const u = allUnits.find(u => u.id === groupId);
            if (u) unitsToProcess.push(u);
        } else {
            unitsToProcess = allUnits;
        }

        unitsToProcess.forEach(unit => {
            unit.points.forEach(p => {
                const filteredVocab = (p.vocab || []).filter(v => !isSimpleWord(v.word));
                if (filteredVocab.length > 0) {
                    pointsToPrint.push({
                        unitName: unit.name,
                        pointName: p.name,
                        vocab: filteredVocab
                    });
                }
            });
        });
    } else {
        // Start Unit
        let unitsToProcess = [];
        if (groupId) {
            const u = window.EXAM_DATA.find(u => u.id === groupId);
            if (u) unitsToProcess.push(u);
        } else {
            unitsToProcess = window.EXAM_DATA;
        }

        unitsToProcess.forEach(unit => {
            unit.points.forEach(p => {
                const filteredVocab = (p.vocab || []).filter(v => !isSimpleWord(v.word));
                if (filteredVocab.length > 0) {
                    pointsToPrint.push({
                        // Start doesn't iterate Chapters here, but units
                        unitName: unit.name,
                        pointName: p.name,
                        vocab: filteredVocab
                    });
                }
            });
        });
    }

    if (pointsToPrint.length === 0) {
        alert("출력할 단어가 없습니다.");
        return;
    }

    // 2. Render HTML (Continuous Flow)
    let bookTitle = CURRENT_BOOK === 'basic' ? '천일문 Basic' : (CURRENT_BOOK === 'essential' ? '천일문 핵심' : (CURRENT_BOOK === 'chunmunjang' ? '천문장 기본' : '어법끝 Start'));

    let html = `
        <div class="cover-page-landscape">
            <div class="cover-content">
                <img src="img/best_logo.png" class="cover-logo" alt="Logo">
                <div class="cover-main-title">${bookTitle}</div>
                <div class="cover-sub-title">변형단어</div>
                <div class="cover-info">
                    Class: ____________________ &nbsp;&nbsp;&nbsp;&nbsp; Name: ____________________
                </div>
            </div>
        </div>
        <div class="vocab-bulk-container-unified">
    `;

    pointsToPrint.forEach(item => {
        let headerHtml = '';
        if (isChunilmun) {
            headerHtml = `
                <div class="v-line-1">${item.chapterName}</div>
                <div class="v-line-2">${item.unitName}</div>
            `;
        } else {
            headerHtml = `
                <div class="v-line-1">${item.unitName}</div>
                <div class="v-line-2">${item.pointName}</div>
            `;
        }

        html += `
            <div class="vocab-section-block">
                <div class="vocab-header-inline">
                    ${headerHtml}
                </div>
                <div class="vocab-list-inline">
                    ${renderVocabItems(item.vocab)}
                </div>
            </div>
        `;
    });

    html += `</div>`;

    // Inline Styles for Unified Layout
    const styleId = 'print-vocab-unified-style';
    let style = document.getElementById(styleId);
    if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        document.head.appendChild(style);
    }

    // Using 3 columns for Landscape
    style.innerHTML = `
        @media print {
            .vocab-bulk-container-unified {
                column-count: 4;
                column-gap: 15px;
                width: 100%;
                font-size: 9pt;
                column-fill: auto;
                height: auto;
                break-after: auto;
            }
            .vocab-section-block {
                break-inside: auto; 
                margin-bottom: 25px;
            }
            .vocab-section-block:last-child {
                margin-bottom: 0;
            }
            .vocab-header-inline {
                background-color: #eee;
                padding: 8px 10px;
                border-bottom: 1px solid #ccc;
                font-weight: bold;
                margin-bottom: 5px;
                break-after: avoid; 
                border-left: 4px solid #1a365d;
                line-height: 1.4;
            }
            .v-line-1 { font-size: 0.9em; color: #555; display:block; margin-bottom:2px; }
            .v-line-2 { font-size: 1.0em; color: #000; font-weight: 800; display:block; }
            
            .vocab-item-landscape {
                display: flex;
                justify-content: space-between;
                break-inside: avoid;
                border-bottom: 1px dotted #ddd;
                padding: 3px 0;
            }
            .vocab-word-cell { font-weight: bold; }
            .vocab-meaning-cell { text-align: right; }
        }
    `;

    printContainer.innerHTML = html;
    setPrintOrientation('landscape');


    setTimeout(() => {
        window.print();
    }, 100);
}

// Print All Textbook - supports all materials across entire textbook

function printGroup(groupId, type) {
    const printContainer = document.getElementById('print-container');
    const today = new Date().toLocaleDateString('ko-KR');

    let itemsToPrint = [];
    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (isChunilmun) {
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        // GroupId is Chapter Name
        const chapter = dataRoot.chapters.find(c => c.name === groupId);
        if (chapter) {
            chapter.units.forEach(u => {
                u.points.forEach(p => {
                    itemsToPrint.push({ unit: u, point: p });
                });
            });
        }
    } else if (CURRENT_BOOK === 'chunmunjang') {
        if (window.CHUNMUNJANG_DATA.chapters[0]) {
            const unit = window.CHUNMUNJANG_DATA.chapters[0].units.find(u => u.id === groupId);
            if (unit) {
                unit.points.forEach(p => {
                    itemsToPrint.push({ unit: unit, point: p });
                });
            }
        }
    } else {
        // Start
        const unit = window.EXAM_DATA.find(u => u.id === groupId);
        if (unit) {
            unit.points.forEach(p => {
                itemsToPrint.push({ unit: unit, point: p });
            });
        }
    }

    if (itemsToPrint.length === 0) {
        alert("출력할 데이터가 없습니다.");
        return;
    }

    let bookTitle = '어법끝 Start';
    if (CURRENT_BOOK === 'basic') bookTitle = '천일문 Basic';
    else if (CURRENT_BOOK === 'essential') bookTitle = '천일문 핵심';
    else if (CURRENT_BOOK === 'chunmunjang') bookTitle = '천문장 기본';

    let isAnswerKey = (type === 'ANSWER_ORIGINAL' || type === 'ANSWER_PARAPHRASED');
    let isOriginal = (type === 'TEST_ORIGINAL' || type === 'ANSWER_ORIGINAL');

    let titleText = isAnswerKey ? `${bookTitle} [${isOriginal ? '원문 ' : ''}정답지]` : bookTitle;
    if (isOriginal && !isAnswerKey) titleText += " [원문]";

    // Determine Main Group Title
    let mainGroupTitle = "";
    if (isChunilmun) {
        mainGroupTitle = groupId; // Chapter Name
    } else {
        // Start or Chunmunjang -> Unit Name
        // We need to find the unit name.
        if (itemsToPrint.length > 0) mainGroupTitle = itemsToPrint[0].unit.name;
    }

    // Render Logic (Shared with printAllTextbook logic simplified)
    let html = `
        <div class="print-header">
            <div class="header-top">
                <img src="img/best_logo.png" class="print-logo" alt="Logo">
                <h1>${titleText}</h1>
            </div>
             <div class="print-info-main">
                <span><b>${mainGroupTitle}</b></span>
             </div>
             <div class="print-info">
                <span>Date: ${today}</span>
                ${isAnswerKey ? '' : '<span>Score: _______ / 100</span>'}
            </div>
        </div>
        <div class="content">
    `;

    itemsToPrint.forEach(({ unit, point }, globalIdx) => {
        // Header for Unit/Point Distinction
        // Only print header if separating groups? No, continuous flow usually.
        // But maybe useful to show Unit Name if it changes?
        // For Group Print (Unit Print), Unit Name is same.
        // For Chapter Print, Unit Name varies.

        const unitName = unit.name;
        const pointName = point.name;
        const showPointName = (pointName && pointName !== unitName && !pointName.includes(unitName));

        html += `
         <div class="group-header" style="margin-top:20px; margin-bottom:10px; border-bottom:1px solid #ddd;">
            <h3 style="margin:5px 0;">${unitName} ${showPointName ? ' - ' + pointName : ''}</h3>
         </div>
         `;

        const sentList = isOriginal ? (point.original_sentences || []) : point.sentences;

        sentList.forEach((sent, idx) => {
            let questionContent = sent;
            if (isAnswerKey) {
                if (!isOriginal) {
                    if (CURRENT_BOOK === 'start' && window.ANSWER_DATA && window.ANSWER_DATA[unit.id] && window.ANSWER_DATA[unit.id][point.id]) {
                        questionContent = window.ANSWER_DATA[unit.id][point.id][idx];
                    } else {
                        questionContent = highlightOptionsAsAnswer(sent);
                    }
                }
            } else {
                if (!isOriginal) questionContent = highlightOptions(sent);
            }

            // Translation
            let translation = "";
            if (isAnswerKey) {
                if (isChunilmun && isOriginal && CURRENT_BOOK === 'basic') {
                    // Chunilmun Basic
                    translation = (point.original_translations && point.original_translations[idx]) || (point.translations && point.translations[idx]) || "";
                } else if (CURRENT_BOOK === 'chunmunjang') {
                    if (isOriginal) {
                        translation = (point.original_translations && point.original_translations[idx]) || "";
                    } else {
                        translation = (point.translations && point.translations[idx]) || "";
                    }
                } else if (CURRENT_BOOK === 'start' && isOriginal) {
                    translation = (point.original_translations && point.original_translations[idx]) || "";
                } else if (!isOriginal) {
                    translation = getTranslation(sent, unit.id, idx);
                } else {
                    translation = getTranslation(sent, unit.id, idx) || "(번역 데이터 없음)";
                }
            }

            html += `
            <div class="print-question">
                <div class="q-text">
                    <span class="q-num">${idx + 1}.</span> ${questionContent}
                </div>
                ${isAnswerKey ? `<div class="q-answer">${translation}</div>` : `<div class="q-space"></div>`}
            </div>
            `;
        });
    });

    html += `</div>`;
    printContainer.innerHTML = html;
    setPrintOrientation('portrait');

    setTimeout(() => {
        window.print();
    }, 100);
}

// Print All Textbook - supports all materials across entire textbook
function printAllTextbook(type) {
    const printContainer = document.getElementById('print-container');
    const today = new Date().toLocaleDateString('ko-KR');

    // Aggregate ALL Data from current book
    let itemsToPrint = []; // {unit, point}

    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (isChunilmun) {
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        // Iterate ALL chapters and units
        dataRoot.chapters.forEach(chapter => {
            chapter.units.forEach(u => {
                u.points.forEach(p => {
                    itemsToPrint.push({ unit: u, point: p });
                });
            });
        });
    } else if (CURRENT_BOOK === 'chunmunjang') {
        if (window.CHUNMUNJANG_DATA.chapters[0]) {
            window.CHUNMUNJANG_DATA.chapters[0].units.forEach(unit => {
                unit.points.forEach(p => {
                    itemsToPrint.push({ unit: unit, point: p });
                });
            });
        }
    } else {
        // Start: Iterate ALL units
        window.EXAM_DATA.forEach(unit => {
            unit.points.forEach(p => {
                itemsToPrint.push({ unit: unit, point: p });
            });
        });
    }

    if (itemsToPrint.length === 0) {
        alert('출력할 데이터가 없습니다.');
        return;
    }

    // Render Logic (Same as printGroup)
    let bookTitle = '어법끝 Start';
    if (CURRENT_BOOK === 'basic') bookTitle = '천일문 Basic';
    else if (CURRENT_BOOK === 'essential') bookTitle = '천일문 핵심';
    else if (CURRENT_BOOK === 'chunmunjang') bookTitle = '천문장 기본';

    let isAnswerKey = (type === 'ANSWER_ORIGINAL' || type === 'ANSWER_PARAPHRASED');
    let isOriginal = (type === 'TEST_ORIGINAL' || type === 'ANSWER_ORIGINAL');

    let titleText = isAnswerKey ? `${bookTitle} [${isOriginal ? '원문 ' : ''}정답지]` : bookTitle;
    if (isOriginal && !isAnswerKey) titleText += " [원문]";

    let html = `
        <div class="print-header">
            <div class="header-top">
                <img src="img/best_logo.png" class="print-logo" alt="Logo">
                <h1>${titleText}</h1>
            </div>
            <div class="print-info-main">
                <span><b>전체 교재</b></span>
            </div>
             <div class="print-info">
                <span>Date: ${today}</span>
                ${isAnswerKey ? '' : '<span>Score: _______ / 100</span>'}
            </div>
            ${isAnswerKey ? '' : `
            <div class="print-info" style="margin-top:5px; border-top:1px dotted #ccc; padding-top:5px;">
                <span>Class: __________</span>
                <span>Name: __________</span>
            </div>`}
        </div>
    `;

    // Render all items
    itemsToPrint.forEach(({ unit, point }, globalIdx) => {
        const unitId = unit.id;
        const pointId = point.id;

        // Add section header for each point
        const showPointName = (point.name && point.name !== unit.name && !point.name.includes(unit.name));
        html += `
            <div class="print-section-header">
                <strong>${unit.name}</strong> ${showPointName ? ' - ' + point.name : ''}
            </div>
        `;

        const sentList = isOriginal ? (point.original_sentences || []) : point.sentences;

        if (sentList.length === 0 && isOriginal) {
            html += "<p>원문 데이터가 없습니다.</p>";
        }

        sentList.forEach((sent, idx) => {
            let questionContent = sent;
            if (isAnswerKey) {
                if (!isOriginal) {
                    if (CURRENT_BOOK === 'start' && window.ANSWER_DATA && window.ANSWER_DATA[unitId] && window.ANSWER_DATA[unitId][pointId]) {
                        questionContent = window.ANSWER_DATA[unitId][pointId][idx];
                    } else {
                        questionContent = highlightOptionsAsAnswer(sent);
                    }
                }
            } else {
                if (!isOriginal) questionContent = highlightOptions(sent);
            }

            // Translation Logic
            let translation = "";
            if (isAnswerKey) {
                if (isChunilmun && isOriginal && CURRENT_BOOK === 'basic') {
                    translation = (point.translations && point.translations[idx]) || "";
                } else if (CURRENT_BOOK === 'chunmunjang') {
                    if (isOriginal) {
                        translation = (point.original_translations && point.original_translations[idx]) || "";
                    } else {
                        translation = (point.translations && point.translations[idx]) || "";
                    }
                } else if (CURRENT_BOOK === 'start' && isOriginal) {
                    translation = (point.original_translations && point.original_translations[idx]) || "";
                } else if (!isOriginal) {
                    translation = getTranslation(sent, unit.id, idx);
                } else {
                    translation = getTranslation(sent, unit.id, idx) || "(번역 데이터 없음)";
                }
            }

            html += `
            <div class="print-question">
                <div class="q-text">
                    <span class="q-num">${idx + 1}.</span> ${questionContent}
                </div>
                ${isAnswerKey ? `<div class="q-answer">${translation}</div>` : `<div class="q-space"></div>`}
            </div>
            `;
        });
    });

    html += `</div>`;
    printContainer.innerHTML = html;
    setPrintOrientation('portrait');

    setTimeout(() => {
        window.print();
    }, 100);
}

/* Teacher Logic Removed */

/* Selective Print Mode */
let SELECT_MODE_ACTIVE = false;
let SELECTED_ITEMS = new Set(); // Stores "unitId:pointId" for Start, "unitId" for Chunilmun

/* Sentence Selection Mode */
let SENTENCE_MODE_ACTIVE = false;
let SELECTED_SENTENCES = new Map(); // Map of "unitId:pointId:sentIdx" -> {unit, point, sentIdx, sentence}
let SENTENCE_VIEW_MODE = 'paraphrased'; // 'original' or 'paraphrased'

function setSentenceViewMode(mode) {
    SENTENCE_VIEW_MODE = mode;
    // Refresh the view while preserving selections
    showSentenceSelectionView();
}

function toggleSelectMode() {
    // Turn off sentence mode if active
    if (SENTENCE_MODE_ACTIVE) {
        toggleSentenceMode();
    }

    SELECT_MODE_ACTIVE = !SELECT_MODE_ACTIVE;
    const toggleBtn = document.getElementById('toggle-select-mode');
    const selectCount = document.getElementById('select-count');
    const selectPrintButtons = document.getElementById('select-print-buttons');

    if (SELECT_MODE_ACTIVE) {
        toggleBtn.style.background = '#dc2626';
        toggleBtn.innerHTML = '<span class="icon">✖️</span> Unit/Point 종료';
        selectCount.style.display = 'inline';
        selectPrintButtons.style.display = 'flex';
        SELECTED_ITEMS.clear();
        updateSelectCount();
        addCheckboxesToCards();
    } else {
        toggleBtn.style.background = '#059669';
        toggleBtn.innerHTML = '<span class="icon">☑️</span> Unit/Point 선택';
        selectCount.style.display = 'none';
        selectPrintButtons.style.display = 'none';
        removeCheckboxesFromCards();
    }
}

function toggleSentenceMode() {
    // Turn off unit/point mode if active
    if (SELECT_MODE_ACTIVE) {
        toggleSelectMode();
    }

    SENTENCE_MODE_ACTIVE = !SENTENCE_MODE_ACTIVE;
    const toggleBtn = document.getElementById('toggle-sentence-mode');
    const sentenceCount = document.getElementById('sentence-count');
    const sentencePrintButtons = document.getElementById('sentence-print-buttons');

    if (SENTENCE_MODE_ACTIVE) {
        toggleBtn.style.background = '#dc2626';
        toggleBtn.innerHTML = '<span class="icon">✖️</span> 문장 선택 종료';
        sentenceCount.style.display = 'inline';
        sentencePrintButtons.style.display = 'flex';
        SELECTED_SENTENCES.clear();
        updateSentenceCount();
        showSentenceSelectionView();
    } else {
        toggleBtn.style.background = '#7c3aed';
        toggleBtn.innerHTML = '<span class="icon">📝</span> 문장 선택';
        sentenceCount.style.display = 'none';
        sentencePrintButtons.style.display = 'none';
        hideSentenceSelectionView();
    }
}

function showSentenceSelectionView() {
    const container = document.getElementById('textbook-list');
    container.innerHTML = '';

    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    // Build sentence list from all data
    let allSentences = [];

    if (isChunilmun) {
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        dataRoot.chapters.forEach(chapter => {
            chapter.units.forEach(unit => {
                unit.points.forEach(point => {
                    (point.sentences || []).forEach((sent, idx) => {
                        allSentences.push({
                            unit: unit,
                            point: point,
                            sentIdx: idx,
                            sentence: sent,
                            key: `${unit.id}:${point.id}:${idx}`
                        });
                    });
                });
            });
        });
    } else if (CURRENT_BOOK === 'chunmunjang') {
        if (window.CHUNMUNJANG_DATA.chapters[0]) {
            window.CHUNMUNJANG_DATA.chapters[0].units.forEach(unit => {
                unit.points.forEach(point => {
                    (point.sentences || []).forEach((sent, idx) => {
                        allSentences.push({
                            unit: unit,
                            point: point,
                            sentIdx: idx,
                            sentence: sent,
                            key: `${unit.id}:${point.id}:${idx}`
                        });
                    });
                });
            });
        }
    } else {
        window.EXAM_DATA.forEach(unit => {
            unit.points.forEach(point => {
                (point.sentences || []).forEach((sent, idx) => {
                    allSentences.push({
                        unit: unit,
                        point: point,
                        sentIdx: idx,
                        sentence: sent,
                        key: `${unit.id}:${point.id}:${idx}`
                    });
                });
            });
        });
    }

    // Create sentence selection UI
    const wrapper = document.createElement('div');
    wrapper.className = 'sentence-selection-wrapper';
    wrapper.style.cssText = 'padding:15px; background:#f5f3ff; border-radius:8px; border:2px solid #7c3aed;';

    // Select All / Deselect All buttons
    const controlBar = document.createElement('div');
    controlBar.style.cssText = 'margin-bottom:15px; display:flex; gap:10px;';
    controlBar.innerHTML = `
        <button class="btn-sm" onclick="selectAllSentences()">전체 선택</button>
        <button class="btn-sm" onclick="deselectAllSentences()">전체 해제</button>
        <span style="margin-left:auto; color:#64748b;">총 ${allSentences.length}개 문장</span>
    `;
    wrapper.appendChild(controlBar);

    // View Mode Toggle
    const viewToggleBar = document.createElement('div');
    viewToggleBar.style.cssText = 'margin-bottom:15px; display:flex; gap:10px; align-items:center;';
    viewToggleBar.innerHTML = `
        <span style="font-weight:600; color:#475569;">보기:</span>
        <button id="view-original-btn" class="btn-sm" onclick="setSentenceViewMode('original')" style="${SENTENCE_VIEW_MODE === 'original' ? 'background:#7c3aed; color:#fff;' : ''}">원문</button>
        <button id="view-paraphrased-btn" class="btn-sm" onclick="setSentenceViewMode('paraphrased')" style="${SENTENCE_VIEW_MODE === 'paraphrased' ? 'background:#7c3aed; color:#fff;' : ''}">변형</button>
    `;
    wrapper.appendChild(viewToggleBar);

    // Group sentences by Unit/Point
    let currentGroup = null;
    let groupDiv = null;

    allSentences.forEach((item, globalIdx) => {
        const groupKey = `${item.unit.id}:${item.point.id}`;

        if (currentGroup !== groupKey) {
            currentGroup = groupKey;
            groupDiv = document.createElement('div');
            groupDiv.className = 'sentence-group';
            groupDiv.style.cssText = 'margin-bottom:20px; background:#fff; border-radius:6px; padding:10px; border:1px solid #e2e8f0;';

            const groupHeader = document.createElement('div');
            groupHeader.style.cssText = 'font-weight:600; color:#7c3aed; margin-bottom:10px; border-bottom:1px solid #e2e8f0; padding-bottom:5px;';
            groupHeader.textContent = `${item.unit.name} - ${item.point.name}`;
            groupDiv.appendChild(groupHeader);

            wrapper.appendChild(groupDiv);
        }

        const sentenceRow = document.createElement('div');
        sentenceRow.className = 'sentence-row';
        sentenceRow.style.cssText = 'display:flex; align-items:flex-start; gap:10px; padding:8px 0; border-bottom:1px dotted #e2e8f0;';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'sentence-checkbox';
        checkbox.dataset.key = item.key;
        checkbox.style.cssText = 'width:18px; height:18px; cursor:pointer; margin-top:3px;';

        // Restore checked state if previously selected
        if (SELECTED_SENTENCES.has(item.key)) {
            checkbox.checked = true;
        }

        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                SELECTED_SENTENCES.set(item.key, item);
            } else {
                SELECTED_SENTENCES.delete(item.key);
            }
            updateSentenceCount();
        });

        const sentenceText = document.createElement('div');
        sentenceText.style.cssText = 'flex:1; font-size:0.95em; line-height:1.5;';

        // Display based on view mode
        let displayText = '';
        if (SENTENCE_VIEW_MODE === 'original') {
            const origSentences = item.point.original_sentences;
            if (origSentences && origSentences[item.sentIdx]) {
                displayText = origSentences[item.sentIdx];
            } else {
                // Return fallback with visual indicator if no original data
                displayText = `<span style="color:#ef4444; font-style:italic;">(원문 데이터 없음)</span>`;
            }
        } else {
            displayText = highlightOptions(item.sentence);
        }
        sentenceText.innerHTML = `<span style="color:#7c3aed; font-weight:600;">${item.sentIdx + 1}.</span> ${displayText}`;

        sentenceRow.appendChild(checkbox);
        sentenceRow.appendChild(sentenceText);
        groupDiv.appendChild(sentenceRow);
    });

    // Ensure buttons reflect current state
    const originalBtn = document.getElementById('view-original-btn');
    const paraphrasedBtn = document.getElementById('view-paraphrased-btn');
    if (originalBtn && paraphrasedBtn) {
        if (SENTENCE_VIEW_MODE === 'original') {
            originalBtn.style.background = '#7c3aed';
            originalBtn.style.color = '#fff';
            paraphrasedBtn.style.background = '';
            paraphrasedBtn.style.color = '';
        } else {
            originalBtn.style.background = '';
            originalBtn.style.color = '';
            paraphrasedBtn.style.background = '#7c3aed';
            paraphrasedBtn.style.color = '#fff';
        }
    }

    container.appendChild(wrapper);
}

function hideSentenceSelectionView() {
    // Re-render original textbook view
    renderTextbookView();
}

function selectAllSentences() {
    document.querySelectorAll('.sentence-checkbox').forEach(cb => {
        cb.checked = true;
        cb.dispatchEvent(new Event('change'));
    });
}

function deselectAllSentences() {
    document.querySelectorAll('.sentence-checkbox').forEach(cb => {
        cb.checked = false;
        cb.dispatchEvent(new Event('change'));
    });
}

function updateSentenceCount() {
    const countEl = document.getElementById('sentence-count');
    if (countEl) {
        countEl.querySelector('strong').textContent = SELECTED_SENTENCES.size;
    }
}

function printSelectedSentences(type) {
    if (SELECTED_SENTENCES.size === 0) {
        alert('인쇄할 문장을 선택해주세요.');
        return;
    }

    // Handle vocabulary separately
    if (type === 'VOCAB') {
        printSelectedSentencesVocab();
        return;
    }

    const printContainer = document.getElementById('print-container');
    const today = new Date().toLocaleDateString('ko-KR');

    const isOriginal = (type === 'TEST_ORIGINAL' || type === 'ANSWER_ORIGINAL');
    const isAnswerKey = (type === 'ANSWER' || type === 'ANSWER_ORIGINAL');

    let bookTitle = '어법끝 Start';
    if (CURRENT_BOOK === 'basic') bookTitle = '천일문 Basic';
    else if (CURRENT_BOOK === 'essential') bookTitle = '천일문 핵심';

    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    let titleText = bookTitle;
    if (isOriginal) titleText += " [원문]";
    if (isAnswerKey) titleText = `${bookTitle} [${isOriginal ? '원문 ' : ''}정답지]`;

    let html = `
        <div class="print-header">
            <div class="header-top">
                <img src="img/best_logo.png" class="print-logo" alt="Logo">
                <h1>${titleText}</h1>
            </div>
            <div class="print-info-main">
                <span><b>문장 선택 인쇄 (${SELECTED_SENTENCES.size}개 문장)</b></span>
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

    // Sort sentences by their original order
    const sortedSentences = Array.from(SELECTED_SENTENCES.values()).sort((a, b) => {
        if (a.unit.id !== b.unit.id) return a.unit.id.localeCompare(b.unit.id);
        if (a.point.id !== b.point.id) return a.point.id.localeCompare(b.point.id);
        return a.sentIdx - b.sentIdx;
    });

    sortedSentences.forEach((item, printIdx) => {
        const { unit, point, sentIdx, sentence } = item;
        const unitId = unit.id;
        const pointId = point.id;

        let questionContent = '';

        if (isOriginal) {
            // Use original sentences
            const origSentences = point.original_sentences || [];
            questionContent = origSentences[sentIdx] || "(원문 데이터 없음)";
        } else {
            // Use paraphrased sentences
            questionContent = sentence;
            if (isAnswerKey) {
                if (CURRENT_BOOK === 'start' && window.ANSWER_DATA && window.ANSWER_DATA[unitId] && window.ANSWER_DATA[unitId][pointId]) {
                    questionContent = window.ANSWER_DATA[unitId][pointId][sentIdx];
                } else {
                    questionContent = highlightOptionsAsAnswer(sentence);
                }
            } else {
                questionContent = highlightOptions(sentence);
            }
        }

        let translation = "";
        if (isAnswerKey) {
            if (isOriginal) {
                // Original answer - use original translations
                if (CURRENT_BOOK === 'start') {
                    translation = (point.original_translations && point.original_translations[sentIdx]) || "";
                } else if (isChunilmun && CURRENT_BOOK === 'basic') {
                    translation = (point.original_translations && point.original_translations[sentIdx]) || (point.translations && point.translations[sentIdx]) || "";
                } else if (CURRENT_BOOK === 'chunmunjang') {
                    translation = (point.original_translations && point.original_translations[sentIdx]) || "";
                }
            } else {
                // Paraphrased answer
                if (isChunilmun && CURRENT_BOOK === 'basic') {
                    translation = (point.translations && point.translations[sentIdx]) || "";
                } else if (CURRENT_BOOK === 'start') {
                    translation = getTranslation(sentence, unit.id, sentIdx);
                } else if (CURRENT_BOOK === 'chunmunjang') {
                    // Use app.js getTranslation or point logic
                    // getTranslation works for chunmunjang
                    translation = getTranslation(sentence, unit.id, sentIdx);
                } else {
                    translation = getTranslation(sentence, unit.id, sentIdx) || "(번역 데이터 없음)";
                }
            }
        }

        html += `
        <div class="print-question">
            <div class="q-text">
                <span class="q-num">${printIdx + 1}.</span> ${questionContent}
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

function printSelectedSentencesVocab() {
    const printContainer = document.getElementById('print-container');
    printContainer.innerHTML = '';

    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential' || CURRENT_BOOK === 'chunmunjang');

    // Collect vocab from selected sentences' points
    let vocabMap = new Map(); // pointKey -> {unitName, pointName, vocab[]}

    const sortedSentences = Array.from(SELECTED_SENTENCES.values()).sort((a, b) => {
        if (a.unit.id !== b.unit.id) return a.unit.id.localeCompare(b.unit.id);
        if (a.point.id !== b.point.id) return a.point.id.localeCompare(b.point.id);
        return a.sentIdx - b.sentIdx;
    });

    sortedSentences.forEach(item => {
        const pointKey = `${item.unit.id}:${item.point.id}`;
        if (!vocabMap.has(pointKey)) {
            const filteredVocab = (item.point.vocab || []).filter(v => !isSimpleWord(v.word));
            if (filteredVocab.length > 0) {
                vocabMap.set(pointKey, {
                    unitName: item.unit.name,
                    pointName: item.point.name,
                    vocab: filteredVocab
                });
            }
        }
    });

    if (vocabMap.size === 0) {
        alert("출력할 단어가 없습니다.");
        return;
    }

    let bookTitle = CURRENT_BOOK === 'basic' ? '천일문 Basic' : (CURRENT_BOOK === 'essential' ? '천일문 핵심' : '어법끝 Start');

    let html = `
        <div class="cover-page-landscape">
            <div class="cover-content">
                <img src="img/best_logo.png" class="cover-logo" alt="Logo">
                <div class="cover-main-title">${bookTitle}</div>
                <div class="cover-sub-title">변형단어 (문장 선택)</div>
                <div class="cover-info">
                    Class: ____________________ &nbsp;&nbsp;&nbsp;&nbsp; Name: ____________________
                </div>
            </div>
        </div>
        <div class="vocab-bulk-container-unified">
    `;

    vocabMap.forEach((item, pointKey) => {
        html += `
            <div class="vocab-section-block">
                <div class="vocab-header-inline">
                    <div class="v-line-1">${item.unitName}</div>
                    <div class="v-line-2">${item.pointName}</div>
                </div>
                <div class="vocab-list-inline">
                    ${renderVocabItems(item.vocab)}
                </div>
            </div>
        `;
    });

    html += `</div>`;

    const styleId = 'print-vocab-unified-style';
    let style = document.getElementById(styleId);
    if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        document.head.appendChild(style);
    }

    style.innerHTML = `
        @media print {
            .vocab-bulk-container-unified {
                column-count: 4;
                column-gap: 15px;
                width: 100%;
                font-size: 9pt;
            }
            .vocab-section-block {
                break-inside: auto; 
                margin-bottom: 25px;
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

function addCheckboxesToCards() {
    const cards = document.querySelectorAll('.point-card');
    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    cards.forEach(card => {
        if (card.querySelector('.select-checkbox')) return; // Already has checkbox

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'select-checkbox';
        checkbox.style.cssText = 'width:20px; height:20px; cursor:pointer; margin-right:15px;';

        // Extract IDs from card's print buttons
        const printBtn = card.querySelector('[onclick*="printPoint"]');
        if (printBtn) {
            const onclickAttr = printBtn.getAttribute('onclick');
            const matches = onclickAttr.match(/printPoint\('([^']+)',\s*'([^']+)'/);
            if (matches) {
                const unitId = matches[1];
                const pointId = matches[2];
                const itemKey = isChunilmun ? unitId : `${unitId}:${pointId}`;

                checkbox.addEventListener('change', (e) => {
                    if (e.target.checked) {
                        SELECTED_ITEMS.add(itemKey);
                    } else {
                        SELECTED_ITEMS.delete(itemKey);
                    }
                    updateSelectCount();
                });

                card.insertBefore(checkbox, card.firstChild);
            }
        }
    });
}

function removeCheckboxesFromCards() {
    document.querySelectorAll('.select-checkbox').forEach(cb => cb.remove());
}

function updateSelectCount() {
    const countEl = document.getElementById('select-count');
    if (countEl) {
        countEl.querySelector('strong').textContent = SELECTED_ITEMS.size;
    }
}

function printSelected(type) {
    if (SELECTED_ITEMS.size === 0) {
        alert('인쇄할 항목을 선택해주세요.');
        return;
    }

    if (type === 'VOCAB_PARAPHRASED') {
        printSelectedVocab();
        return;
    }

    const printContainer = document.getElementById('print-container');
    const today = new Date().toLocaleDateString('ko-KR');

    // Collect selected items
    let itemsToPrint = [];
    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential');

    if (isChunilmun) {
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        // For Chunilmun: selected items are unitIds
        SELECTED_ITEMS.forEach(unitId => {
            dataRoot.chapters.forEach(chapter => {
                const unit = chapter.units.find(u => u.id === unitId);
                if (unit) {
                    unit.points.forEach(p => {
                        itemsToPrint.push({ unit: unit, point: p });
                    });
                }
            });
        });
    } else if (CURRENT_BOOK === 'chunmunjang') {
        SELECTED_ITEMS.forEach(itemKey => {
            const [unitId, pointId] = itemKey.split(':');
            const unit = window.CHUNMUNJANG_DATA.chapters[0].units.find(u => u.id === unitId);
            if (unit) {
                const point = unit.points.find(p => p.id === pointId);
                if (point) {
                    itemsToPrint.push({ unit: unit, point: point });
                }
            }
        });
    } else {
        // For Start: selected items are "unitId:pointId"
        SELECTED_ITEMS.forEach(itemKey => {
            const [unitId, pointId] = itemKey.split(':');
            const unit = window.EXAM_DATA.find(u => u.id === unitId);
            if (unit) {
                const point = unit.points.find(p => p.id === pointId);
                if (point) {
                    itemsToPrint.push({ unit: unit, point: point });
                }
            }
        });
    }

    if (itemsToPrint.length === 0) return;

    // Use same rendering logic as printAllTextbook
    let bookTitle = '어법끝 Start';
    if (CURRENT_BOOK === 'basic') bookTitle = '천일문 Basic';
    else if (CURRENT_BOOK === 'essential') bookTitle = '천일문 핵심';
    else if (CURRENT_BOOK === 'chunmunjang') bookTitle = '천문장 기본';

    let isAnswerKey = (type === 'ANSWER_ORIGINAL' || type === 'ANSWER_PARAPHRASED');
    let isOriginal = (type === 'TEST_ORIGINAL' || type === 'ANSWER_ORIGINAL');

    let titleText = isAnswerKey ? `${bookTitle} [${isOriginal ? '원문 ' : ''}정답지]` : bookTitle;
    if (isOriginal && !isAnswerKey) titleText += " [원문]";

    // Calculate Header Title (Unit List)
    const unitNamesSet = new Set();
    itemsToPrint.forEach(it => {
        let n = it.unit.name;
        let m = n.match(/Unit\.?\s*\d+/i);
        if (m) unitNamesSet.add(m[0].replace('.', ''));
        else unitNamesSet.add(n.split(' ').slice(0, 2).join(' '));
    });
    const headerTitleStr = Array.from(unitNamesSet).join(' / ');

    let html = `
        <div class="print-header">
            <div class="header-top">
                <img src="img/best_logo.png" class="print-logo" alt="Logo">
                <h1>${titleText}</h1>
            </div>
            <div class="print-info-main">
                <span style="font-size:0.9em;"><b>${headerTitleStr}</b></span>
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

    // Render all selected items
    itemsToPrint.forEach(({ unit, point }) => {
        const unitId = unit.id;
        const pointId = point.id;

        html += `
            <div class="print-section-header">
                <strong>${unit.name}</strong> - ${point.name}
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

function printSelectedVocab() {
    const printContainer = document.getElementById('print-container');
    printContainer.innerHTML = '';

    let pointsToPrint = [];
    const isChunilmun = (CURRENT_BOOK === 'basic' || CURRENT_BOOK === 'essential' || CURRENT_BOOK === 'chunmunjang');

    if (isChunilmun) {
        const dataRoot = (CURRENT_BOOK === 'basic') ? window.CHUNILMUN_DATA : window.CHUNILMUN_ESSENTIAL_DATA;
        SELECTED_ITEMS.forEach(unitId => {
            dataRoot.chapters.forEach(chapter => {
                const unit = chapter.units.find(u => u.id === unitId);
                if (unit) {
                    unit.points.forEach(p => {
                        const filteredVocab = (p.vocab || []).filter(v => !isSimpleWord(v.word));
                        if (filteredVocab.length > 0) {
                            pointsToPrint.push({
                                chapterName: chapter.name,
                                unitName: unit.name,
                                pointName: p.name,
                                vocab: filteredVocab
                            });
                        }
                    });
                }
            });
        });
    } else {
        SELECTED_ITEMS.forEach(itemKey => {
            const [unitId, pointId] = itemKey.split(':');
            const unit = window.EXAM_DATA.find(u => u.id === unitId);
            if (unit) {
                const point = unit.points.find(p => p.id === pointId);
                if (point) {
                    const filteredVocab = (point.vocab || []).filter(v => !isSimpleWord(v.word));
                    if (filteredVocab.length > 0) {
                        pointsToPrint.push({
                            unitName: unit.name,
                            pointName: point.name,
                            vocab: filteredVocab
                        });
                    }
                }
            }
        });
    }

    if (pointsToPrint.length === 0) {
        alert("출력할 단어가 없습니다.");
        return;
    }

    // Use same layout as printVocabBulk
    let bookTitle = CURRENT_BOOK === 'basic' ? '천일문 Basic' : (CURRENT_BOOK === 'essential' ? '천일문 핵심' : (CURRENT_BOOK === 'chunmunjang' ? '천문장 기본' : '어법끝 Start'));

    let html = `
        <div class="cover-page-landscape">
            <div class="cover-content">
                <img src="img/best_logo.png" class="cover-logo" alt="Logo">
                <div class="cover-main-title">${bookTitle}</div>
                <div class="cover-sub-title">변형단어 (선택)</div>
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

    html += `<div class="print-footer">${SELECTED_TEACHER || ""}</div></div>`;

    const styleId = 'print-vocab-unified-style';
    let style = document.getElementById(styleId);
    if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        document.head.appendChild(style);
    }

    style.innerHTML = `
        @media print {
            .vocab-bulk-container-unified {
                column-count: 4;
                column-gap: 15px;
                width: 100%;
                font-size: 9pt;
            }
            .vocab-section-block {
                break-inside: auto; 
                margin-bottom: 25px;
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

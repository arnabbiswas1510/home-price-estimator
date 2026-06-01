import { 
    PRESET_PROPERTIES, 
    generatePropertyForAddress, 
    calculateCompAdjustments, 
    ADJUSTMENT_RULES 
} from './properties.js';

// Application State
const state = {
    currentStep: 'step-landing', // landing, upload, scan, results
    subjectProperty: null,
    uploadedFiles: [],
    analysisOverrides: {}, // Keyed by `${rowIndex}-${compIndex}` to override adjustments
    aiDetectedChanges: [] // Log items detected by vision
};

// DOM Elements
const elements = {
    stepLanding: document.getElementById('step-landing'),
    stepUpload: document.getElementById('step-upload'),
    stepScan: document.getElementById('step-scan'),
    stepResults: document.getElementById('step-results'),
    
    searchForm: document.getElementById('search-form'),
    addressInput: document.getElementById('address-input'),
    autocompleteList: document.getElementById('autocomplete-list'),
    presetButtons: document.querySelectorAll('.preset-btn'),
    
    backToLanding: document.getElementById('back-to-landing'),
    displayAddress: document.getElementById('display-address'),
    
    specBeds: document.getElementById('spec-beds'),
    specBathsFull: document.getElementById('spec-baths-full'),
    specBathsHalf: document.getElementById('spec-baths-half'),
    specGla: document.getElementById('spec-gla'),
    specAcres: document.getElementById('spec-acres'),
    specYear: document.getElementById('spec-year'),
    specPrivacy: document.getElementById('spec-privacy'),
    
    dropzone: document.getElementById('dropzone'),
    fileInput: document.getElementById('file-input'),
    previewList: document.getElementById('preview-list'),
    
    skipMediaBtn: document.getElementById('skip-media-btn'),
    analyzeBtn: document.getElementById('analyze-btn'),
    
    scanningImageElement: document.getElementById('scanning-image-element'),
    scanningPlaceholder: document.getElementById('scanning-placeholder'),
    consoleLogs: document.getElementById('console-logs'),
    scanProgress: document.getElementById('scan-progress'),
    
    backToSetup: document.getElementById('back-to-setup'),
    recNarrative: document.getElementById('rec-narrative'),
    resultCommonLevel: document.getElementById('result-common-level'),
    resultSuggestedList: document.getElementById('result-suggested-list'),
    
    toggleCmaSheet: document.getElementById('toggle-cma-sheet'),
    cmaSpreadsheetPanel: document.getElementById('cma-spreadsheet-panel'),
    cmaGrid: document.getElementById('cma-grid'),
    resetCmaBtn: document.getElementById('reset-cma-btn'),
    
    sheetCommonLevel: document.getElementById('sheet-common-level'),
    sheetMarkup: document.getElementById('sheet-markup'),
    sheetListPrice: document.getElementById('sheet-list-price'),
    sheetLowPrice: document.getElementById('sheet-low-price'),
    sheetHighPrice: document.getElementById('sheet-high-price'),
    sheetTaxAsmt: document.getElementById('sheet-tax-asmt')
};

// Initialize App immediately or on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupEventListeners);
} else {
    setupEventListeners();
}

// Setup Events
function setupEventListeners() {
    // 1. Landing Autocomplete & Search Form
    elements.addressInput.addEventListener('input', handleAddressInput);
    document.addEventListener('click', (e) => {
        if (e.target !== elements.addressInput) {
            elements.autocompleteList.classList.add('hidden');
        }
    });
    
    elements.searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        submitAddress(elements.addressInput.value);
    });

    elements.presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const addr = btn.getAttribute('data-address');
            elements.addressInput.value = addr;
            submitAddress(addr);
        });
    });

    // 2. Navigation
    elements.backToLanding.addEventListener('click', () => {
        transitionTo('step-landing');
    });

    elements.backToSetup.addEventListener('click', () => {
        transitionTo('step-upload');
    });

    // 3. Upload panel drag & drop
    const dropzone = elements.dropzone;
    
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files) {
            handleUploadedFiles(e.dataTransfer.files);
        }
    });

    dropzone.addEventListener('click', () => {
        elements.fileInput.click();
    });

    elements.fileInput.addEventListener('change', (e) => {
        if (e.target.files) {
            handleUploadedFiles(e.target.files);
        }
    });

    // 4. Action Buttons
    elements.skipMediaBtn.addEventListener('click', () => {
        runScannerSimulation(false);
    });

    elements.analyzeBtn.addEventListener('click', () => {
        runScannerSimulation(true);
    });

    elements.toggleCmaSheet.addEventListener('click', () => {
        elements.cmaSpreadsheetPanel.classList.toggle('hidden');
        elements.cmaSpreadsheetPanel.scrollIntoView({ behavior: 'smooth' });
    });

    elements.resetCmaBtn.addEventListener('click', () => {
        state.analysisOverrides = {};
        renderCmaSpreadsheet();
        recalculateTotals();
    });
}

// Autocomplete logic
function handleAddressInput() {
    const query = elements.addressInput.value.trim().toLowerCase();
    if (!query) {
        elements.autocompleteList.classList.add('hidden');
        return;
    }

    const matches = Object.keys(PRESET_PROPERTIES).filter(addr => 
        addr.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        elements.autocompleteList.classList.add('hidden');
        return;
    }

    elements.autocompleteList.innerHTML = '';
    elements.autocompleteList.classList.remove('hidden');

    matches.forEach(match => {
        const div = document.createElement('div');
        div.className = 'autocomplete-item';
        div.textContent = match;
        div.addEventListener('click', () => {
            elements.addressInput.value = match;
            elements.autocompleteList.classList.add('hidden');
            submitAddress(match);
        });
        elements.autocompleteList.appendChild(div);
    });
}

// Spellcheck / Autocorrect & Submit Address
function submitAddress(inputVal) {
    let finalAddress = inputVal.trim();
    if (!finalAddress) return;

    // Autocorrect spelling check using basic distance / fuzzy match
    const lowerInput = finalAddress.toLowerCase();
    let bestMatch = null;
    let bestScore = 0;

    Object.keys(PRESET_PROPERTIES).forEach(preset => {
        const lowerPreset = preset.toLowerCase();
        
        // Exact substring match
        if (lowerPreset.includes(lowerInput) || lowerInput.includes(lowerPreset)) {
            bestMatch = preset;
            bestScore = 1.0;
        } else {
            // Check similarities
            const sim = similarity(lowerInput, lowerPreset);
            if (sim > 0.6 && sim > bestScore) {
                bestMatch = preset;
                bestScore = sim;
            }
        }
    });

    // If a good match is found, autocorrect it
    let wasAutocorrected = false;
    if (bestMatch && bestMatch.toLowerCase() !== lowerInput) {
        finalAddress = bestMatch;
        wasAutocorrected = true;
    }

    // Load property (preset or procedurally generated)
    state.subjectProperty = generatePropertyForAddress(finalAddress);
    state.uploadedFiles = [];
    state.analysisOverrides = {};
    state.aiDetectedChanges = [];

    // Clear file preview UI
    elements.previewList.innerHTML = '';
    elements.previewList.classList.add('hidden');
    elements.analyzeBtn.disabled = true;

    // Populates fields on Step 2
    elements.displayAddress.textContent = state.subjectProperty.address;
    if (wasAutocorrected) {
        const badge = document.createElement('span');
        badge.style.fontSize = '0.75rem';
        badge.style.marginLeft = '12px';
        badge.style.padding = '3px 8px';
        badge.style.borderRadius = '12px';
        badge.style.backgroundColor = 'rgba(212, 175, 55, 0.2)';
        badge.style.color = 'var(--gold)';
        badge.style.fontWeight = 'bold';
        badge.textContent = `Autocorrected from "${inputVal}"`;
        elements.displayAddress.appendChild(badge);
    }

    populateSpecsForm();
    transitionTo('step-upload');
}

// Populate UI with public assessor record details
function populateSpecsForm() {
    const prop = state.subjectProperty;
    
    // Set text elements directly
    elements.specBeds.textContent = prop.bedrooms;
    elements.specBathsFull.textContent = prop.bathsFull;
    elements.specBathsHalf.textContent = prop.bathsHalf;
    elements.specGla.textContent = prop.gla.toLocaleString() + ' sq ft';
    elements.specAcres.textContent = prop.acres.toFixed(3) + ' Acres';
    elements.specYear.textContent = prop.yearBuilt;
    elements.specPrivacy.textContent = prop.privacy === 1 ? 'Cul-de-sac / Private' : 'Standard Street';
    
    // Generate a realistic registry Assessor ID based on the property address seed
    const regId = document.getElementById('record-reg-id');
    if (regId) {
        // Simple hash calculation to generate ID
        let hash = 0;
        for (let i = 0; i < prop.address.length; i++) {
            hash = (hash << 5) - hash + prop.address.charCodeAt(i);
            hash |= 0;
        }
        regId.textContent = `#NJ-${Math.abs(hash) % 9000 + 1000}-${prop.yearBuilt}`;
    }
}

// File uploads
function handleUploadedFiles(files) {
    const filesArray = Array.from(files);
    
    filesArray.forEach(file => {
        const fileObj = {
            id: 'file-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
            name: file.name,
            type: file.type,
            url: URL.createObjectURL(file)
        };
        
        state.uploadedFiles.push(fileObj);
        addPreviewTile(fileObj);
    });

    if (state.uploadedFiles.length > 0) {
        elements.previewList.classList.remove('hidden');
        elements.analyzeBtn.disabled = false;
    }
}

// Add thumbnail preview card for media
function addPreviewTile(fileObj) {
    const div = document.createElement('div');
    div.className = 'preview-item';
    div.dataset.id = fileObj.id;

    if (fileObj.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = fileObj.url;
        div.appendChild(img);
    } else {
        // Video placeholder
        const iconDiv = document.createElement('div');
        iconDiv.style.width = '100%';
        iconDiv.style.height = '100%';
        iconDiv.style.display = 'flex';
        iconDiv.style.alignItems = 'center';
        iconDiv.style.justifyContent = 'center';
        iconDiv.style.backgroundColor = '#1e293b';
        iconDiv.style.color = 'var(--gold)';
        iconDiv.innerHTML = `
            <svg style="width:32px;height:32px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
            </svg>
        `;
        div.appendChild(iconDiv);
    }

    const removeBtn = document.createElement('button');
    removeBtn.className = 'preview-remove-btn';
    removeBtn.innerHTML = '&times;';
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeFile(fileObj.id);
    });

    div.appendChild(removeBtn);
    elements.previewList.appendChild(div);
}

// Remove files
function removeFile(id) {
    state.uploadedFiles = state.uploadedFiles.filter(f => f.id !== id);
    const tile = elements.previewList.querySelector(`[data-id="${id}"]`);
    if (tile) tile.remove();

    if (state.uploadedFiles.length === 0) {
        elements.previewList.classList.add('hidden');
        elements.analyzeBtn.disabled = true;
    }
}

// Transition sections
function transitionTo(stepId) {
    const current = document.querySelector('.step-section.active');
    if (current) {
        current.classList.remove('active');
    }
    
    const next = document.getElementById(stepId);
    next.style.display = 'block';
    
    // Simple delay for CSS transitions
    setTimeout(() => {
        next.classList.add('active');
    }, 50);

    state.currentStep = stepId;
}

// Scanning HUD sequence
function runScannerSimulation(hasMedia) {
    transitionTo('step-scan');
    
    elements.consoleLogs.innerHTML = '';
    elements.scanProgress.style.width = '0%';
    elements.scanningPlaceholder.classList.remove('hidden');
    elements.scanningImageElement.classList.add('hidden');

    const logs = [];
    logs.push({ text: `[SYSTEM] Booting Valuation AI...`, delay: 300, type: 'info' });
    logs.push({ text: `[SYSTEM] Retreiving local database properties...`, delay: 700, type: 'info' });
    
    if (hasMedia) {
        logs.push({ text: `[SYSTEM] Uploaded media files found (${state.uploadedFiles.length} file(s)).`, delay: 1100, type: 'info' });
        
        // Scan each file
        state.uploadedFiles.forEach((file, index) => {
            const stepNum = index + 1;
            logs.push({ text: `[VISION] Reading file [${file.name}]...`, delay: 1400 + (index * 1200), type: 'info', fileUrl: file.type.startsWith('image/') ? file.url : null });
            
            // Randomly detect key high value features to demonstrate "AI Scanning"
            if (index === 0) {
                logs.push({ 
                    text: `[VISION] DETECTED: Upgraded premium kitchen surfaces (+0.5 quality rating adjustment, +$10,500 valuation delta).`, 
                    delay: 2000 + (index * 1200), 
                    type: 'success',
                    effect: () => {
                        state.subjectProperty.kitchen = Math.min(2.0, state.subjectProperty.kitchen + 0.5);
                        state.aiDetectedChanges.push("Premium kitchen upgrades detected. Quality tier increased.");
                    }
                });
            } else if (index === 1) {
                logs.push({ 
                    text: `[VISION] DETECTED: Expanded masonry brick patio layout (+1.0 Brick/Slate Patio status, +$15,000 valuation delta).`, 
                    delay: 2000 + (index * 1200), 
                    type: 'success',
                    effect: () => {
                        state.subjectProperty.patioBrick = 1;
                        state.aiDetectedChanges.push("Brick/Slate patio layout detected.");
                    }
                });
            }
        });
    } else {
        logs.push({ text: `[SYSTEM] No media files provided. Running analysis strictly on profile metrics.`, delay: 1100, type: 'warning' });
    }

    const baseDelay = hasMedia ? 1600 + (state.uploadedFiles.length * 1200) : 1800;
    logs.push({ text: `[VALUATION] Indexing comparable properties in neighborhood micro-market...`, delay: baseDelay, type: 'info' });
    logs.push({ text: `[VALUATION] Selected 3 comparable property transactions over last 12 months.`, delay: baseDelay + 400, type: 'success' });
    logs.push({ text: `[SYSTEM] Rendering final Comparable Sales Analysis spreadsheet model...`, delay: baseDelay + 800, type: 'info' });
    logs.push({ text: `[SYSTEM] Valuation complete. Generating strategy proposal.`, delay: baseDelay + 1200, type: 'success' });

    let currentLogIndex = 0;
    const totalDuration = baseDelay + 1600;
    const startTime = Date.now();

    // Loop logs
    const logInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        
        // Progress bar percentage
        const progressPct = Math.min(100, (elapsed / totalDuration) * 100);
        elements.scanProgress.style.width = `${progressPct}%`;

        // Check if there are logs to print
        while (currentLogIndex < logs.length && logs[currentLogIndex].delay <= elapsed) {
            const item = logs[currentLogIndex];
            printConsoleLine(item.text, item.type);
            
            // Run effect
            if (typeof item.effect === 'function') {
                item.effect();
            }

            // Update scan viewport media
            if (item.fileUrl) {
                elements.scanningPlaceholder.classList.add('hidden');
                elements.scanningImageElement.src = item.fileUrl;
                elements.scanningImageElement.classList.remove('hidden');
            }

            currentLogIndex++;
        }

        // Finished sequence
        if (elapsed >= totalDuration) {
            clearInterval(logInterval);
            setTimeout(() => {
                showResults();
            }, 400);
        }
    }, 50);
}

// Print line to terminal HUD
function printConsoleLine(text, type) {
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    line.textContent = text;
    elements.consoleLogs.appendChild(line);
    elements.consoleLogs.scrollTop = elements.consoleLogs.scrollHeight;
}

// Show results section
function showResults() {
    renderCmaSpreadsheet();
    recalculateTotals();
    transitionTo('step-results');
}

// Generate the spreadsheet dynamically
function renderCmaSpreadsheet() {
    const target = state.subjectProperty;
    const comps = target.comparables;
    const tbody = elements.cmaGrid.querySelector('tbody');
    tbody.innerHTML = '';

    // Spreadsheet Rows Structure (Row ID, Label, Target Getter, Comp Getter)
    const rows = [
        { id: 'address', label: 'Address', type: 'text', target: t => t.address, comp: c => c.address },
        { id: 'originalList', label: 'Original List Price', type: 'currency', target: t => null, comp: c => c.originalListPrice },
        { id: 'finalList', label: 'Final List Price', type: 'currency', target: t => null, comp: c => c.finalListPrice },
        { id: 'ratio', label: 'List-to-Sales Ratio', type: 'percent', target: t => null, comp: c => (c.finalListPrice ? c.salePrice / c.finalListPrice : 0) },
        { id: 'salePrice', label: 'Sale Price', type: 'currency', target: t => null, comp: c => c.salePrice },
        { id: 'closingDate', label: 'Closing Date', type: 'text', target: t => null, comp: c => c.closingDate },
        { id: 'daysOnMarket', label: 'Days-on-Market', type: 'number', target: t => null, comp: c => c.daysOnMarket },
        { id: 'taxAssessment', label: 'Tax Assessment', type: 'currency', target: t => t.taxAssessment, comp: c => c.taxAssessment },
        
        { id: 'marketChange', label: 'Market Change', type: 'category' },
        { id: 'inspectionDate', label: 'Contract to InspectionDate', type: 'text', target: t => t.inspectionDate, comp: c => c.inspectionDate },
        
        { id: 'neighborhoodAppeal', label: 'Neighborhood Appeal', type: 'category' },
        
        { id: 'siteAcres', label: 'Site Area (Acres)', type: 'acres', target: t => t.acres, comp: c => c.acres, key: 'acres' },
        { id: 'sitePrivacy', label: 'Site-Privacy & Cul-de-Sac (0/1)', type: 'number', target: t => t.privacy, comp: c => c.privacy, key: 'privacy' },
        
        { id: 'propertyCharacteristics', label: 'Arch Style/Ext Appeal', type: 'category' },
        { id: 'yearBuilt', label: 'Year Built', type: 'number', target: t => t.yearBuilt, comp: c => c.yearBuilt, key: 'yearBuilt' },
        
        { id: 'interiorAppeal', label: 'Int. Appeal/Décor', type: 'category' },
        { id: 'bedrooms', label: 'Bedrooms', type: 'number', target: t => t.bedrooms, comp: c => c.bedrooms, key: 'bedrooms' },
        { id: 'bathsFull', label: 'Baths (Full)', type: 'number', target: t => t.bathsFull, comp: c => c.bathsFull, key: 'bathsFull' },
        { id: 'bathsHalf', label: 'Baths (Half)', type: 'number', target: t => t.bathsHalf, comp: c => c.bathsHalf, key: 'bathsHalf' },
        { id: 'gla', label: 'Gross Living Area (GLA)', type: 'number', target: t => t.gla, comp: c => c.gla, key: 'gla' },
        
        { id: 'basementArea', label: 'Basement Area', type: 'number', target: t => t.basementArea, comp: c => c.basementArea },
        { id: 'walkout', label: 'Walkout Sup', type: 'text', target: t => t.walkout, comp: c => c.walkout },
        { id: 'basementFinish', label: 'Basement Finish', type: 'number', target: t => t.basementFinish, comp: c => c.basementFinish },
        
        { id: 'kitchen', label: 'Kitchen Update (1-2)', type: 'rating', target: t => t.kitchen, comp: c => c.kitchen, key: 'kitchen' },
        { id: 'fireplaces', label: 'Fireplaces (#)', type: 'number', target: t => t.fireplaces, comp: c => c.fireplaces, key: 'fireplaces' },
        { id: 'patioBrick', label: 'Patio-Brick/Slate (#)', type: 'number', target: t => t.patioBrick, comp: c => c.patioBrick, key: 'patioBrick' },
        { id: 'woodDeck', label: 'Wood Deck (#)', type: 'number', target: t => t.woodDeck, comp: c => c.woodDeck, key: 'woodDeck' },
        
        { id: 'pool', label: 'Inground Pool (0/1)', type: 'number', target: t => t.pool, comp: c => c.pool },
        { id: 'energySavings', label: 'Energy Savings ($/month)', type: 'number', target: t => t.energySavings, comp: c => c.energySavings, key: 'energySavings' },
        { id: 'significantFeatures', label: 'Significant Features', type: 'text', target: t => t.features, comp: c => c.features }
    ];

    rows.forEach((row, rowIndex) => {
        const tr = document.createElement('tr');
        tr.dataset.rowId = row.id;

        if (row.type === 'category') {
            tr.className = 'category-row';
            tr.innerHTML = `<td colspan="8">${row.label}</td>`;
            tbody.appendChild(tr);
            return;
        }

        // Column 1: Item Label
        const tdLabel = document.createElement('td');
        tdLabel.className = 'item-label';
        tdLabel.textContent = row.label;
        tr.appendChild(tdLabel);

        // Column 2: Subject Column
        const tdSubject = document.createElement('td');
        tdSubject.className = 'subject-cell highlight-column';
        
        const subjVal = row.target(target);
        if (subjVal !== null) {
            tdSubject.textContent = formatSpreadsheetValue(subjVal, row.type);
        } else {
            tdSubject.textContent = '';
        }
        tr.appendChild(tdSubject);

        // Columns 3-8: Comparable columns (Description + Adjustments for 3 comps)
        comps.forEach((comp, compIndex) => {
            // Description Cell
            const tdDesc = document.createElement('td');
            tdDesc.className = 'desc-cell';
            const descVal = row.comp(comp);
            tdDesc.textContent = descVal !== null ? formatSpreadsheetValue(descVal, row.type) : '';
            tr.appendChild(tdDesc);

            // Adjustment Cell
            const tdAdj = document.createElement('td');
            tdAdj.className = 'adj-cell';
            tdAdj.dataset.compIndex = compIndex;
            tdAdj.dataset.rowKey = row.key || '';
            tdAdj.dataset.rowIndex = rowIndex;

            // Generate adjustment content
            const baseAdjustments = calculateCompAdjustments(target, comp);
            const key = row.key;
            let currentAdjValue = 0;

            if (key && baseAdjustments[key] !== undefined) {
                // If there's an override, use it. Otherwise, use base calculation.
                const overrideKey = `${rowIndex}-${compIndex}`;
                if (state.analysisOverrides[overrideKey] !== undefined) {
                    currentAdjValue = state.analysisOverrides[overrideKey];
                    tdAdj.style.backgroundColor = '#fde047'; // highlighted yellow indicating manual change
                } else {
                    currentAdjValue = baseAdjustments[key];
                }
                
                // Display input or value
                tdAdj.textContent = formatAdjustmentCell(currentAdjValue);
            } else {
                tdAdj.textContent = '-';
                tdAdj.style.cursor = 'default';
                tdAdj.classList.remove('adj-cell');
            }

            tr.appendChild(tdAdj);
        });

        tbody.appendChild(tr);
    });

    // Add Net Adjustment Row
    const trNet = document.createElement('tr');
    trNet.className = 'net-adjustment-row';
    trNet.style.fontWeight = 'bold';
    trNet.style.backgroundColor = '#e2e8f0';
    trNet.innerHTML = `
        <td class="item-label">Net Adj. (Total)</td>
        <td class="subject-cell highlight-column">-</td>
        <td class="desc-cell">-</td><td class="net-adj-val" id="net-adj-0" style="text-align:right;">$0</td>
        <td class="desc-cell">-</td><td class="net-adj-val" id="net-adj-1" style="text-align:right;">$0</td>
        <td class="desc-cell">-</td><td class="net-adj-val" id="net-adj-2" style="text-align:right;">$0</td>
    `;
    tbody.appendChild(trNet);

    // Add Adjusted Sale Price Row
    const trAdjPrice = document.createElement('tr');
    trAdjPrice.className = 'adjusted-price-row';
    trAdjPrice.style.fontWeight = 'bold';
    trAdjPrice.style.backgroundColor = '#cbd5e1';
    trAdjPrice.innerHTML = `
        <td class="item-label">Adjusted Sale Price</td>
        <td class="subject-cell highlight-column">-</td>
        <td class="desc-cell">-</td><td class="adjusted-price-val" id="adj-price-0" style="text-align:right;">$0</td>
        <td class="desc-cell">-</td><td class="adjusted-price-val" id="adj-price-1" style="text-align:right;">$0</td>
        <td class="desc-cell">-</td><td class="adjusted-price-val" id="adj-price-2" style="text-align:right;">$0</td>
    `;
    tbody.appendChild(trAdjPrice);

    // Setup cell double-click / inline edit
    setupSpreadsheetEditing();
}

// Make yellow cells editable
function setupSpreadsheetEditing() {
    const cells = elements.cmaGrid.querySelectorAll('.adj-cell');
    
    cells.forEach(cell => {
        cell.addEventListener('click', function() {
            const rowIndex = this.dataset.rowIndex;
            const compIndex = this.dataset.compIndex;
            const rowKey = this.dataset.rowKey;
            
            if (!rowKey) return; // Non-adjustable

            const overrideKey = `${rowIndex}-${compIndex}`;
            
            // Check if already editing
            if (this.querySelector('input')) return;

            // Get current value
            let val = 0;
            if (state.analysisOverrides[overrideKey] !== undefined) {
                val = state.analysisOverrides[overrideKey];
            } else {
                const target = state.subjectProperty;
                const comp = target.comparables[compIndex];
                const baseAdjustments = calculateCompAdjustments(target, comp);
                val = baseAdjustments[rowKey] || 0;
            }

            const input = document.createElement('input');
            input.type = 'number';
            input.value = val;
            
            this.textContent = '';
            this.appendChild(input);
            input.focus();
            input.select();

            // Save handlers
            const saveValue = () => {
                const newVal = parseInt(input.value) || 0;
                state.analysisOverrides[overrideKey] = newVal;
                cell.textContent = formatAdjustmentCell(newVal);
                cell.style.backgroundColor = '#fde047'; // mark as edited
                recalculateTotals();
            };

            input.addEventListener('blur', saveValue);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    saveValue();
                }
            });
        });
    });
}

// Perform calculations
function recalculateTotals() {
    const target = state.subjectProperty;
    const comps = target.comparables;
    const adjustedPrices = [];

    comps.forEach((comp, compIndex) => {
        let totalAdjustment = 0;
        
        // Sum all rows for this comp
        const baseAdjustments = calculateCompAdjustments(target, comp);
        
        // Loop over the keys to sum adjustments (custom overrides + base calculations)
        Object.keys(baseAdjustments).forEach(key => {
            if (key === 'netAdjustment' || key === 'adjustedSalePrice') return;
            
            // Find which spreadsheet row corresponds to this key
            const rowEl = elements.cmaGrid.querySelector(`tbody tr td.adj-cell[data-comp-index="${compIndex}"][data-row-key="${key}"]`);
            if (rowEl) {
                const rowIndex = rowEl.dataset.rowIndex;
                const overrideKey = `${rowIndex}-${compIndex}`;
                
                if (state.analysisOverrides[overrideKey] !== undefined) {
                    totalAdjustment += state.analysisOverrides[overrideKey];
                } else {
                    totalAdjustment += baseAdjustments[key] || 0;
                }
            }
        });

        const adjustedSalePrice = comp.salePrice + totalAdjustment;
        adjustedPrices.push(adjustedSalePrice);

        // Update Net Adj & Adjusted Sale Price row cells
        const netAdjCell = document.getElementById(`net-adj-${compIndex}`);
        const adjPriceCell = document.getElementById(`adj-price-${compIndex}`);

        if (netAdjCell) netAdjCell.textContent = formatAdjustmentCell(totalAdjustment);
        if (adjPriceCell) adjPriceCell.textContent = formatCurrency(adjustedSalePrice);
    });

    // Reconciliation block math
    const commonLevelSalesPrice = Math.round(adjustedPrices.reduce((a, b) => a + b, 0) / adjustedPrices.length);
    const markup3 = Math.round(commonLevelSalesPrice * 0.03);
    const rightPricingListPrice = commonLevelSalesPrice + markup3;

    const lowPrice = Math.min(...adjustedPrices);
    const highPrice = Math.max(...adjustedPrices);

    // Render numbers in UI
    elements.resultCommonLevel.textContent = formatCurrency(commonLevelSalesPrice);
    elements.sheetCommonLevel.textContent = formatCurrency(commonLevelSalesPrice);
    
    elements.sheetMarkup.textContent = formatCurrency(markup3);
    
    // Strategic list recommendation: round slightly down to nearest $5,000 for urgency creation
    const suggestedList = Math.round((commonLevelSalesPrice * 0.995) / 5000) * 5000;
    elements.resultSuggestedList.textContent = formatCurrency(suggestedList);
    elements.sheetListPrice.textContent = formatCurrency(rightPricingListPrice);

    elements.sheetLowPrice.textContent = formatCurrency(lowPrice);
    elements.sheetHighPrice.textContent = formatCurrency(highPrice);
    elements.sheetTaxAsmt.textContent = formatCurrency(target.taxAssessment);

    // Build the Broker Strategy narrative letter
    generateBrokerLetter(commonLevelSalesPrice, rightPricingListPrice, suggestedList);
}

// Generate the customized recommendation narrative block
function generateBrokerLetter(commonLevelPrice, listPrice3, recommendedList) {
    const targetAddress = state.subjectProperty.address;
    
    let mediaInsightsText = '';
    if (state.aiDetectedChanges.length > 0) {
        mediaInsightsText = `
            Our Advanced AI Vision module scanned the exterior and interior uploads for <strong>${targetAddress}</strong>, successfully detecting premium features: 
            <em>${state.aiDetectedChanges.join(' and ')}</em>. These scanned refinements have been incorporated directly into our valuation adjustments below.
        `;
    }

    elements.recNarrative.innerHTML = `
        <p>Dear Seller,</p>
        
        <p>
            For the Comparative Sales Analysis of <strong>${targetAddress}</strong>, we started with your property in the first column. 
            We then selected three comparable sales over the last 12 months in your immediate neighborhood that are similar in size. 
            For each comparable sale, we started with its actual sales price and then added or subtracted features to turn that comparable property into your target property. 
            The "adjusted sale price" at the bottom of each column is the price we believe the buyer of that comparable sale would have paid for your property today.
        </p>

        ${mediaInsightsText ? `<p>${mediaInsightsText}</p>` : ''}

        <p>
            Averaging the "adjusted sale prices" of the comparable sales suggests a **Common Level Sales Price** (best estimate of market value based on past sales) of **${formatCurrency(commonLevelPrice)}** today. 
            Marking up this market value by 3% suggests a list price of **${formatCurrency(listPrice3)}**.
        </p>

        <p>
            Given the current market context and the property's profile, Harveen and I believe that pricing at the absolute peak markup of ${formatCurrency(listPrice3)} is on the high side. 
            Instead, we strategically recommend listing your property at **${formatCurrency(recommendedList)}** today. 
            This listing price will enable you to capture maximum exposure in the marketplace and maximize your ultimate sale price.
        </p>

        <p>
            Please note that this is a professional brokerage recommendation; ultimately, you will choose your home's list price. 
            Well-priced homes typically sell in less than 30 days, generating about 2% more than overpriced properties. 
            The goal in pricing is to help buyers see the value and feel immediate urgency & fear that they may lose the home of their dreams. 
            Given the current low inventory, if we create this scenario, you will likely receive multiple offers and secure a significantly higher closing price.
        </p>
        
        <p style="margin-top:20px; font-weight:bold; color:var(--gold);">
            Best regards,<br>
            Harveen & Co. Brokerage Team
        </p>
    `;
}

// Formatting helpers
function formatSpreadsheetValue(val, type) {
    if (type === 'currency') {
        return formatCurrency(val);
    } else if (type === 'percent') {
        return `${Math.round(val * 100)}%`;
    } else if (type === 'acres') {
        return val.toFixed(3);
    } else if (type === 'rating') {
        return val.toFixed(1);
    }
    return val;
}

function formatAdjustmentCell(val) {
    if (val === 0) return '$ -';
    if (val < 0) {
        return `$ (${Math.abs(val).toLocaleString()})`;
    }
    return `$ ${val.toLocaleString()}`;
}

function formatCurrency(val) {
    return '$' + Math.round(val).toLocaleString();
}

// Levenshtein similarity for fuzzy spellcheck
function similarity(s1, s2) {
    let longer = s1;
    let shorter = s2;
    if (s1.length < s2.length) {
        longer = s2;
        shorter = s1;
    }
    const longerLength = longer.length;
    if (longerLength === 0) {
        return 1.0;
    }
    return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
}

function editDistance(s1, s2) {
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();

    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i === 0) {
                costs[j] = j;
            } else {
                if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
                        newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                    }
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
        }
        if (i > 0) {
            costs[s2.length] = lastValue;
        }
    }
    return costs[s2.length];
}

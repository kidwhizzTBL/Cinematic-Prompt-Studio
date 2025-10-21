// Cinematic Prompt Studio - Main Application JavaScript

// Application State
let state = {
    currentTab: 'gallery',
    prompts: [],
    savedPrompts: [],
    filteredPrompts: [],
    currentPrompt: null,
    customizations: {
        subject: '',
        clothing: [],
        accessories: [],
        lighting: '',
        setting: '',
        camera: [],
        mood: ''
    }
};

// Prompt Data
const promptsData = [
    {
        id: 1,
        title: "Orange Suit in the Rain",
        description: "An ultra close-up cinematic portrait of a man in an orange suit, standing under warm orange light and soft rain mist, with a serious expression and dramatic contrast. The lighting creates sharp highlights and deep shadows, evoking tension and mystery. Shallow depth of field, 50mm lens, filmic texture.",
        tags: ["close-up", "dramatic", "rain", "orange", "mystery", "50mm"],
        mood: "dramatic",
        lighting: "warm orange",
        setting: "rain"
    },
    {
        id: 2,
        title: "Sunglasses and Moody Red Light",
        description: "A close-up cinematic photo of a woman wearing sunglasses, sitting on a couch in a dark room illuminated by moody red and teal light. The scene feels atmospheric and stylized, with dramatic shadows and a soft film grain effect, shot in a wide composition with a 35mm lens.",
        tags: ["close-up", "moody", "red light", "teal", "atmospheric", "35mm"],
        mood: "atmospheric",
        lighting: "moody red and teal",
        setting: "indoor"
    },
    {
        id: 3,
        title: "Silhouette at Golden Sunset",
        description: "A woman in profile is silhouetted against a golden sunset, her curly hair softly rim-lit by the sun. The background glows with warm amber tones and scattered clouds, evoking a cinematic, contemplative mood.",
        tags: ["silhouette", "golden hour", "sunset", "contemplative", "amber"],
        mood: "contemplative",
        lighting: "golden sunset",
        setting: "outdoor"
    },
    {
        id: 4,
        title: "Short Hair, Sharp Shadows",
        description: "A cinematic portrait of a woman with short dark hair and sunglasses, lit by strong golden afternoon sunlight casting dramatic shadows across her face. She wears a pinstriped blazer and white shirt, standing in an urban setting with a warm, vintage film tone.",
        tags: ["portrait", "shadows", "golden light", "urban", "vintage", "blazer"],
        mood: "vintage",
        lighting: "golden afternoon",
        setting: "urban"
    },
    {
        id: 5,
        title: "Flannel and Nostalgia",
        description: "A cinematic portrait of a man wearing yellow-tinted sunglasses, a beanie, layered necklaces, and an oversized plaid flannel coat. The image is softly focused with warm sunset light, evoking a nostalgic, film-like atmosphere with gentle halation and muted tones.",
        tags: ["nostalgic", "flannel", "sunset", "soft focus", "vintage", "beanie"],
        mood: "nostalgic",
        lighting: "warm sunset",
        setting: "outdoor"
    },
    {
        id: 6,
        title: "City Lights Through the Car Window",
        description: "A cinematic portrait of a woman sitting in the back seat of a car at night, her curly hair partially obscuring her face, wearing gold hoop earrings, a checkered blazer, and red lipstick. The city lights blur through the window, creating a warm filmic glow with soft focus and moody highlights.",
        tags: ["night", "car", "city lights", "moody", "soft focus", "urban"],
        mood: "moody",
        lighting: "city lights",
        setting: "car interior"
    },
    {
        id: 7,
        title: "Golden Hour Street Style",
        description: "A cinematic portrait of a young man with tousled brown hair, wearing a gray blazer and gold jewelry, standing in front of an urban street scene under golden-hour sunlight. The image features a shallow depth of field, motion blur, and warm film tones, evoking a nostalgic yet modern mood.",
        tags: ["golden hour", "street style", "urban", "motion blur", "modern", "blazer"],
        mood: "modern nostalgic",
        lighting: "golden hour",
        setting: "urban street"
    },
    {
        id: 8,
        title: "Aviators and Teal-Orange Grade",
        description: "A cinematic close-up of a woman in aviator sunglasses, harsh sunlight and cool shadows, dramatic film lighting, shallow depth of field, 50mm lens aesthetic, teal and orange grade, reflective glass.",
        tags: ["aviators", "harsh light", "teal orange", "dramatic", "50mm", "close-up"],
        mood: "dramatic",
        lighting: "harsh sunlight",
        setting: "outdoor"
    },
    {
        id: 9,
        title: "Leather Jacket, Golden Hour",
        description: "A cinematic medium shot of a man wearing round sunglasses, brown leather jacket, and gray sweater, sitting outdoors in warm sunlight against an urban backdrop, soft focus background, golden-hour lighting, filmic teal-orange color grade, 85mm lens look.",
        tags: ["leather jacket", "golden hour", "medium shot", "urban", "85mm", "teal orange"],
        mood: "warm",
        lighting: "golden hour",
        setting: "urban outdoor"
    },
    {
        id: 10,
        title: "Beach Nostalgia",
        description: "A close-up film photograph of a woman on a cold, empty beach, wrapped in a thick knit sweater and blanket, soft smile, windblown hair, natural overcast light with slight harsh flash, muted tones, visible film grain, nostalgic 35mm look.",
        tags: ["beach", "nostalgic", "film grain", "overcast", "35mm", "knit sweater"],
        mood: "nostalgic",
        lighting: "overcast natural",
        setting: "beach"
    },
    {
        id: 11,
        title: "Low-Angle Downtown London",
        description: "A cinematic low-angle close-up of a man wearing sunglasses and a baseball cap, looking slightly away from the camera in downtown London. The shot is captured from below eye level to emphasize scale, using natural sunlight with soft shadows. The background features modern glass buildings rendered in a shallow depth of field, warm skin tones contrasting with cool urban tones, filmed with an ARRI Alexa Mini and a vintage prime lens.",
        tags: ["low angle", "urban", "london", "baseball cap", "glass buildings", "ARRI"],
        mood: "urban cinematic",
        lighting: "natural sunlight",
        setting: "downtown"
    },
    {
        id: 12,
        title: "Building Edge at Daylight",
        description: "A cinematic low-angle portrait of a woman sitting on the edge of a modern building, wearing an oversized knit sweater and hoop earrings, looking directly into the camera. Captured in natural daylight with soft shadows, featuring a clear blue sky background and cool-toned urban palette. Shot on a Hasselblad X2D with a portrait prime lens, creating a shallow depth of field and subtle filmic texture.",
        tags: ["low angle", "building edge", "daylight", "hasselblad", "blue sky", "knit sweater"],
        mood: "urban contemporary",
        lighting: "natural daylight",
        setting: "rooftop"
    },
    {
        id: 13,
        title: "Graffiti Wall, Golden Hour",
        description: "A cinematic golden-hour portrait of a woman leaning against a graffiti wall, wearing an oversized t-shirt, captured at eye level with side sunlight, shallow depth of field, and warm Kodak Vision3-inspired tones.",
        tags: ["graffiti", "golden hour", "street art", "kodak vision3", "oversized shirt", "eye level"],
        mood: "urban warm",
        lighting: "golden hour side light",
        setting: "urban wall"
    },
    {
        id: 14,
        title: "Dark Red Sweater, Deep Shadows",
        description: "A cinematic portrait of a young woman in warm afternoon light, soft focus on her face, golden highlights catching her hair, wearing a dark red textured sweater, leaning against a wall with deep shadow contrast and moody atmosphere.",
        tags: ["red sweater", "deep shadows", "afternoon light", "soft focus", "moody", "wall"],
        mood: "moody",
        lighting: "warm afternoon",
        setting: "against wall"
    },
    {
        id: 15,
        title: "Studio Minimalism in Orange",
        description: "A studio portrait of a man wearing an orange knit beanie, amber-tinted glasses, a mustard-colored overcoat, and a white turtleneck, standing against a warm orange background. Even soft lighting and sharp focus highlight modern, minimalist fashion aesthetics.",
        tags: ["studio", "minimalist", "orange", "beanie", "mustard coat", "turtleneck"],
        mood: "minimalist",
        lighting: "even studio lighting",
        setting: "studio"
    },
    {
        id: 16,
        title: "Wide-Brimmed Hat, High Fashion",
        description: "A cinematic portrait of a man wearing a wide-brimmed black hat and dark wool coat, lit by warm, directional light that casts deep shadows across his face. The background is softly textured in burnt orange tones, creating a moody, high-fashion atmosphere.",
        tags: ["wide brimmed hat", "high fashion", "directional light", "wool coat", "burnt orange", "shadows"],
        mood: "high fashion",
        lighting: "warm directional",
        setting: "textured background"
    },
    {
        id: 17,
        title: "Eyes Closed, Blue Sky",
        description: "A cinematic close-up side profile of a woman with dark curly hair, eyes closed, facing upward toward the sunlight, captured from a low-angle perspective. She wears a textured deep red sweater, illuminated by warm golden light against a vivid blue sky, evoking introspection and calm.",
        tags: ["eyes closed", "side profile", "blue sky", "low angle", "red sweater", "introspective"],
        mood: "introspective",
        lighting: "warm golden",
        setting: "blue sky"
    },
    {
        id: 18,
        title: "Dried Flowers and Golden Light",
        description: "A cinematic extreme close-up portrait of a woman with closed eyes, illuminated by warm, golden directional light. The image is captured from a slightly high camera angle, with soft shadows emphasizing natural skin texture and delicate details of dried flowers near her face, creating a tranquil and emotional mood.",
        tags: ["extreme close-up", "dried flowers", "golden light", "high angle", "tranquil", "soft shadows"],
        mood: "tranquil",
        lighting: "golden directional",
        setting: "with flowers"
    },
    {
        id: 19,
        title: "Motocross at Sunset",
        description: "A cinematic low-angle action shot of a motocross rider in motion, captured at sunset with dramatic orange and pink skies over mountain silhouettes. The rider, wearing dark gear and a helmet, is illuminated by the motorcycle's headlight, surrounded by swirling dust and backlit haze.",
        tags: ["motocross", "action", "sunset", "low angle", "dust", "headlight"],
        mood: "dynamic",
        lighting: "sunset dramatic",
        setting: "mountains"
    },
    {
        id: 20,
        title: "Piercing Blue Eyes, Desert Light",
        description: "A cinematic close-up portrait of a person with piercing blue eyes, wrapped in dark fabric, partially covering their face. Subtle tribal-style markings line their cheeks. Captured from an eye-level camera angle, the soft, diffused desert light enhances the contrast between cool eyes and warm tones in the muted background, evoking mystery and strength.",
        tags: ["blue eyes", "desert", "tribal markings", "dark fabric", "mysterious", "eye level"],
        mood: "mysterious",
        lighting: "soft desert",
        setting: "desert"
    },
    {
        id: 21,
        title: "Neon Noir on City Streets",
        description: "A cinematic close-up side profile of a man wearing a wide-brimmed hat and dark overcoat, captured at night on a city street. Neon lights in purple and blue hues glow softly in the blurred background, casting subtle reflections on his coat. Shot from an eye-level angle, the image conveys a mysterious, film-noir mood.",
        tags: ["neon", "noir", "night", "side profile", "hat", "overcoat"],
        mood: "film noir",
        lighting: "neon lights",
        setting: "city street night"
    }
];

// Customization Options
const customizationOptions = {
    subjects: ["man", "woman", "person", "young man", "young woman", "child"],
    clothing: ["blazer", "sweater", "leather jacket", "t-shirt", "coat", "turtleneck", "flannel", "overcoat"],
    accessories: ["sunglasses", "hat", "beanie", "jewelry", "scarf", "earrings"],
    lighting: ["golden hour", "harsh sunlight", "moody red light", "neon lights", "natural daylight", "sunset", "overcast"],
    settings: ["urban", "beach", "studio", "car interior", "rooftop", "street", "desert", "indoor"],
    camera: ["close-up", "medium shot", "low angle", "high angle", "eye level", "side profile", "50mm", "35mm", "85mm"],
    moods: ["dramatic", "nostalgic", "mysterious", "contemplative", "moody", "minimalist", "cinematic"]
};

// DOM Elements
let elements = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    loadSavedPrompts();
    initializePrompts();
    setupEventListeners();
    renderGallery();
    setupBuilder();
    updateSavedCount();
});

function initializeElements() {
    elements = {
        // Navigation
        navTabs: document.querySelectorAll('.nav-tab'),
        sections: {
            gallery: document.getElementById('gallery'),
            builder: document.getElementById('builder'),
            saved: document.getElementById('saved')
        },
        
        // Gallery
        searchInput: document.getElementById('searchInput'),
        moodFilter: document.getElementById('moodFilter'),
        lightingFilter: document.getElementById('lightingFilter'),
        settingFilter: document.getElementById('settingFilter'),
        galleryGrid: document.getElementById('galleryGrid'),
        randomPromptBtn: document.getElementById('randomPromptBtn'),
        
        // Builder
        basePromptSelect: document.getElementById('basePromptSelect'),
        subjectOptions: document.getElementById('subjectOptions'),
        clothingOptions: document.getElementById('clothingOptions'),
        lightingOptions: document.getElementById('lightingOptions'),
        settingOptions: document.getElementById('settingOptions'),
        cameraOptions: document.getElementById('cameraOptions'),
        previewText: document.getElementById('previewText'),
        copyPreviewBtn: document.getElementById('copyPreviewBtn'),
        savePromptBtn: document.getElementById('savePromptBtn'),
        generateVariationsBtn: document.getElementById('generateVariationsBtn'),
        resetBuilderBtn: document.getElementById('resetBuilderBtn'),
        variationsContainer: document.getElementById('variationsContainer'),
        variationsList: document.getElementById('variationsList'),
        
        // Saved
        savedGrid: document.getElementById('savedGrid'),
        exportPromptsBtn: document.getElementById('exportPromptsBtn'),
        clearAllPromptsBtn: document.getElementById('clearAllPromptsBtn'),
        emptyState: document.getElementById('emptyState'),
        savedCount: document.querySelector('.saved-count'),
        
        // Modal
        modalOverlay: document.getElementById('modalOverlay'),
        modal: document.getElementById('promptModal'),
        modalTitle: document.getElementById('modalTitle'),
        modalContent: document.getElementById('modalContent'),
        modalActions: document.getElementById('modalActions'),
        modalClose: document.getElementById('modalClose'),
        
        // Toast
        toastContainer: document.getElementById('toastContainer')
    };
}

function initializePrompts() {
    state.prompts = promptsData;
    state.filteredPrompts = [...state.prompts];
    
    // Populate filter dropdowns
    populateFilters();
}

function populateFilters() {
    const moods = [...new Set(state.prompts.map(p => p.mood))].sort();
    const lighting = [...new Set(state.prompts.map(p => p.lighting))].sort();
    const settings = [...new Set(state.prompts.map(p => p.setting))].sort();
    
    populateSelect(elements.moodFilter, moods);
    populateSelect(elements.lightingFilter, lighting);
    populateSelect(elements.settingFilter, settings);
}

function populateSelect(selectElement, options) {
    options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option;
        optionElement.textContent = option.charAt(0).toUpperCase() + option.slice(1);
        selectElement.appendChild(optionElement);
    });
}

function setupEventListeners() {
    // Navigation
    elements.navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    // Gallery
    elements.searchInput.addEventListener('input', debounce(handleSearch, 300));
    elements.moodFilter.addEventListener('change', handleFilter);
    elements.lightingFilter.addEventListener('change', handleFilter);
    elements.settingFilter.addEventListener('change', handleFilter);
    elements.randomPromptBtn.addEventListener('click', handleRandomPrompt);
    
    // Builder
    elements.basePromptSelect.addEventListener('change', handleBasePromptChange);
    elements.copyPreviewBtn.addEventListener('click', handleCopyPreview);
    elements.savePromptBtn.addEventListener('click', handleSavePrompt);
    elements.generateVariationsBtn.addEventListener('click', handleGenerateVariations);
    elements.resetBuilderBtn.addEventListener('click', handleResetBuilder);
    
    // Saved
    elements.exportPromptsBtn.addEventListener('click', handleExportPrompts);
    elements.clearAllPromptsBtn.addEventListener('click', handleClearAllPrompts);
    
    // Modal
    elements.modalClose.addEventListener('click', closeModal);
    elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) {
            closeModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

function switchTab(tabName) {
    // Update active tab
    elements.navTabs.forEach(tab => {
        tab.classList.remove('nav-tab--active');
        if (tab.getAttribute('data-tab') === tabName) {
            tab.classList.add('nav-tab--active');
        }
    });
    
    // Show/hide sections
    Object.keys(elements.sections).forEach(section => {
        const element = elements.sections[section];
        if (section === tabName) {
            element.style.display = 'block';
        } else {
            element.style.display = 'none';
        }
    });
    
    state.currentTab = tabName;
    
    // Update saved grid when switching to saved tab
    if (tabName === 'saved') {
        renderSavedPrompts();
    }
}

// Gallery Functions
function renderGallery() {
    elements.galleryGrid.innerHTML = '';
    
    if (state.filteredPrompts.length === 0) {
        elements.galleryGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                    </svg>
                </div>
                <h3 class="empty-title">No prompts found</h3>
                <p class="empty-description">Try adjusting your search or filter criteria</p>
                <button class="btn btn--secondary" onclick="clearFilters()">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    state.filteredPrompts.forEach(prompt => {
        const card = createPromptCard(prompt);
        elements.galleryGrid.appendChild(card);
    });
}

function createPromptCard(prompt) {
    const card = document.createElement('div');
    card.className = 'prompt-card';
    card.style.setProperty('--card-accent', getMoodGradient(prompt.mood));
    
    card.innerHTML = `
        <div class="card-header">
            <h3 class="card-title">${prompt.title}</h3>
            <p class="card-preview">${prompt.description}</p>
        </div>
        <div class="card-tags">
            ${prompt.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="card-metadata">
            <span class="metadata-item">💡 ${prompt.lighting}</span>
            <span class="metadata-item">📍 ${prompt.setting}</span>
        </div>
        <div class="card-actions">
            <button class="btn btn--primary btn--sm" onclick="handleUsePrompt(${prompt.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                </svg>
                Use This Prompt
            </button>
            <button class="btn btn--secondary btn--sm" onclick="handleCustomizePrompt(${prompt.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 3h7a2 2 0 012 2v7"/><path d="M14 4L9 9"/><path d="M5 16L9 12"/>
                    <path d="M15 15l6 6"/><circle cx="16" cy="8" r="2"/>
                </svg>
                Customize
            </button>
            <button class="btn btn--outline btn--sm" onclick="handleViewPrompt(${prompt.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
                View
            </button>
        </div>
    `;
    
    return card;
}

function getMoodGradient(mood) {
    const gradients = {
        'dramatic': 'linear-gradient(90deg, #e74c3c, #ff6b35)',
        'atmospheric': 'linear-gradient(90deg, #6c5ce7, #00cec9)',
        'contemplative': 'linear-gradient(90deg, #ffd700, #ffb347)',
        'vintage': 'linear-gradient(90deg, #ff8c42, #ffd700)',
        'nostalgic': 'linear-gradient(90deg, #ffb347, #ff8c42)',
        'moody': 'linear-gradient(90deg, #2d3548, #6c5ce7)',
        'modern nostalgic': 'linear-gradient(90deg, #ff6b35, #ffd700)',
        'warm': 'linear-gradient(90deg, #ff8c42, #ffb347)',
        'urban cinematic': 'linear-gradient(90deg, #2d3548, #00cec9)',
        'urban contemporary': 'linear-gradient(90deg, #00cec9, #6c5ce7)',
        'urban warm': 'linear-gradient(90deg, #ff6b35, #ff8c42)',
        'minimalist': 'linear-gradient(90deg, #ff8c42, #ffd700)',
        'high fashion': 'linear-gradient(90deg, #2d3548, #e74c3c)',
        'introspective': 'linear-gradient(90deg, #6c5ce7, #ffb347)',
        'tranquil': 'linear-gradient(90deg, #00cec9, #ffb347)',
        'dynamic': 'linear-gradient(90deg, #e74c3c, #ff6b35)',
        'mysterious': 'linear-gradient(90deg, #2d3548, #6c5ce7)',
        'film noir': 'linear-gradient(90deg, #2d3548, #e74c3c)'
    };
    
    return gradients[mood] || 'linear-gradient(90deg, #ff6b35, #ffd700)';
}

function handleSearch() {
    const query = elements.searchInput.value.toLowerCase().trim();
    filterPrompts();
}

function handleFilter() {
    filterPrompts();
}

function filterPrompts() {
    const query = elements.searchInput.value.toLowerCase().trim();
    const moodFilter = elements.moodFilter.value;
    const lightingFilter = elements.lightingFilter.value;
    const settingFilter = elements.settingFilter.value;
    
    state.filteredPrompts = state.prompts.filter(prompt => {
        const matchesSearch = !query || 
            prompt.title.toLowerCase().includes(query) ||
            prompt.description.toLowerCase().includes(query) ||
            prompt.tags.some(tag => tag.toLowerCase().includes(query));
            
        const matchesMood = !moodFilter || prompt.mood === moodFilter;
        const matchesLighting = !lightingFilter || prompt.lighting === lightingFilter;
        const matchesSetting = !settingFilter || prompt.setting === settingFilter;
        
        return matchesSearch && matchesMood && matchesLighting && matchesSetting;
    });
    
    renderGallery();
}

function clearFilters() {
    elements.searchInput.value = '';
    elements.moodFilter.value = '';
    elements.lightingFilter.value = '';
    elements.settingFilter.value = '';
    filterPrompts();
}

function handleRandomPrompt() {
    const randomPrompt = state.prompts[Math.floor(Math.random() * state.prompts.length)];
    handleViewPrompt(randomPrompt.id);
}

// Prompt Actions
function handleUsePrompt(id) {
    const prompt = state.prompts.find(p => p.id === id);
    if (prompt) {
        copyToClipboard(prompt.description);
        showToast('success', 'Prompt Copied', 'The prompt has been copied to your clipboard!');
    }
}

function handleCustomizePrompt(id) {
    const prompt = state.prompts.find(p => p.id === id);
    if (prompt) {
        state.currentPrompt = prompt;
        elements.basePromptSelect.value = id;
        handleBasePromptChange();
        switchTab('builder');
    }
}

function handleViewPrompt(id) {
    const prompt = state.prompts.find(p => p.id === id);
    if (prompt) {
        showPromptModal(prompt);
    }
}

// Builder Functions
function setupBuilder() {
    // Populate base prompt selector
    state.prompts.forEach(prompt => {
        const option = document.createElement('option');
        option.value = prompt.id;
        option.textContent = prompt.title;
        elements.basePromptSelect.appendChild(option);
    });
    
    // Setup customization options
    setupCustomizationOptions();
}

function setupCustomizationOptions() {
    setupOptionGrid('subjectOptions', customizationOptions.subjects, 'subject');
    setupOptionGrid('clothingOptions', customizationOptions.clothing, 'clothing');
    setupOptionGrid('lightingOptions', customizationOptions.lighting, 'lighting');
    setupOptionGrid('settingOptions', customizationOptions.settings, 'setting');
    setupOptionGrid('cameraOptions', [...customizationOptions.camera, ...['portrait prime', 'wide angle']], 'camera');
}

function setupOptionGrid(elementId, options, type) {
    const container = document.getElementById(elementId);
    
    options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => toggleCustomization(type, option, button);
        container.appendChild(button);
    });
}

function toggleCustomization(type, value, button) {
    if (type === 'subject' || type === 'lighting' || type === 'setting') {
        // Single selection
        const container = button.parentElement;
        container.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        state.customizations[type] = value;
    } else {
        // Multiple selection
        button.classList.toggle('active');
        if (!Array.isArray(state.customizations[type])) {
            state.customizations[type] = [];
        }
        
        const index = state.customizations[type].indexOf(value);
        if (index > -1) {
            state.customizations[type].splice(index, 1);
        } else {
            state.customizations[type].push(value);
        }
    }
    
    updatePreview();
}

function handleBasePromptChange() {
    const promptId = parseInt(elements.basePromptSelect.value);
    if (promptId) {
        const prompt = state.prompts.find(p => p.id === promptId);
        if (prompt) {
            state.currentPrompt = prompt;
            resetCustomizations();
            updatePreview();
        }
    } else {
        state.currentPrompt = null;
        elements.previewText.value = '';
    }
}

function resetCustomizations() {
    state.customizations = {
        subject: '',
        clothing: [],
        accessories: [],
        lighting: '',
        setting: '',
        camera: [],
        mood: ''
    };
    
    // Reset UI
    document.querySelectorAll('.option-btn.active').forEach(btn => {
        btn.classList.remove('active');
    });
}

function updatePreview() {
    if (!state.currentPrompt) {
        elements.previewText.value = 'Select a base prompt to start customizing...';
        return;
    }
    
    let customPrompt = state.currentPrompt.description;
    
    // Apply customizations
    if (state.customizations.subject) {
        customPrompt = customPrompt.replace(/\b(man|woman|person|young man|young woman)\b/gi, state.customizations.subject);
    }
    
    if (state.customizations.clothing.length > 0) {
        const clothingText = state.customizations.clothing.join(' and ');
        customPrompt = customPrompt.replace(/\b(blazer|sweater|jacket|coat|shirt|turtleneck)\b/gi, clothingText);
    }
    
    if (state.customizations.lighting) {
        customPrompt = customPrompt.replace(/\b(golden hour|harsh sunlight|moody.*light|natural daylight|sunset)\b/gi, state.customizations.lighting);
    }
    
    if (state.customizations.setting) {
        customPrompt = customPrompt.replace(/\b(urban|beach|studio|indoor|outdoor|street)\b/gi, state.customizations.setting);
    }
    
    if (state.customizations.camera.length > 0) {
        const cameraText = state.customizations.camera.join(', ');
        customPrompt += `, ${cameraText}`;
    }
    
    elements.previewText.value = customPrompt;
}

function handleCopyPreview() {
    const text = elements.previewText.value;
    if (text && text !== 'Select a base prompt to start customizing...') {
        copyToClipboard(text);
        showToast('success', 'Prompt Copied', 'The customized prompt has been copied to your clipboard!');
    }
}

function handleSavePrompt() {
    const text = elements.previewText.value;
    if (text && text !== 'Select a base prompt to start customizing...') {
        const title = prompt('Enter a title for this prompt:', `Custom ${state.currentPrompt ? state.currentPrompt.title : 'Prompt'}`);
        if (title) {
            const savedPrompt = {
                id: Date.now(),
                title: title,
                content: text,
                basePrompt: state.currentPrompt ? state.currentPrompt.title : 'Unknown',
                customizations: { ...state.customizations },
                createdAt: new Date().toISOString()
            };
            
            state.savedPrompts.push(savedPrompt);
            saveSavedPrompts();
            updateSavedCount();
            showToast('success', 'Prompt Saved', `"${title}" has been saved to your prompts!`);
        }
    }
}

function handleGenerateVariations() {
    if (!state.currentPrompt) {
        showToast('error', 'No Base Prompt', 'Please select a base prompt first.');
        return;
    }
    
    const variations = generatePromptVariations(elements.previewText.value);
    displayVariations(variations);
}

function generatePromptVariations(basePrompt) {
    const variations = [];
    const modifiers = [
        'Shot on film, vintage aesthetic, soft grain',
        'High contrast lighting, dramatic shadows',
        'Shallow depth of field, bokeh background',
        'Wide-angle lens, environmental context',
        'Color graded with teal and orange tones'
    ];
    
    const lightingOptions = ['golden hour', 'harsh sunlight', 'soft window light', 'moody neon lights'];
    const cameraAngles = ['low angle', 'high angle', 'eye level', 'dutch angle'];
    
    for (let i = 0; i < 4; i++) {
        let variation = basePrompt;
        
        // Add random modifiers
        const randomModifier = modifiers[Math.floor(Math.random() * modifiers.length)];
        const randomLighting = lightingOptions[Math.floor(Math.random() * lightingOptions.length)];
        const randomAngle = cameraAngles[Math.floor(Math.random() * cameraAngles.length)];
        
        variation += `. ${randomModifier}, ${randomLighting}, ${randomAngle} shot.`;
        
        variations.push(variation);
    }
    
    return variations;
}

function displayVariations(variations) {
    elements.variationsList.innerHTML = '';
    
    variations.forEach((variation, index) => {
        const variationItem = document.createElement('div');
        variationItem.className = 'variation-item';
        variationItem.innerHTML = `
            <p class="variation-text">${variation}</p>
            <div class="variation-actions">
                <button class="btn btn--sm btn--secondary" onclick="copyVariation('${variation.replace(/'/g, "\\'")}')">Copy</button>
                <button class="btn btn--sm btn--outline" onclick="useVariation('${variation.replace(/'/g, "\\'")}')">Use This</button>
            </div>
        `;
        elements.variationsList.appendChild(variationItem);
    });
    
    elements.variationsContainer.style.display = 'block';
}

function copyVariation(text) {
    copyToClipboard(text);
    showToast('success', 'Variation Copied', 'The prompt variation has been copied!');
}

function useVariation(text) {
    elements.previewText.value = text;
    showToast('info', 'Variation Applied', 'The variation has been applied to the preview.');
}

function handleResetBuilder() {
    elements.basePromptSelect.value = '';
    resetCustomizations();
    elements.previewText.value = 'Select a base prompt to start customizing...';
    elements.variationsContainer.style.display = 'none';
    state.currentPrompt = null;
}

// Saved Prompts Functions
function loadSavedPrompts() {
    // Use in-memory storage instead of localStorage due to sandbox restrictions
    // Prompts will persist during the session but not between page reloads
    if (!state.savedPrompts) {
        state.savedPrompts = [];
    }
}

function saveSavedPrompts() {
    // In-memory storage - prompts are saved in the session state
    // This maintains functionality within the current session
    console.log(`Saved ${state.savedPrompts.length} prompts to session memory`);
}

function updateSavedCount() {
    elements.savedCount.textContent = state.savedPrompts.length;
}

function renderSavedPrompts() {
    if (state.savedPrompts.length === 0) {
        elements.savedGrid.innerHTML = elements.emptyState.outerHTML;
        return;
    }
    
    elements.savedGrid.innerHTML = '';
    
    state.savedPrompts.forEach(prompt => {
        const card = createSavedPromptCard(prompt);
        elements.savedGrid.appendChild(card);
    });
}

function createSavedPromptCard(prompt) {
    const card = document.createElement('div');
    card.className = 'saved-card';
    
    const date = new Date(prompt.createdAt).toLocaleDateString();
    
    card.innerHTML = `
        <div class="saved-card-header">
            <h3 class="saved-card-title">${prompt.title}</h3>
            <span class="saved-card-date">${date}</span>
        </div>
        <div class="saved-card-content">${prompt.content}</div>
        <div class="card-metadata">
            <span class="metadata-item">Based on: ${prompt.basePrompt}</span>
        </div>
        <div class="saved-card-actions">
            <button class="btn btn--sm btn--primary" onclick="copyToClipboard('${prompt.content.replace(/'/g, "\\'")}')">Copy</button>
            <button class="btn btn--sm btn--secondary" onclick="editSavedPrompt(${prompt.id})">Edit</button>
            <button class="btn btn--sm btn--outline" onclick="deleteSavedPrompt(${prompt.id})">Delete</button>
        </div>
    `;
    
    return card;
}

function editSavedPrompt(id) {
    const prompt = state.savedPrompts.find(p => p.id === id);
    if (prompt) {
        const newTitle = prompt('Edit prompt title:', prompt.title);
        if (newTitle !== null && newTitle.trim()) {
            prompt.title = newTitle.trim();
            saveSavedPrompts();
            renderSavedPrompts();
            showToast('success', 'Prompt Updated', 'The prompt title has been updated.');
        }
    }
}

function deleteSavedPrompt(id) {
    if (confirm('Are you sure you want to delete this prompt?')) {
        state.savedPrompts = state.savedPrompts.filter(p => p.id !== id);
        saveSavedPrompts();
        updateSavedCount();
        renderSavedPrompts();
        showToast('success', 'Prompt Deleted', 'The prompt has been deleted.');
    }
}

function handleExportPrompts() {
    if (state.savedPrompts.length === 0) {
        showToast('error', 'No Prompts', 'You have no saved prompts to export.');
        return;
    }
    
    const content = state.savedPrompts.map(prompt => {
        return `Title: ${prompt.title}\nCreated: ${new Date(prompt.createdAt).toLocaleDateString()}\nBase Prompt: ${prompt.basePrompt}\n\n${prompt.content}\n\n${'='.repeat(80)}\n\n`;
    }).join('');
    
    downloadTextFile('cinematic-prompts.txt', content);
    showToast('success', 'Prompts Exported', 'Your prompts have been exported to a text file.');
}

function handleClearAllPrompts() {
    if (confirm('Are you sure you want to delete ALL saved prompts? This action cannot be undone.')) {
        state.savedPrompts = [];
        saveSavedPrompts();
        updateSavedCount();
        renderSavedPrompts();
        showToast('success', 'All Prompts Cleared', 'All saved prompts have been deleted.');
    }
}

// Modal Functions
function showPromptModal(prompt) {
    elements.modalTitle.textContent = prompt.title;
    elements.modalContent.innerHTML = `
        <div class="modal-prompt-content">
            <p><strong>Description:</strong></p>
            <div class="preview-content">
                <textarea class="preview-text" readonly>${prompt.description}</textarea>
            </div>
            <div style="margin-top: 20px;">
                <p><strong>Style Tags:</strong></p>
                <div class="card-tags">
                    ${prompt.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div style="margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 14px;">
                <div><strong>Mood:</strong> ${prompt.mood}</div>
                <div><strong>Lighting:</strong> ${prompt.lighting}</div>
                <div><strong>Setting:</strong> ${prompt.setting}</div>
                <div><strong>ID:</strong> #${prompt.id}</div>
            </div>
        </div>
    `;
    
    elements.modalActions.innerHTML = `
        <button class="btn btn--secondary" onclick="closeModal()">Close</button>
        <button class="btn btn--secondary" onclick="handleCustomizePrompt(${prompt.id}); closeModal();">Customize</button>
        <button class="btn btn--primary" onclick="handleUsePrompt(${prompt.id}); closeModal();">Copy Prompt</button>
    `;
    
    elements.modalOverlay.style.display = 'flex';
}

function closeModal() {
    elements.modalOverlay.style.display = 'none';
}

// Utility Functions
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).catch(err => {
            console.error('Failed to copy text: ', err);
            fallbackCopyTextToClipboard(text);
        });
    } else {
        fallbackCopyTextToClipboard(text);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
    }
    
    document.body.removeChild(textArea);
}

function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function showToast(type, title, message) {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    
    const icon = {
        success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>`,
        error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
        info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icon[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (toast.parentElement) {
                    elements.toastContainer.removeChild(toast);
                }
            }, 300);
        }
    }, 4000);
}

function handleKeyboardShortcuts(e) {
    // Ctrl/Cmd + K: Focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (state.currentTab === 'gallery') {
            elements.searchInput.focus();
        }
    }
    
    // Ctrl/Cmd + R: Random prompt
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        handleRandomPrompt();
    }
    
    // Ctrl/Cmd + C: Copy preview (in builder)
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && state.currentTab === 'builder' && document.activeElement === elements.previewText) {
        handleCopyPreview();
    }
    
    // Escape: Close modal
    if (e.key === 'Escape') {
        closeModal();
    }
    
    // Number keys 1-3: Switch tabs
    if (e.key >= '1' && e.key <= '3' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tabIndex = parseInt(e.key) - 1;
        const tabs = ['gallery', 'builder', 'saved'];
        if (tabs[tabIndex]) {
            switchTab(tabs[tabIndex]);
        }
    }
}

// CSS animation for toast removal
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Global functions for onclick handlers
window.handleUsePrompt = handleUsePrompt;
window.handleCustomizePrompt = handleCustomizePrompt;
window.handleViewPrompt = handleViewPrompt;
window.clearFilters = clearFilters;
window.copyVariation = copyVariation;
window.useVariation = useVariation;
window.editSavedPrompt = editSavedPrompt;
window.deleteSavedPrompt = deleteSavedPrompt;
window.copyToClipboard = copyToClipboard;
window.closeModal = closeModal;
window.switchTab = switchTab;
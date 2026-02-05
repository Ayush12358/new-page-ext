const DEFAULT_PANES = [
    'https://tasks.google.com/tasks/list/~starred',
    'https://keep.google.com/'
];

const elements = {
    panesContainer: document.getElementById('panesContainer'),
    settingsBtn: document.getElementById('settingsBtn'),
    settingsPanel: document.getElementById('settingsPanel'),
    paneList: document.getElementById('paneList'),
    addPaneBtn: document.getElementById('addPane'),
    saveBtn: document.getElementById('saveSettings'),
    resetBtn: document.getElementById('resetDefaults'),
    clock: document.getElementById('clock')
};

let panes = [];

// Initialize Dashboard
async function init() {
    const settings = await chrome.storage.local.get(['panes']);
    panes = settings.panes || DEFAULT_PANES;

    renderPanes();
    renderSettings();
    startClock();
}

// Render the actual iframes
function renderPanes() {
    elements.panesContainer.innerHTML = '';
    panes.forEach((url, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = `flex-1 relative group bg-zinc-950 ${index < panes.length - 1 ? 'border-r border-zinc-800/50' : ''}`;

        // Skeleton Loader
        const skeleton = document.createElement('div');
        skeleton.className = 'absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-950 transition-opacity duration-500';
        skeleton.innerHTML = `
            <div class="w-12 h-12 rounded-full border-2 border-zinc-800 border-t-indigo-500 animate-spin mb-4"></div>
            <div class="h-2 w-24 bg-zinc-800 rounded animate-pulse"></div>
        `;

        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.className = 'w-full h-full border-none opacity-0 transition-opacity duration-700';
        iframe.loading = 'eager';

        iframe.onload = () => {
            skeleton.style.opacity = '0';
            iframe.style.opacity = '1';
            setTimeout(() => skeleton.remove(), 500);
        };

        const focusBorder = document.createElement('div');
        focusBorder.className = 'absolute inset-0 pointer-events-none border-2 border-transparent group-focus-within:border-indigo-500/30 transition-colors z-20';

        wrapper.appendChild(skeleton);
        wrapper.appendChild(iframe);
        wrapper.appendChild(focusBorder);
        elements.panesContainer.appendChild(wrapper);
    });
}

// Render the settings inputs
function renderSettings() {
    elements.paneList.innerHTML = '';
    panes.forEach((url, index) => {
        addPaneInput(url, index);
    });
}

function addPaneInput(url = '', index = null) {
    const div = document.createElement('div');
    div.className = 'flex items-center gap-2 group';

    const input = document.createElement('input');
    input.type = 'text';
    input.value = url;
    input.placeholder = 'https://...';
    input.className = 'flex-1 bg-zinc-950 border border-zinc-700/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all';

    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    removeBtn.className = 'p-2 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all';
    removeBtn.onclick = () => {
        div.remove();
    };

    div.appendChild(input);
    div.appendChild(removeBtn);
    elements.paneList.appendChild(div);
}

// Clock
function startClock() {
    const update = () => {
        const now = new Date();
        elements.clock.textContent = now.toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };
    update();
    setInterval(update, 1000);
}

// Event Listeners
elements.settingsBtn.onclick = (e) => {
    e.stopPropagation();
    elements.settingsPanel.classList.toggle('hidden');
};

document.onclick = (e) => {
    if (!elements.settingsPanel.contains(e.target) && e.target !== elements.settingsBtn) {
        elements.settingsPanel.classList.add('hidden');
    }
};

elements.addPaneBtn.onclick = () => addPaneInput();

elements.saveBtn.onclick = async () => {
    const inputs = elements.paneList.querySelectorAll('input');
    const newPanes = Array.from(inputs).map(i => i.value.trim()).filter(v => v !== '');

    if (newPanes.length === 0) return;

    panes = newPanes;
    await chrome.storage.local.set({ panes });

    renderPanes();
    elements.settingsPanel.classList.add('hidden');
};

elements.resetBtn.onclick = () => {
    panes = DEFAULT_PANES;
    renderSettings();
};

init();

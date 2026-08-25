// 1. Navigation Controller (Tab Switcher Engine)
function switchTab(targetTabId) {
    // Switch Active Navigation Menu Highlights
    document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // Switch Active Visibility Workspace Views
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active-tab'));
    document.getElementById(`${targetTabId}-tab`).classList.add('active-tab');

    // Print System Activity Message Log
    pushSystemLog(`Navigated to system node: [${targetTabId.toUpperCase()}]`);
}

// 2. Interactive System Log Appender
function pushSystemLog(messageText) {
    const logBox = document.getElementById('logBox');
    const newLogLine = document.createElement('p');
    newLogLine.className = 'log-entry';
    newLogLine.textContent = `> ${messageText}`;
    
    logBox.appendChild(newLogLine);
    logBox.scrollTop = logBox.scrollHeight; // Auto-scroll to the bottom of logs
}

// 3. Metric Card Micro-interaction Animation Trigger
function triggerMetricFlash(cardElement) {
    cardElement.style.borderColor = 'var(--system-green)';
    pushSystemLog(`Diagnostic query dispatched for ${cardElement.querySelector('.metric-label').textContent}`);
    
    setTimeout(() => {
        cardElement.style.borderColor = 'var(--glass-border)';
    }, 400);
}

// 4. Interactive Node Module Selection Multi-State 
function activateModule(moduleCardElement, moduleTitleName) {
    document.querySelectorAll('.module-card').forEach(card => card.classList.remove('activated'));
    moduleCardElement.classList.add('activated');
    pushSystemLog(`Data Link Secured: ${moduleTitleName}`);
}

// 5. Advanced Simulated Interactive Code Compiler
let compilationStepIndex = 0;
const compilerLinesArray = [
    "> Injecting structural matrix parameters...",
    "> Establishing handshakes with node networks...",
    "> Running optimization checks on local assets...",
    "> Status 200: Compilation Successful. System is running flawlessly!"
];

function simulateCompilation() {
    const consoleBody = document.getElementById('consoleBody');
    
    if (compilationStepIndex === 0) {
        consoleBody.innerHTML = ''; // Wipe out baseline instructions clean
    }

    if (compilationStepIndex < compilerLinesArray.length) {
        const commandLine = document.createElement('p');
        
        // Color code the final message lines dynamically
        if (compilationStepIndex === compilerLinesArray.length - 1) {
            commandLine.className = 'text-green';
        } else {
            commandLine.className = 'text-beige';
        }
        
        commandLine.textContent = compilerLinesArray[compilationStepIndex];
        consoleBody.appendChild(commandLine);
        
        pushSystemLog(`Compiler compilation trace line fired: [${compilationStepIndex + 1}]`);
        compilationStepIndex++;
    } else {
        // Reset process state loop cleanly 
        compilationStepIndex = 0;
        consoleBody.innerHTML = '<p class="text-fade">// Console flushed clean. Ready for new compilation runtime.</p>';
        pushSystemLog("Mainframe injection logs flushed clean.");
    }
}

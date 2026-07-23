// Self-contained content script for LeetNotes AI

console.log('[LeetNotes AI] Content script loaded');

const API_URL = 'http://localhost:8080/api/generate';

interface NotesRequest {
  title: string;
  description: string;
  language: string;
  code: string;
}

async function callGenerateApi(request: NotesRequest): Promise<string> {
  console.log('[LeetNotes AI] Sending API request', request);
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error('[LeetNotes AI] API error response:', text);
    throw new Error(`API request failed with status ${response.status}: ${text}`);
  }

  const data = await response.json();
  console.log('[LeetNotes AI] API response received');
  return data.notes;
}

function extractProblemTitle(): string {
  // Current LeetCode UI
  const el = document.querySelector('[data-cy="question-title"]');
  if (el) return el.textContent?.trim() || '';
  const titleDiv = document.querySelector('.text-title-large');
  if (titleDiv) return titleDiv.textContent?.trim() || '';
  // Try the h4 element with problem title
  const h4 = document.querySelector('h4');
  if (h4 && h4.textContent?.match(/\d+\..+/)) return h4.textContent.trim();
  return '';
}

function extractProblemDescription(): string {
  // Current LeetCode UI - look for the description panel
  const desc = document.querySelector('[class*="description"]');
  if (desc) {
    const content = desc.querySelector('[class*="content"]');
    if (content) return content.textContent?.trim() || '';
    return desc.textContent?.trim() || '';
  }
  // Try the main content area
  const main = document.querySelector('.elfjS') || document.querySelector('[data-track-load="description_content"]');
  if (main) return main.textContent?.trim() || '';
  return '';
}

function extractEditorCode(): string {
  // Current LeetCode uses Monaco editor with view-lines
  const lines = document.querySelectorAll('.view-line');
  if (lines.length > 0) {
    const code: string[] = [];
    lines.forEach((l) => code.push(l.textContent || ''));
    console.log('[LeetNotes AI] Found editor lines:', lines.length);
    return code.join('\n');
  }
  return '';
}

function extractProgrammingLanguage(): string {
  // Current LeetCode UI
  const triggers = document.querySelectorAll('[class*="trigger"]');
  for (const t of triggers) {
    if (t.textContent && ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'Go', 'Rust', 'Ruby'].some(lang => t.textContent?.includes(lang))) {
      return t.textContent.trim();
    }
  }
  // Try the language select button
  const select = document.querySelector('[class*="language"]');
  if (select) return select.textContent?.trim() || '';
  // Try ant-design select
  const antSelect = document.querySelector('.ant-select-selection-item');
  if (antSelect) return antSelect.textContent?.trim() || '';
  return 'Unknown';
}

function setNativeValue(element: HTMLTextAreaElement | HTMLInputElement, value: string) {
  const valueSetter = Object.getOwnPropertyDescriptor(element, 'value')?.set;
  const prototype = Object.getPrototypeOf(element);
  const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;

  if (prototypeValueSetter && valueSetter !== prototypeValueSetter) {
    prototypeValueSetter.call(element, value);
  } else if (valueSetter) {
    valueSetter.call(element, value);
  } else {
    element.value = value;
  }
  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
}

function openNotesSection(): void {
  // 1. Check if note editor is already open and visible
  const existingTextarea = document.querySelector('textarea[placeholder*="Type here"], textarea[placeholder*="Markdown"]');
  if (existingTextarea && (existingTextarea as HTMLElement).clientHeight > 0) {
    console.log('[LeetNotes AI] Note editor is already open and visible');
    return;
  }

  // 2. Explicit data attribute or ID selectors
  const cyTab = document.querySelector('[data-cy="notes-tab"], [data-track-load="description_tab_note"]');
  if (cyTab && cyTab instanceof HTMLElement && !cyTab.closest('a')) {
    cyTab.click();
    console.log('[LeetNotes AI] Notes tab clicked via data attribute');
    return;
  }

  // 3. Find problem tab header bar (container that holds "Description", "Editorial", "Submissions")
  const descElements = Array.from(document.querySelectorAll('button, div, span')).filter(
    (el) => el.textContent?.trim() === 'Description' || el.textContent?.trim() === 'Editorial' || el.textContent?.trim() === 'Solutions'
  );

  for (const descEl of descElements) {
    const tabHeaderBar = descEl.closest('[role="tablist"]') || descEl.parentElement?.parentElement || descEl.parentElement;
    if (tabHeaderBar) {
      const candidateTabs = tabHeaderBar.querySelectorAll('button, div, span');
      for (const candidate of Array.from(candidateTabs)) {
        if (candidate.closest('a') || candidate instanceof HTMLAnchorElement) continue;

        const text = candidate.textContent?.trim().toLowerCase() || '';
        if ((text === 'note' || text === 'notes' || text.startsWith('note')) && text.length < 20) {
          if (candidate instanceof HTMLElement) {
            candidate.click();
            console.log('[LeetNotes AI] Clicked Note tab element in header bar:', candidate);
            return;
          }
        }
      }
    }
  }

  // 4. Fallback search among strictly non-link elements
  const allCandidates = document.querySelectorAll('button, div[role="tab"], div[class*="tab"]');
  for (const el of Array.from(allCandidates)) {
    if (el.closest('a') || el instanceof HTMLAnchorElement) continue;

    const text = el.textContent?.trim().toLowerCase() || '';
    if ((text === 'note' || text === 'notes' || text.startsWith('note')) && text.length < 20) {
      if (el instanceof HTMLElement) {
        el.click();
        console.log('[LeetNotes AI] Clicked non-link Note tab element:', el);
        return;
      }
    }
  }

  console.log('[LeetNotes AI] Could not find problem notes tab element');
}

function pasteIntoNotesEditor(notes: string): void {
  // 1. Primary target: Textarea with "Type here" or "Markdown" placeholder
  const placeholderTextarea = document.querySelector('textarea[placeholder*="Type here"], textarea[placeholder*="Markdown"], textarea[placeholder*="type"]') as HTMLTextAreaElement | null;
  if (placeholderTextarea) {
    setNativeValue(placeholderTextarea, notes);
    console.log('[LeetNotes AI] Pasted into placeholder textarea');
    return;
  }

  // 2. Data-cy notes editor
  const cyEditor = document.querySelector('[data-cy="notes-editor"] textarea') as HTMLTextAreaElement | null;
  if (cyEditor) {
    setNativeValue(cyEditor, notes);
    console.log('[LeetNotes AI] Pasted into data-cy notes editor');
    return;
  }

  // 3. Any visible textarea on the page
  const allTextareas = Array.from(document.querySelectorAll('textarea'));
  for (const ta of allTextareas) {
    if (ta.offsetParent !== null || ta.clientHeight > 0) {
      setNativeValue(ta, notes);
      console.log('[LeetNotes AI] Pasted into visible textarea');
      return;
    }
  }

  // 4. Contenteditable divs
  const editables = document.querySelectorAll('[contenteditable="true"]');
  for (const div of Array.from(editables)) {
    if (div instanceof HTMLElement && (div.closest('[class*="note"]') || div.closest('[class*="editor"]'))) {
      div.focus();
      div.innerText = notes;
      div.dispatchEvent(new Event('input', { bubbles: true }));
      div.dispatchEvent(new Event('change', { bubbles: true }));
      console.log('[LeetNotes AI] Pasted into contenteditable element');
      return;
    }
  }

  // 5. CodeMirror / Monaco editor in note panel
  const cmContent = document.querySelector('.cm-content, .monaco-editor [contenteditable="true"]');
  if (cmContent && cmContent instanceof HTMLElement) {
    cmContent.focus();
    cmContent.innerText = notes;
    cmContent.dispatchEvent(new Event('input', { bubbles: true }));
    cmContent.dispatchEvent(new Event('change', { bubbles: true }));
    console.log('[LeetNotes AI] Pasted into CodeMirror/Monaco editor');
    return;
  }

  console.log('[LeetNotes AI] Could not find notes editor to paste');
}

async function handleGenerateNotes(): Promise<string> {
  console.log('[LeetNotes AI] Starting note generation...');

  const title = extractProblemTitle();
  const description = extractProblemDescription();
  const language = extractProgrammingLanguage();
  const code = extractEditorCode();

  console.log('[LeetNotes AI] Extracted data:', { 
    title: title.substring(0, 80), 
    descriptionLength: description.length,
    language, 
    codeLength: code.length 
  });

  if (!title && !description) {
    throw new Error('Could not find LeetCode problem data. Make sure you are on a LeetCode problem page.');
  }

  const notes = await callGenerateApi({ title, description, language, code });
  console.log('[LeetNotes AI] Notes generated successfully');

  openNotesSection();
  await new Promise((resolve) => setTimeout(resolve, 500));
  pasteIntoNotesEditor(notes);

  return notes;
}

function getProblemData() {
  const title = extractProblemTitle();
  const description = extractProblemDescription();
  const language = extractProgrammingLanguage();
  const code = extractEditorCode();

  console.log('[LeetNotes AI] Extracted problem data:', {
    title: title.substring(0, 80),
    descriptionLength: description.length,
    language,
    codeLength: code.length,
  });

  if (!title && !description) {
    throw new Error('Could not find LeetCode problem data. Make sure you are on a LeetCode problem page.');
  }

  return { title, description, language, code };
}

async function handlePasteNotes(notes: string): Promise<void> {
  openNotesSection();
  await new Promise((resolve) => setTimeout(resolve, 500));
  pasteIntoNotesEditor(notes);
}

// Listen for messages from the popup
chrome.runtime.onMessage.addListener(
  (message: any, _sender: chrome.runtime.MessageSender, sendResponse: (response: any) => void) => {
    console.log('[LeetNotes AI] Message received:', message.type);

    if (message.type === 'GET_PROBLEM_DATA') {
      try {
        const data = getProblemData();
        sendResponse({ success: true, data });
      } catch (error: any) {
        console.error('[LeetNotes AI] Error extracting problem data:', error.message);
        sendResponse({ success: false, error: error.message });
      }
      return true;
    }

    if (message.type === 'PASTE_NOTES') {
      handlePasteNotes(message.notes)
        .then(() => sendResponse({ success: true }))
        .catch((error: any) => sendResponse({ success: false, error: error.message }));
      return true;
    }

    if (message.type === 'GENERATE_NOTES') {
      handleGenerateNotes()
        .then((notes) => {
          console.log('[LeetNotes AI] Success, sending response');
          sendResponse({ success: true, notes });
        })
        .catch((error) => {
          console.error('[LeetNotes AI] Error:', error.message);
          sendResponse({ success: false, error: error.message });
        });
      return true;
    }
  }
);

export interface ProblemData {
  title: string;
  description: string;
  language: string;
  code: string;
}

export function extractProblemTitle(): string {
  const titleElement = document.querySelector('[data-cy="question-title"]');
  if (titleElement) {
    return titleElement.textContent?.trim() || '';
  }

  // Fallback: look for title in the description div
  const descDiv = document.querySelector('.description__24sA');
  if (descDiv) {
    const title = descDiv.querySelector('div:first-child');
    return title?.textContent?.trim() || '';
  }

  return '';
}

export function extractProblemDescription(): string {
  const descriptionElement = document.querySelector('.content__u3I1');
  if (descriptionElement) {
    return descriptionElement.textContent?.trim() || '';
  }

  // Fallback: look for description in the problem statement
  const problemDiv = document.querySelector('[data-key="description-content"]');
  if (problemDiv) {
    return problemDiv.textContent?.trim() || '';
  }

  return '';
}

export function extractEditorCode(): string {
  // Try to get code from the Monaco editor
  const editorLines = document.querySelectorAll('.view-line');
  if (editorLines.length > 0) {
    const codeLines: string[] = [];
    editorLines.forEach((line) => {
      codeLines.push(line.textContent || '');
    });
    return codeLines.join('\n');
  }

  // Fallback: look for textarea or code element
  const codeElement = document.querySelector('.CodeMirror-code');
  if (codeElement) {
    return codeElement.textContent?.trim() || '';
  }

  return '';
}

export function extractProgrammingLanguage(): string {
  const languageElement = document.querySelector('[data-cy="lang-select"]');
  if (languageElement) {
    return languageElement.textContent?.trim() || '';
  }

  // Fallback: look for language button/indicator
  const langBtn = document.querySelector('.ant-select-selection-item');
  if (langBtn) {
    return langBtn.textContent?.trim() || '';
  }

  return 'Unknown';
}

export function openNotesSection(): void {
  // Try to find and click the Notes tab/button
  const notesTab = document.querySelector('[data-cy="notes-tab"]');
  if (notesTab && notesTab instanceof HTMLElement) {
    notesTab.click();
    return;
  }

  // Fallback: look for notes button by text
  const allButtons = document.querySelectorAll('button');
  for (const button of allButtons) {
    if (button.textContent?.trim().toLowerCase().includes('notes')) {
      button.click();
      return;
    }
  }
}

export function pasteIntoNotesEditor(notes: string): void {
  // Try to find the notes textarea or editor
  const notesEditor = document.querySelector('[data-cy="notes-editor"] textarea');
  if (notesEditor && notesEditor instanceof HTMLTextAreaElement) {
    notesEditor.value = notes;
    notesEditor.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }

  // Fallback: look for any textarea in the notes section
  const allTextareas = document.querySelectorAll('textarea');
  for (const textarea of allTextareas) {
    if (isNotesTextarea(textarea)) {
      textarea.value = notes;
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
  }

  // Alternative: try to use contenteditable div
  const noteDivs = document.querySelectorAll('[contenteditable="true"]');
  for (const div of noteDivs) {
    if (isNotesEditor(div)) {
      div.textContent = notes;
      div.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
  }
}

function isNotesTextarea(element: HTMLTextAreaElement): boolean {
  const parent = element.closest('[class*="note"]');
  return parent !== null;
}

function isNotesEditor(element: Element): boolean {
  const parent = element.closest('[class*="note"]');
  return parent !== null;
}
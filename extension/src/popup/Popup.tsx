import React, { useState } from 'react';
import { generateNotes } from '../api/api';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface PopupProps {}

const Popup: React.FC<PopupProps> = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerateNotes = async () => {
    setStatus('loading');
    setErrorMessage('');
    setNotes('');
    setCopied(false);

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      if (!tab.id) {
        throw new Error('Could not find active tab');
      }

      // Step 1: Extract data from content script
      const dataResponse = await chrome.tabs.sendMessage(tab.id, { type: 'GET_PROBLEM_DATA' });
      if (!dataResponse || !dataResponse.success) {
        throw new Error(dataResponse?.error || 'Failed to extract problem data from LeetCode page.');
      }

      // Step 2: Fetch AI notes from Backend API (bypasses LeetCode's page CSP)
      const res = await generateNotes(dataResponse.data);
      const generatedNotes = res.notes || '';
      setNotes(generatedNotes);

      // Step 3: Send generated notes back to content script to paste into editor
      await chrome.tabs.sendMessage(tab.id, { type: 'PASTE_NOTES', notes: generatedNotes });

      setStatus('success');
    } catch (error) {
      setStatus('error');
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('An unexpected error occurred');
      }
    }
  };

  const handleCopy = () => {
    if (notes) {
      navigator.clipboard.writeText(notes);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="popup-container">
      <h1 className="popup-title">LeetNotes AI</h1>

      <button
        className="generate-button"
        onClick={handleGenerateNotes}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Generating...' : 'Generate Notes'}
      </button>

      {status === 'loading' && (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      )}

      {status === 'error' && (
        <p className="error-message">{errorMessage}</p>
      )}

      {notes && (
        <div className="notes-preview-container">
          <div className="notes-header">
            <button className="copy-button" onClick={handleCopy}>
              {copied ? 'Copied! ✓' : 'Copy Notes 📋'}
            </button>
          </div>
          <textarea
            className="notes-textarea"
            value={notes}
            readOnly
            rows={8}
          />
        </div>
      )}
    </div>
  );
};

export default Popup;
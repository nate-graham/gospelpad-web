'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { CSSProperties, FormEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createNote, NOTE_TYPES, updateNote, type NoteInput, type NoteRecord } from '@/lib/notes';
import { upsertPrayerRequest, type PrayerRequestStatus } from '@/lib/prayer-requests';
import { createRecordingSignedUrl, formatTranscriptText, transcribeRecording } from '@/lib/transcription';
import {
  DEFAULT_NOTE_TYPE,
  getNoteTypePlaceholders,
  supportsSpeakerField,
} from '@/components/notes/note-utils';
import { ScriptureReferencePreview } from '@/components/notes/scripture-reference-preview';
import { ScriptureSearchPanel } from '@/components/notes/scripture-search-panel';
import { insertTextIntoEditable, readPlainTextFromEditor, ScriptureEditableField } from '@/components/notes/scripture-editable-field';
import { NoteClipsList } from '@/components/notes/note-clips-list';
import { findScriptureReferences } from '@/lib/scripture-references';
import { fetchScriptureByReference, formatScriptureTextForInsertion } from '@/lib/scripture';
import { normaliseNoteText, splitNoteIntoBlocks } from '@/components/notes/scripture-reference-text';
import { format } from 'date-fns';

type NoteFormProps = {
  mode: 'create' | 'edit';
  note?: NoteRecord | null;
  onSaveOverride?: (payload: NoteInput) => Promise<string | void>;
  cancelHref?: string;
  editEyebrow?: string;
  editTitle?: string;
  editDescription?: string;
};

type DraftState = NoteInput;
type NoteClip = NonNullable<NoteRecord['clips']>[number];

function getDraftStorageKey(mode: 'create' | 'edit', noteId?: string) {
  return mode === 'create' ? 'gospelpad-web-note-draft:new' : `gospelpad-web-note-draft:${noteId ?? 'unknown'}`;
}

export function NoteForm({
  mode,
  note,
  onSaveOverride,
  cancelHref,
  editEyebrow,
}: NoteFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bodyRef = useRef<HTMLDivElement | null>(null);
  // Where the caret was in the body, so a verse found in the search panel goes in at that spot.
  const lastBodyRangeRef = useRef<Range | null>(null);

  useEffect(() => {
    const remember = () => {
      const selection = window.getSelection();
      const editor = bodyRef.current;
      if (!selection || selection.rangeCount === 0 || !editor || !editor.contains(selection.anchorNode)) return;
      lastBodyRangeRef.current = selection.getRangeAt(0).cloneRange();
    };
    document.addEventListener('selectionchange', remember);
    return () => document.removeEventListener('selectionchange', remember);
  }, []);
  const lastDetectedReferenceRef = useRef<string | null>(null);
  const initialState = useMemo<DraftState>(
    () => ({
      title: note?.title ?? '',
      body: note?.body ?? '',
      speaker: note?.speaker ?? '',
      clips: note?.clips ?? undefined,
      type: NOTE_TYPES.includes((note?.type ?? '') as (typeof NOTE_TYPES)[number])
        ? (note?.type as (typeof NOTE_TYPES)[number])
        : DEFAULT_NOTE_TYPE,
      isLucidDream: Boolean(note?.is_lucid_dream),
      dreamRole: note?.dream_role === 'involved' ? 'involved' : 'observing',
      prayerStatus: note?.type === 'Prayer Requests' && note?.status === 'Answered' ? 'Answered' : 'Ongoing',
      prayerRequestId: note?.prayer_request_id ?? null,
    }),
    [note]
  );

  const [form, setForm] = useState<DraftState>(initialState);
  const [loadingDraft, setLoadingDraft] = useState(true);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeReference, setActiveReference] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const topbarRef = useRef<HTMLDivElement | null>(null);
  const surfaceRef = useRef<HTMLElement | null>(null);

  // The formatting toolbar sticks just under the verse bar, whatever height that bar is.
  useEffect(() => {
    const bar = topbarRef.current;
    const surface = surfaceRef.current;
    if (!bar || !surface || typeof ResizeObserver === 'undefined') return;
    const update = () => {
      // On phones the app's own top bar is sticky too: sit just under it.
      const mobileBar = document.querySelector<HTMLElement>('.gp-mobile-bar');
      const offset = mobileBar && getComputedStyle(mobileBar).display !== 'none' ? mobileBar.offsetHeight : 0;
      surface.style.setProperty('--note-sticky-top', `${offset}px`);
      surface.style.setProperty('--note-topbar-h', `${bar.offsetHeight}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  });

  // Keep the selected verse chip in view inside the scrolling strip.
  const chipsRef = useRef<HTMLDivElement | null>(null);

  const draftKey = getDraftStorageKey(mode, note?.id);
  const handoffMessage = useMemo(() => {
    if (mode !== 'edit') return null;
    if (searchParams.get('dictated') === '1') {
      return 'Transcription imported. Review the note, make any edits you want, then save to finalize it.';
    }
    if (searchParams.get('copied') === '1') {
      const source = searchParams.get('from');
      if (source === 'group-share') {
        return 'This note was copied from a group note or shared group surface. Edit it here to make it your own.';
      }
      if (source === 'direct-share') {
        return 'This note was copied from a note shared directly with you. Edit it here to keep your own version.';
      }
      if (source === 'personal-note') {
        return 'This note was duplicated from one of your existing notes. Edit it here before saving your new version.';
      }
      return 'This note was copied into your personal library. Edit it here before saving.';
    }
    return null;
  }, [mode, searchParams]);

  useEffect(() => {
    setForm(initialState);
  }, [initialState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const raw = window.localStorage.getItem(draftKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DraftState>;
        setForm({
          title: typeof parsed.title === 'string' ? parsed.title : initialState.title,
          body: typeof parsed.body === 'string' ? parsed.body : initialState.body,
          speaker: typeof parsed.speaker === 'string' ? parsed.speaker : initialState.speaker,
          clips:
            Array.isArray(parsed.clips)
              ? parsed.clips
              : initialState.clips,
          type: NOTE_TYPES.includes((parsed.type ?? '') as (typeof NOTE_TYPES)[number])
            ? (parsed.type as (typeof NOTE_TYPES)[number])
            : initialState.type,
          isLucidDream:
            typeof parsed.isLucidDream === 'boolean' ? parsed.isLucidDream : initialState.isLucidDream,
          dreamRole:
            parsed.dreamRole === 'involved' || parsed.dreamRole === 'observing'
              ? parsed.dreamRole
              : initialState.dreamRole,
          prayerStatus:
            parsed.prayerStatus === 'Answered' || parsed.prayerStatus === 'Ongoing'
              ? parsed.prayerStatus
              : initialState.prayerStatus,
          prayerRequestId:
            typeof parsed.prayerRequestId === 'string' || parsed.prayerRequestId === null
              ? parsed.prayerRequestId
              : initialState.prayerRequestId,
        });
      }
    } catch {
    } finally {
      setLoadingDraft(false);
    }
  }, [draftKey, initialState]);

  useEffect(() => {
    if (typeof window === 'undefined' || loadingDraft) return;

    window.localStorage.setItem(draftKey, JSON.stringify(form));
  }, [draftKey, form, loadingDraft]);

  const detectedReferences = useMemo(() => findScriptureReferences(form.body), [form.body]);
  const orderedDetectedReferences = useMemo(() => [...detectedReferences].reverse(), [detectedReferences]);

  useEffect(() => {
    const newestReference = orderedDetectedReferences[0] ?? null;
    const previousNewestReference = lastDetectedReferenceRef.current;

    if (!newestReference) {
      lastDetectedReferenceRef.current = null;
      setActiveReference(null);
      return;
    }

    if (newestReference !== previousNewestReference) {
      setActiveReference(newestReference);
    }

    lastDetectedReferenceRef.current = newestReference;
  }, [orderedDetectedReferences]);
  const placeholders = useMemo(() => getNoteTypePlaceholders(form.type), [form.type]);
  const isDreamNote = form.type === 'Dream';
  const isPrayerRequest = form.type === 'Prayer Requests';
  const showSpeakerField = supportsSpeakerField(form.type);

  const onChange = <K extends keyof DraftState>(key: K, value: DraftState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const clearDraft = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(draftKey);
    }
    setForm(initialState);
  };

  const transcribeSavedClip = async (clip: NoteClip) => {
    const clipUrl = /^https?:\/\//i.test(clip.uri) ? clip.uri : await createRecordingSignedUrl(clip.uri);
    const result = await transcribeRecording(clipUrl, clip.uri);
    const transcript = formatTranscriptText(result.text?.trim() || '');

    if (!transcript) {
      throw new Error('No transcription text was returned for this clip.');
    }

    setForm((current) => ({
      ...current,
      body: current.body.trim() ? `${current.body.trimEnd()}\n\n${transcript}` : transcript,
    }));
  };

  const insertScripture = (payload: string) => {
    const editor = bodyRef.current;

    if (!editor) {
      setForm((current) => ({
        ...current,
        body: current.body ? `${current.body.trimEnd()}\n${payload}` : payload,
      }));
      return;
    }

    const saved = lastBodyRangeRef.current;
    if (saved && editor.contains(saved.startContainer) && !editor.contains(window.getSelection()?.anchorNode ?? null)) {
      editor.focus();
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(saved);
    }

    // A blank line after the passage keeps what follows out of the verse.
    insertTextIntoEditable(editor, form.body.trim() ? `\n${payload}\n\n` : `${payload}\n\n`);

    setForm((current) => ({
      ...current,
      body: readPlainTextFromEditor(editor).trimEnd(),
    }));
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      let nextPrayerRequestId = form.prayerRequestId ?? null;

      if (form.type === 'Prayer Requests') {
        nextPrayerRequestId = await upsertPrayerRequest({
          id: form.prayerRequestId ?? undefined,
          title: form.title,
          body: form.body,
          status: form.prayerStatus ?? 'Ongoing',
          groupId: null,
          shared: false,
          accepted: false,
        });
      }

      const payload = {
        ...form,
        prayerRequestId: nextPrayerRequestId,
      };

      if (mode === 'create') {
        const noteId = await createNote(payload);
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(draftKey);
        }
        router.replace(`/notes/${noteId}?created=1`);
        return;
      }

      if (!note?.id) {
        throw new Error('This note could not be loaded for editing.');
      }

      if (onSaveOverride) {
        const redirectTo = await onSaveOverride(payload);
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(draftKey);
        }
        router.replace(redirectTo ?? `/notes/${note.id}?updated=1`);
        return;
      }

      await updateNote(note.id, payload);
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(draftKey);
      }
      router.replace(`/notes/${note.id}?updated=1`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to save note.');
      setPending(false);
      return;
    }
  };

  // References whose verse text is already in the note (as a styled verse).
  const insertedReferences = useMemo(() => {
    const set = new Set<string>();
    splitNoteIntoBlocks(form.body).forEach((block) => {
      if (block.kind === 'verse') findScriptureReferences(block.reference).forEach((reference) => set.add(reference));
    });
    return set;
  }, [form.body]);
  const [quickInserting, setQuickInserting] = useState<string | null>(null);
  // Translation for quick insert and search: KJV or WEB, remembered on this device.
  const [verseTranslation, setVerseTranslation] = useState<'KJV' | 'WEB'>('WEB');
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('gospelpad-verse-translation');
      if (saved === 'KJV' || saved === 'WEB') setVerseTranslation(saved);
    } catch {
      // Storage unavailable: keep the default.
    }
  }, []);
  const chooseTranslation = (value: 'KJV' | 'WEB') => {
    setVerseTranslation(value);
    try {
      window.localStorage.setItem('gospelpad-verse-translation', value);
    } catch {
      // Not remembered this time.
    }
  };
  const [quickError, setQuickError] = useState<string | null>(null);

  /** Fetch a mentioned verse and put it on its own line straight after the line that mentions it. */
  const quickInsertVerse = async (reference: string) => {
    setQuickInserting(reference);
    setQuickError(null);
    try {
      const result = await fetchScriptureByReference(reference, verseTranslation);
      const payload = formatScriptureTextForInsertion(result);
      setForm((current) => {
        const lines = normaliseNoteText(current.body).split('\n');
        const verseLines = new Set<number>();
        splitNoteIntoBlocks(current.body).forEach((block) => {
          if (block.kind !== 'verse' || !block.lines) return;
          for (let line = block.lines.start; line < block.lines.end; line += 1) verseLines.add(line);
        });
        let mention = -1;
        lines.forEach((line, index) => {
          if (mention === -1 && !verseLines.has(index) && findScriptureReferences(line).includes(reference)) mention = index;
        });
        if (mention === -1) {
          return { ...current, body: current.body.trim() ? `${current.body.trimEnd()}\n${payload}` : payload };
        }
        const after = lines[mention + 1];
        const insert = payload.split('\n');
        // A blank line after the passage keeps the next line out of the verse.
        if (after !== undefined && after.trim()) insert.push('');
        lines.splice(mention + 1, 0, ...insert);
        return { ...current, body: lines.join('\n') };
      });
      setActiveReference(reference);
    } catch (insertError) {
      setQuickError(insertError instanceof Error ? insertError.message : `Couldn’t fetch ${reference}.`);
    } finally {
      setQuickInserting(null);
    }
  };

  const selectedChip = activeReference ?? orderedDetectedReferences[0] ?? null;
  useEffect(() => {
    const strip = chipsRef.current;
    if (!strip || !selectedChip) return;
    const chip = Array.from(strip.querySelectorAll<HTMLElement>('[data-reference]')).find((node) => node.dataset.reference === selectedChip);
    if (!chip) return;
    const left = chip.offsetLeft - strip.offsetLeft;
    if (left < strip.scrollLeft || left + chip.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: Math.max(0, left - 24), behavior: 'smooth' });
    }
  }, [selectedChip, detectedReferences.length]);

  const hasEditorRail = Boolean(activeReference ?? orderedDetectedReferences[0]) || Boolean(note?.clips?.length);

  return (
    <div className="page-section">
      {loadingDraft ? (
        <section className="loading-state status-message" role="status" aria-live="polite">
          <strong>Loading draft…</strong>
          <span style={{ color: 'var(--muted)' }}>Checking for a locally saved draft in this browser.</span>
        </section>
      ) : null}

      {handoffMessage ? <section className="empty-state status-message" role="status">{handoffMessage}</section> : null}
      {error ? <section className="error-state status-message" role="alert">{error}</section> : null}

      {!loadingDraft ? (
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div
            className={`note-editor-layout ${hasEditorRail ? 'has-rail' : 'no-rail'}`}
            style={{
              alignItems: 'start',
              gap: '2rem',
            }}
          >
            <div className="note-editor-main">
              <section
                className="editor-surface"
                ref={surfaceRef}
                style={{
                  padding: 0,
                  gap: 0,
                  background: 'var(--panel-raised)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--line)',
                  overflow: 'clip',
                  minHeight: 'min(76vh, 760px)',
                  position: 'relative',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="note-topbar" ref={topbarRef}>
                  <div className="note-topbar-row">
                    <div
                      className="meta-row"
                      style={{
                        gap: '1rem 1.2rem',
                        fontSize: '0.68rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <span>
                        {mode === 'create' ? 'Draft saved:' : editEyebrow ?? 'Draft saved:'}{' '}
                        {format(new Date(), 'hh:mm a')}
                      </span>
                      <span style={{ opacity: 0.72 }}>Personal Reflection</span>
                      {showSpeakerField && form.speaker?.trim() ? <span>{form.speaker.trim()}</span> : null}
                      {isPrayerRequest ? <span>{form.prayerStatus ?? 'Ongoing'}</span> : null}
                      {isDreamNote ? <span>{form.isLucidDream ? 'Lucid dream' : 'Dream note'}</span> : null}
                    </div>
                    <div className="note-topbar-actions">
                    <div aria-label="Translation" className="note-translation" role="group">
                      {(['WEB', 'KJV'] as const).map((value) => (
                        <button
                          aria-pressed={verseTranslation === value}
                          key={value}
                          onClick={() => chooseTranslation(value)}
                          title={value === 'WEB' ? 'World English Bible' : 'King James Version'}
                          type="button"
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                    <button
                      aria-expanded={searchOpen}
                      className={`note-search-toggle${searchOpen ? ' is-open' : ''}`}
                      onClick={() => setSearchOpen((open) => !open)}
                      type="button"
                    >
                      <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24" width="16">
                        {searchOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4-4" /></>}
                      </svg>
                      {searchOpen ? 'Close search' : 'Search scripture'}
                    </button>
                    </div>
                  </div>

                  {orderedDetectedReferences.length > 0 ? (
                    <div className="note-verse-strip" aria-label="Verses in this note">
                      <span className="note-verse-count">
                        {orderedDetectedReferences.length} {orderedDetectedReferences.length === 1 ? 'verse' : 'verses'}
                      </span>
                      <div className="note-verse-chips" ref={chipsRef}>
                        {detectedReferences.map((reference) => {
                          const inserted = insertedReferences.has(reference);
                          const busy = quickInserting === reference;
                          return (
                            <span className="note-verse-chip-wrap" data-reference={reference} key={reference}>
                              <button
                                aria-pressed={reference === selectedChip}
                                className="note-verse-chip"
                                onClick={() => setActiveReference(reference)}
                                type="button"
                              >
                                <span aria-hidden="true">¶</span>
                                {reference}
                              </button>
                              {inserted ? (
                                <span className="note-verse-quick is-done" title={`${reference} is in the note`}>
                                  <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24" width="14">
                                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                                  </svg>
                                  <span className="sr-only">{reference} is already in the note</span>
                                </span>
                              ) : (
                                <button
                                  aria-label={`Insert ${reference} (${verseTranslation}) into the note`}
                                  className="note-verse-quick"
                                  disabled={Boolean(quickInserting)}
                                  onClick={() => void quickInsertVerse(reference)}
                                  title={`Insert ${reference} (${verseTranslation})`}
                                  type="button"
                                >
                                  {busy ? (
                                    <span className="note-verse-spinner" aria-hidden="true" />
                                  ) : (
                                    <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" viewBox="0 0 24 24" width="14">
                                      <path d="M12 5v14M5 12h14" />
                                    </svg>
                                  )}
                                </button>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {quickError ? <p className="error-state status-message" role="alert" style={{ margin: 0 }}>{quickError}</p> : null}

                  {searchOpen ? (
                    <div className="note-search-drawer">
                      <ScriptureSearchPanel compact defaultTranslation={verseTranslation} key={verseTranslation} onInsert={insertScripture} />
                    </div>
                  ) : null}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gap: '2.2rem',
                    padding: 'clamp(1.5rem, 4vw, 3.4rem) clamp(1.1rem, 4vw, 3.2rem) 7.5rem',
                    minHeight: '100%',
                  }}
                >
                  <input
                    value={form.title}
                    onChange={(event) => onChange('title', event.target.value)}
                    placeholder={placeholders.title}
                    required
                    style={{
                      border: 0,
                      outline: 'none',
                      background: 'transparent',
                      color: 'var(--text)',
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                      lineHeight: 1.1,
                      letterSpacing: '-0.01em',
                      fontWeight: 500,
                      padding: 0,
                      width: '100%',
                    }}
                  />

                  <div
                    style={{
                      display: 'flex', // Changed to flex for better control over spacing
                      flexWrap: 'wrap', // Allow wrapping if space is constrained
                      justifyContent: 'start',
                      gap: '0.9rem', // Adjusted gap
                      alignItems: 'center',
                      maxWidth: showSpeakerField ? '640px' : '200px',
                      marginTop: '-0.6rem',
                    }}
                  >
                    {showSpeakerField ? (
                      <input
                        value={form.speaker}
                        onChange={(event) => onChange('speaker', event.target.value)}
                        placeholder={placeholders.speaker}
                        style={canvasInputStyle}
                      />
                    ) : null}
                    <select
                      value={form.type}
                      onChange={(event) => onChange('type', event.target.value as NoteInput['type'])}
                      // Added styles to make select look like text, matching PNG
                      // while preserving functionality.
                      // This is a visual hack to match the PNG without changing logic.
                      // In a real app, this would likely be a custom component or a modal trigger.
                      style={canvasInputStyle}
                    >
                      {NOTE_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isDreamNote ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'auto minmax(180px, 220px)',
                        gap: '0.9rem 1rem',
                        alignItems: 'center',
                        maxWidth: '560px',
                      }}
                    >
                      <label style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', color: 'var(--muted)' }}>
                        <input
                          checked={Boolean(form.isLucidDream)}
                          onChange={(event) => onChange('isLucidDream', event.target.checked)}
                          type="checkbox"
                        />
                        <span style={{ lineHeight: 1.5 }}>Mark this as a lucid dream</span>
                      </label>
                      <select
                        value={form.dreamRole ?? 'observing'}
                        onChange={(event) => onChange('dreamRole', event.target.value as 'observing' | 'involved')}
                        style={canvasInputStyle}
                      >
                        <option value="observing">Observing</option>
                        <option value="involved">Involved</option>
                      </select>
                    </div>
                  ) : null}

                  {isPrayerRequest ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(180px, 220px) minmax(220px, 1fr)',
                        gap: '0.9rem 1rem',
                        alignItems: 'center',
                        maxWidth: '720px',
                      }}
                    >
                      <select
                        value={form.prayerStatus ?? 'Ongoing'}
                        onChange={(event) => onChange('prayerStatus', event.target.value as PrayerRequestStatus)}
                        style={canvasInputStyle}
                      >
                        <option value="Ongoing">Ongoing</option>
                        <option value="Answered">Answered</option>
                      </select>
                      <span style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
                        Prayer reminders are not available in the web app yet.
                      </span>
                    </div>
                  ) : null}

                  <section
                    className="note-body-section"
                    style={{
                      display: 'grid',
                      gap: '1rem',
                      minHeight: '420px',
                      maxWidth: '860px',
                      paddingTop: '1.1rem',
                    }}
                  >
                    <div className="note-body-frame" style={{ gap: 0 }}>
                      <ScriptureEditableField
                        ref={bodyRef}
                        value={form.body}
                        onChange={(nextBody) => onChange('body', nextBody)}
                        onReferenceClick={setActiveReference}
                        placeholder={placeholders.body}
                      />
                    </div>
                  </section>
                </div>

                <div
                  style={{
                    position: 'sticky',
                    bottom: '2rem',
                    display: 'flex',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                    paddingBottom: '1.4rem',
                    marginTop: '-6rem',
                    zIndex: 20,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                    alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.6rem 0.8rem',
                    borderRadius: '999px',
                      background: 'var(--panel-raised)',
                      border: '1px solid var(--line)',
                      backdropFilter: 'blur(20px)',
                      boxShadow: 'var(--shadow-card)',
                    pointerEvents: 'auto',
                  }}
                >
                    <button className="button button-primary" disabled={pending} type="submit" style={toolbarActionStyle}>
                      {pending ? 'SAVING…' : 'SAVE'}
                    </button>
                    <button className="button button-ghost" onClick={clearDraft} type="button" style={toolbarActionStyle}>
                      CLEAR
                    </button>
                    <Link className="button button-ghost" href={cancelHref ?? (mode === 'create' ? '/notes' : `/notes/${note?.id}`)} style={toolbarActionStyle}>
                      CANCEL
                    </Link>
                  </div>
                </div>
              </section>
            </div>

            {hasEditorRail ? (
            <aside className="note-editor-rail" style={{ gap: '1.5rem', alignContent: 'start' }}>
              <ScriptureReferencePreview
                defaultTranslation={verseTranslation}
                onInsert={insertScripture}
                onClose={() => setActiveReference(null)}
                reference={activeReference ?? orderedDetectedReferences[0] ?? null}
              />

              {note?.clips?.length ? (
                <NoteClipsList
                  clips={note.clips}
                  title="Attached audio"
                  description="This note includes saved audio from dictation or upload."
                  onTranscribeClip={transcribeSavedClip}
                />
              ) : null}
            </aside>
            ) : null}
          </div>
        </form>
      ) : null}
    </div>
  );
}

const canvasInputStyle: CSSProperties = {
  minHeight: 54,
  borderRadius: 18,
  padding: '0.95rem 1.05rem',
  background: 'var(--surface-1)',
  color: 'var(--text)',
  border: '1px solid var(--line)',
  outline: 'none',
  appearance: 'none',
  backgroundImage: 'none',
  cursor: 'pointer',
};

const toolbarActionStyle = {
  minHeight: 'auto',
  padding: '0.6rem 1.1rem',
  fontSize: '0.72rem',
  fontWeight: 700,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
} as const;

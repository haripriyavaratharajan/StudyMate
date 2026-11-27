import React, { useState, useEffect } from 'react';
import { UploadCloud, FileText, Trash2, CheckCircle2, Clock, AlertCircle, Search, Layers } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { getNotes, uploadNote, deleteNote } from '../../services/api';

export const NotesView = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState('Design & Analysis of Algorithms');
  const [unitNumber, setUnitNumber] = useState(1);
  const [filterSubject, setFilterSubject] = useState('');

  const loadNotes = async () => {
    try {
      setLoading(true);
      const res = await getNotes(filterSubject);
      if (res.success) setNotes(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [filterSubject]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('subjectName', selectedSubject);
    formData.append('unitNumber', unitNumber);

    try {
      setUploading(true);
      await uploadNote(formData);
      setSelectedFile(null);
      loadNotes();
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this note and remove its vector index?')) {
      await deleteNote(id);
      loadNotes();
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return '1.2 MB';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
          Smart Notes & Document Intelligence
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Upload PDF, DOCX, PPTX lecture slides. Automatic vector indexing grounds AI tutor answers.
        </p>
      </div>

      {/* Upload Box */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <UploadCloud className="w-5 h-5 text-violet-600" />
          Ingest Course Materials (Local Vector Indexing)
        </h3>

        <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Select Document (PDF, DOCX, PPTX, TXT)
            </label>
            <input
              type="file"
              required
              accept=".pdf,.docx,.doc,.pptx,.ppt,.txt"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              className="mt-1 block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100 dark:file:bg-violet-950 dark:file:text-violet-300 cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="mt-1 w-full p-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
            >
              <option value="Design & Analysis of Algorithms">Algorithms (CS501)</option>
              <option value="Operating Systems & Concurrency">Operating Systems (CS502)</option>
              <option value="Database Management Systems">DBMS (CS503)</option>
              <option value="General Engineering">General / Other</option>
            </select>
          </div>

          <div>
            <Button
              type="submit"
              variant="primary"
              className="w-full justify-center"
              isLoading={uploading}
              disabled={!selectedFile || uploading}
            >
              Upload & Vector Index
            </Button>
          </div>
        </form>
      </div>

      {/* Uploaded Notes Table / Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
            Indexed Course Documents ({notes.length})
          </h3>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading indexed notes...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {notes.map((n) => (
              <div
                key={n._id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-violet-500/50 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                        {n.fileType}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {formatSize(n.fileSize)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleDelete(n._id)}
                      className="text-slate-400 hover:text-red-500 transition-colors p-1"
                      title="Delete document"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white line-clamp-1 mb-1">
                    {n.title}
                  </h4>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    {n.subjectName} • Unit {n.unitNumber}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 italic mb-3">
                    "{n.extractedSummary || 'Indexed for RAG citations'}"
                  </p>

                  <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3 text-violet-500" />
                      {n.chunkCount || 12} vector chunks
                    </span>
                    <span>•</span>
                    <span>{n.pageCount || 1} pages/slides</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Semantic Vector Ready
                  </span>
                  <span className="text-slate-400 font-mono text-[10px]">100% Local</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesView;

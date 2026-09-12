import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { privacySchema, PrivacyFormValues } from '../schemas/settingsSchemas';

interface PrivacySettingsProps {
  initialValues: PrivacyFormValues;
  onSave: (values: PrivacyFormValues) => void;
  onResetDefaults: () => void;
  onDeleteAccount: () => void;
}

export const PrivacySettings: React.FC<PrivacySettingsProps> = ({
  initialValues,
  onSave,
  onResetDefaults,
  onDeleteAccount,
}) => {
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PrivacyFormValues>({
    resolver: zodResolver(privacySchema),
    defaultValues: initialValues,
  });

  const onSubmit = (data: PrivacyFormValues) => {
    onSave(data);
  };

  const handleConfirmDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (deleteConfirmText === 'DELETE MY ACCOUNT') {
      onDeleteAccount();
      setIsDeleteModalOpen(false);
    } else {
      setDeleteError('Confirmation phrase did not match. Please type DELETE MY ACCOUNT.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="page-header">
        <h1 className="page-title">Privacy & Data Governance</h1>
        <p className="page-description">Manage telemetry preferences, download data, or reset settings.</p>
      </div>

      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Telemetry & Sharing</h2>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="toggle-wrapper">
            <div className="toggle-info">
              <label className="toggle-title" htmlFor="telemetry-toggle">Share Anonymous Telemetry</label>
              <div className="toggle-desc">Automatically report error diagnostics.</div>
            </div>
            <label className="switch" htmlFor="telemetry-toggle">
              <input
                id="telemetry-toggle"
                type="checkbox"
                aria-invalid={Boolean(errors.shareTelemetry)}
                {...register('shareTelemetry')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-wrapper">
            <div className="toggle-info">
              <label className="toggle-title" htmlFor="indexing-toggle">Search Engine Indexing</label>
              <div className="toggle-desc">Allow public profile search indexing.</div>
            </div>
            <label className="switch" htmlFor="indexing-toggle">
              <input
                id="indexing-toggle"
                type="checkbox"
                aria-invalid={Boolean(errors.searchEngineIndexing)}
                {...register('searchEngineIndexing')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Data Actions</h2>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetDefaults}
          >
            Reset All Defaults
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setIsDeleteModalOpen(true)}
          >
            Delete Account
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Save Privacy Settings</button>
      </div>

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="modal-overlay open">
          <div className="modal-box">
            <div className="modal-header">
              <h3 className="modal-title">Confirm Account Deletion</h3>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setIsDeleteModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: '0.5rem 0' }}>
              <p style={{ color: 'var(--color-danger)', fontWeight: 600, marginBottom: '0.5rem' }}>
                Warning: Permanent deletion cannot be reversed.
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Type <strong>DELETE MY ACCOUNT</strong> below to confirm:
              </p>

              <div className="form-group" style={{ marginTop: '1rem' }}>
                <label className="form-label" htmlFor="delete-phrase-input">Confirmation Phrase</label>
                <input
                  id="delete-phrase-input"
                  type="text"
                  className="input-control"
                  value={deleteConfirmText}
                  onChange={(e) => {
                    setDeleteConfirmText(e.target.value);
                    setDeleteError('');
                  }}
                  placeholder="DELETE MY ACCOUNT"
                  aria-invalid={Boolean(deleteError)}
                />
                {deleteError && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{deleteError}</span>}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsDeleteModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleConfirmDelete}
                >
                  Permanently Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
};

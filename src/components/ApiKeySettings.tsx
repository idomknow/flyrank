import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { apiKeySchema, ApiKeyFormValues } from '../schemas/settingsSchemas';

export interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  created: string;
  permissions: 'Full Access' | 'Read Only' | 'Analytics Only';
}

interface ApiKeySettingsProps {
  initialKeys: ApiKeyItem[];
  onKeysChanged: (keys: ApiKeyItem[]) => void;
}

export const ApiKeySettings: React.FC<ApiKeySettingsProps> = ({ initialKeys, onKeysChanged }) => {
  const [keys, setKeys] = useState<ApiKeyItem[]>(initialKeys);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApiKeyFormValues>({
    resolver: zodResolver(apiKeySchema),
    defaultValues: {
      name: '',
      permissions: 'Full Access',
    },
    mode: 'onChange',
  });

  const handleCreateKey = (data: ApiKeyFormValues) => {
    const randomHex = Math.random().toString(36).substring(2, 6);
    const newKey: ApiKeyItem = {
      id: 'key_' + Date.now(),
      name: data.name,
      prefix: `fr_live_${randomHex}`,
      created: new Date().toISOString().split('T')[0],
      permissions: data.permissions,
    };
    const updated = [...keys, newKey];
    setKeys(updated);
    onKeysChanged(updated);
    reset();
    setIsModalOpen(false);
  };

  const handleRevokeKey = (id: string) => {
    const updated = keys.filter(k => k.id !== id);
    setKeys(updated);
    onKeysChanged(updated);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Developer & API Access</h1>
        <p className="page-description">Manage access tokens and secret keys for API integration.</p>
      </div>

      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Active API Credentials</h2>
            <p className="card-subtitle">Secret API keys grant access to workspace data</p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            Generate New Key
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Key Name</th>
              <th>Prefix</th>
              <th>Permissions</th>
              <th>Created</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {keys.map(key => (
              <tr key={key.id}>
                <td><strong>{key.name}</strong></td>
                <td><span className="key-code">{key.prefix}••••••••</span></td>
                <td><span className="badge badge-success">{key.permissions}</span></td>
                <td>{key.created}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ color: 'var(--color-danger)' }}
                    onClick={() => handleRevokeKey(key.id)}
                  >
                    Revoke
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="modal-overlay open">
          <div className="modal-box">
            <div className="modal-header">
              <h3 className="modal-title">Generate API Key</h3>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setIsModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit(handleCreateKey)} noValidate>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" htmlFor="api-key-name-input">Key Name / Description</label>
                <input
                  id="api-key-name-input"
                  type="text"
                  className="input-control"
                  aria-invalid={Boolean(errors.name)}
                  {...register('name')}
                />
                {errors.name && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.name.message}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="api-key-permissions-select">Permission Scope</label>
                <select
                  id="api-key-permissions-select"
                  className="select-control"
                  aria-invalid={Boolean(errors.permissions)}
                  {...register('permissions')}
                >
                  <option value="Full Access">Full Access (Read/Write)</option>
                  <option value="Read Only">Read Only</option>
                  <option value="Analytics Only">Analytics Only</option>
                </select>
                {errors.permissions && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.permissions.message}</span>}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Generate Secret
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

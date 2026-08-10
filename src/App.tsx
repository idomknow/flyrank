import React from 'react';
import { SettingsForm, SettingsFormValues } from './components/SettingsForm';

export const App: React.FC = () => {
  const handleSave = (data: SettingsFormValues) => {
    console.log('Saved settings:', data);
  };

  return (
    <main>
      <SettingsForm onSubmit={handleSave} />
    </main>
  );
};

export default App;

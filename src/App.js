import React from 'react';
import FileUpload from './FileUpload';
import './App.css'; // Import the new CSS file

import { withAuthenticator } from '@aws-amplify/ui-react';
// This line is essential for the login UI styles
import '@aws-amplify/ui-react/styles.css';

function App({ signOut, user }) {
  // Use user.attributes?.email for better UX, falling back to username
  // The 'user' object is provided by withAuthenticator
  const userDisplayName = user.attributes?.email || user.username;
  const userRole = user.attributes?.['cognito:groups']?.[0] || 'User'; // Extract first group for display

  return (
    <div className="App">
      {/* Header and Sign Out Section */}
      <div className="app-header">
        <h1>Project X File Manager</h1>
        <div className="user-info">
          <span style={{ marginRight: '15px' }}>
            Hello, {userDisplayName} (Role: {userRole})
          </span>
          <button onClick={signOut}>Sign Out</button>
        </div>
      </div>
      <hr style={{ margin: 0, borderColor: '#dee2e6' }} />
      
      {/* Main File Management Component */}
      <FileUpload user={user} />
    </div>
  );
}

export default withAuthenticator(App);

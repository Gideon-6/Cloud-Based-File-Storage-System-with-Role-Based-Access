// src/amplify.js

import { Amplify } from 'aws-amplify';

// NOTE: We have removed the import for 'authCognito'

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: 'us-east-1_OK7Gc7KgZ',
      userPoolClientId: 'nfo8lchf8f4kl82u5ced2g9oe',
      identityPoolId: 'us-east-1:8f4e442c-1d61-43df-b0b9-5f7541cf216b',
    }
  },
  API: {
    REST: {
      'fileListAPI': {
        endpoint: 'https://h5u9i0y7l0.execute-api.us-east-1.amazonaws.com/prod',
        region: 'us-east-1'
      }
    }
  }
});

// NOTE: We have removed the Amplify.addPlugin() line
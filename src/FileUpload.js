import React, { useState, useEffect } from 'react';
// Add 'del' to the imports for our delete functionality
import { get, del } from 'aws-amplify/api';
import { fetchAuthSession } from 'aws-amplify/auth';
import './App.css'; // Import App CSS for component styles

function FileUpload({ user }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('Choose a file to upload or view your files below.');
  const [isLoading, setIsLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

  // Assuming 'fileListAPI' is configured in your Amplify setup
  const apiName = 'fileListAPI';
  
  const getJwtToken = async () => {
    try {
      const session = await fetchAuthSession();
      // We use the ID token for authorization against our API Gateway
      return session.tokens?.idToken?.toString();
    } catch (error) {
      console.error("Error fetching session token:", error);
      return null;
    }
  };

  const fetchFiles = async () => {
    setMessage("Fetching your files...");
    setIsLoading(true);
    try {
      const token = await getJwtToken();
      const restOperation = get({
        apiName: apiName,
        path: '/files',
        options: {
          headers: { 'Authorization': token }
        }
      });
      const response = await restOperation.response;
      // We must check for status to handle unauthorized errors gracefully
      if (response.statusCode === 403) {
          throw new Error("Authorization failed. Please ensure your Cognito Identity Pool is configured.");
      }
      const data = await response.body.json();
      setFileList(data);
      setMessage(data.length > 0 ? "Your uploaded files are listed below." : "You have not uploaded any files yet.");
    } catch (error) {
      console.error('Error fetching files:', error);
      // Display a clear error if the API fails
      setMessage(`❌ Error fetching files: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    if (user) {
        fetchFiles();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    if (event.target.files[0]) {
        setMessage(`File selected: ${event.target.files[0].name}`);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
        setMessage('❌ Please choose a file first!');
        return;
    }
    setIsLoading(true);
    setMessage('Getting upload URL...');
    try {
      const token = await getJwtToken();
      const getUrlOperation = get({
        apiName: apiName,
        path: '/generate-url',
        options: {
          headers: { 'Authorization': token },
          queryParams: { fileName: selectedFile.name }
        }
      });
      const response = await getUrlOperation.response;
      // The backend returns { uploadUrl: '...' }
      const { uploadUrl } = await response.body.json(); 
      setMessage('Uploading file...');
      const uploadResponse = await fetch(uploadUrl, {
          method: 'PUT',
          headers: { 'Content-Type': selectedFile.type || 'application/octet-stream' },
          body: selectedFile,
      });
      if (uploadResponse.ok) {
          setMessage('✅ File uploaded successfully!');
          fetchFiles();
      } else {
          // Log S3 response status for better debugging
          const errorText = await uploadResponse.text();
          throw new Error(`S3 upload failed with status ${uploadResponse.status}: ${errorText}`);
      }
    } catch (error) {
        console.error('Upload failed:', error);
        setMessage(`❌ Upload failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async (fileName) => {
    setMessage(`Preparing to download ${fileName}...`);
    setIsLoading(true);
    try {
      const token = await getJwtToken();
      const getUrlOperation = get({
        apiName: apiName,
        path: '/download',
        options: {
          headers: { 'Authorization': token },
          queryParams: { fileName: fileName }
        }
      });
      const response = await getUrlOperation.response;
      
      // We must check for a 403/404 response immediately
      if (response.statusCode === 403 || response.statusCode === 404) {
          throw new Error("Access Denied: You do not have permission to download this file.");
      }
      
      // CRITICAL FIX: Expect 'url' from Lambda, not 'downloadUrl'
      const { url } = await response.body.json(); 
      
      if (!url) {
        // If the backend returns 200 but the body is missing the URL
        throw new Error("Could not get a download link. Server response was missing URL.");
      }
      
      window.location.href = url;
      setMessage(`Download for ${fileName} has started.`);
      
      // Assuming successful initiation, start the background refresh
      fetchFiles(); 

    } catch (error) {
      console.error('Download failed:', error);
      setMessage(`❌ Download failed for ${fileName}: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (fileName) => {
    if (!window.confirm(`Are you sure you want to delete ${fileName}? This action cannot be undone.`)) {
      return;
    }

    setMessage(`Deleting ${fileName}...`);
    setIsLoading(true);
    try {
      const token = await getJwtToken();
      const delOperation = del({
        apiName: apiName,
        path: '/delete',
        options: {
          headers: { 'Authorization': token },
          queryParams: { fileName: fileName }
        }
      });

      const response = await delOperation.response;
      
      if (response.statusCode === 403) {
          throw new Error("Access Denied: You do not have permission to delete this file.");
      }
      
      setMessage(`✅ Successfully deleted ${fileName}.`);
      
      fetchFiles();

    } catch (error) {
      console.error('Delete failed:', error);
      setMessage(`❌ Delete failed for ${fileName}: ${error.message}`); 
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="file-upload-container">
        <div className="upload-section">
          <input type="file" onChange={handleFileChange} disabled={isLoading} />
          <button onClick={handleUpload} disabled={!selectedFile || isLoading}>
            {isLoading ? 'Processing...' : 'Upload'}
          </button>
        </div>
        {/* Use a simple ternary for color styling based on the message content */}
        <p className={`message ${message.startsWith('❌') ? 'error' : message.startsWith('✅') ? 'success' : 'info'}`} 
           style={{ padding: '12px 20px', margin: '20px' }}>
          {message}
        </p>
        <div className="file-list-section">
          <h3>🗂️ Your Files</h3>
          <button onClick={fetchFiles} disabled={isLoading}>Refresh List</button>
          {fileList.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {fileList.map((file, index) => (
                // Using className for better styling and readability
                <li key={index} className="file-list-item">
                  <span>{file.fileName}</span>
                  <div>
                    <span style={{ color: '#888', marginRight: '20px', fontSize: '0.9em' }}>{new Date(file.uploadTimestamp).toLocaleString()}</span>
                    <button onClick={() => handleDownload(file.fileName)} disabled={isLoading} className="action-button download-button">
                      Download
                    </button>
                    <button onClick={() => handleDelete(file.fileName)} disabled={isLoading} className="action-button delete-button" style={{ marginLeft: '10px', backgroundColor: '#e74c3c' }}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            !isLoading && <p>No files found.</p>
          )}
        </div>
    </div>
  );
}

export default FileUpload;

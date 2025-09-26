import React, { useState } from 'react';
// Import the CSS file here (assuming you save the CSS below in FileUpload.css)
// import './FileUpload.css'; 

function FileUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('Choose a file and then press the Upload button');
  const [isLoading, setIsLoading] = useState(false);
  const [downloadFileName, setDownloadFileName] = useState('');
  const [downloadUrl, setDownloadUrl] = useState(null);

  const apiEndpoint = 'https://h5u9i0y7l0.execute-api.us-east-1.amazonaws.com/prod/file-upload';

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setMessage(`File selected: ${file.name}`);
      setDownloadUrl(null);
    }
  };

  const handleDownloadNameChange = (event) => {
    setDownloadFileName(event.target.value);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('Please choose a file first!');
      return;
    }

    setIsLoading(true);
    setMessage('Uploading...');
    setDownloadUrl(null);

    const url = `${apiEndpoint}?action=upload&fileName=${encodeURIComponent(selectedFile.name)}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': selectedFile.type || 'application/octet-stream',
        },
        body: selectedFile,
      });

      if (response.ok) {
        setMessage('✅ File uploaded successfully! You can now try downloading it.');
      } else {
        const errorData = await response.json();
        setMessage(`❌ Upload failed: ${errorData.message || 'Server error'}`);
      }
    } catch (error) {
      console.error('Network error:', error);
      setMessage(`❌ Upload failed: There was a network error. Please check the console.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!downloadFileName) {
      setMessage('Please enter a file name to download!');
      return;
    }

    setIsLoading(true);
    setMessage(`Requesting download link for: ${downloadFileName}...`);
    setDownloadUrl(null);

    const url = `${apiEndpoint}?action=download&fileName=${encodeURIComponent(downloadFileName)}`;

    try {
      const response = await fetch(url, { method: 'GET' });

      if (response.ok) {
        const data = await response.json();

        if (data.downloadUrl) {
          setMessage(`✅ Success! Download link generated for ${downloadFileName}.`);
          setDownloadUrl(data.downloadUrl);
          window.location.href = data.downloadUrl;
        } else {
          setMessage(`❌ Download failed: File not found or no URL returned.`);
        }
      } else {
        const errorData = await response.json();
        setMessage(`❌ Download failed: ${errorData.message || 'Server error'}`);
      }
    } catch (error) {
      console.error('Network error:', error);
      setMessage(`❌ Download failed: There was a network error.`);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to determine message class
  const getMessageClass = () => {
    if (message.includes('✅')) return 'success';
    if (message.includes('❌')) return 'error';
    if (isLoading) return 'loading';
    return 'info';
  };

  return (
    <div className="file-handler-container">
      <h2 className="header">File Upload & Download System</h2>
      <p className="subtitle">File Handling with React and a Serverless API!</p>

      {/* Upload Section */}
      <div className="section upload-section">
        <h3 className="section-title">⬆️ Upload File</h3>
        <label className="file-input-label">
            {selectedFile ? selectedFile.name : "Choose File"}
            <input
                type="file"
                className="file-input-hidden"
                onChange={handleFileChange}
                disabled={isLoading}
            />
        </label>
        <button
          onClick={handleUpload}
          className="action-button upload-button"
          disabled={!selectedFile || isLoading}
        >
          {isLoading ? 'Processing...' : 'Upload'}
        </button>
      </div>
<hr/>
      {/* Download Section */}
      <div className="section download-section">
        <h3 className="section-title">⬇️ Download File</h3>
        <input
          type="text"
          placeholder="Enter file name (e.g., photo.jpg)"
          value={downloadFileName}
          onChange={handleDownloadNameChange}
          onKeyDown={(e) => { if (e.key === 'Enter') handleDownload(); }}
          disabled={isLoading}
          className="text-input download-input"
        />
        <button
          onClick={handleDownload}
          disabled={!downloadFileName || isLoading}
          className="action-button download-button"
        >
          Download
        </button>
      </div>

      {/* Message Area */}
      <p className={`message ${getMessageClass()}`}>{message}</p>
      
      {/* Download Link Display */}
      {downloadUrl && (
        <div className="download-link-container">
          <p>
            📥 **Link Ready:**{' '}
            <a 
              href={downloadUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="download-link"
            >
              Click here to download
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default FileUpload;
//old code
/*import React, { useState } from 'react';

function FileUpload() {
  // State hooks to manage the file, loading status, and user messages
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('Choose a file and then press the Upload button');
  const [isLoading, setIsLoading] = useState(false);

  // --- IMPORTANT: Replace this with your actual API Gateway invoke URL ---
  const apiEndpoint = 'https://h5u9i0y7l0.execute-api.us-east-1.amazonaws.com/prod/file-upload';
  */

  /*
   * Handles the change event from the file input.
   * @param {React.ChangeEvent<HTMLInputElement>} event The file input change event.
   */

  
 /*
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setMessage(`File selected: ${file.name}`);
    }
  };
*/
  /*
   * Handles the upload process when the button is clicked.
   */

 /* 
  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('Please choose a file first!');
      return;
    }

    setIsLoading(true);
    setMessage('Uploading...');

    // Construct the full API URL with the filename as a query parameter
    const url = `${apiEndpoint}?fileName=${encodeURIComponent(selectedFile.name)}`;

    try {
      // Use the fetch API to send the file to your AWS endpoint
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          // The Content-Type header is important for API Gateway to correctly handle the binary payload
          'Content-Type': selectedFile.type || 'application/octet-stream',
        },
        body: selectedFile, // The raw file is the request body
      });

      if (response.ok) {
        // Handle a successful upload
        setMessage('File uploaded successfully!');
      } else {
        // Handle server-side errors
        const errorData = await response.json();
        setMessage(`Upload failed: ${errorData.message || 'Server error'}`);
      }
    } catch (error) {
      // Handle network errors
      console.error('Network error:', error);
      setMessage(`Upload failed: There was a network error. Please check the console.`);
    } finally {
      // Reset the loading state whether the upload succeeded or failed
      setIsLoading(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif', maxWidth: '500px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>File Upload Download System</h2>
      <p>File Upload with React and a severless API!</p>
      <div style={{ margin: '20px 0'}}>
        <input
        type="file"
          onChange={handleFileChange} 
          disabled={isLoading} 
        />
        <button 
          onClick={handleUpload} 
          disabled={!selectedFile || isLoading}
        >
          {isLoading ? 'Uploading...' : 'Upload'}
        </button>
      </div>

      <p>{message}</p>
    </div>
  );
}

export default FileUpload;
*/


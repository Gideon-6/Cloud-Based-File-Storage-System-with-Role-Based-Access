# ☁️ Cloud-Based File Storage System with Role-Based Access

A secure, scalable, and role-based file storage and sharing application built entirely on **Amazon Web Services (AWS)**.

| Icon | Detail | Value |
| :---: | :--- | :--- |
| 🧑‍💻 | **Author** | **Budidha Gideon Joy** |
| 🏫 | **College** | **TKR College of Engineering & Technology** |
| 🌐 | **Domain** | Cloud Computing and Serverless Architecture |
| ⏱️ | **Duration** | 6 Days Project |

---

## 🏗️ Project Overview

This project delivers a complete serverless file storage solution focused on high availability and security. It implements a robust **Role-Based Access Control (RBAC)** system using **IAM** to ensure users can only perform actions (upload, view, delete) specifically granted by their assigned role.

**Core Functionality:**

* **Role-Based Access Control (RBAC):** Access to S3 resources is strictly governed by IAM roles defined for users.
* **File Versioning:** **S3** is configured to maintain a history of file changes, allowing rollback.
* **Secure Sharing:** Generate temporary, secure **Pre-signed URLs** via Lambda for external sharing.
* **Metadata Management:** Store file attributes, tags, and download history in **DynamoDB**.
* **Frontend:** A **React** application provides a comprehensive file management interface.

---

## ⚙️ Architecture Overview

The system utilizes a Serverless REST API: **React** (Frontend) -> **Cognito** (Auth) -> **API Gateway** -> **Lambda** (Logic) -> **S3** (Storage) / **DynamoDB** (Metadata).

---
## 🧭 Security Architecture Diagram

![alt text](image.png)


---

## 🗂️ DynamoDB Schema

| Table Name | Partition Key (PK) | Sort Key (SK) | Key Attributes | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`FileUploadMetadata`** | `userId` (String) | `fileName` (String) | `uploadTimestamp`, `tags`, `VersionID` | Store file metadata, enable file listing, and track history. |
| **`UserPermissions`** | `UserID` | | `Role` (e.g., 'Uploader', 'Viewer') | Map authenticated users to their defined IAM roles. |
---


## 📸 AWS Resource Validation

The following figures validate the successful deployment and configuration of the system's core components.

Figure 1: Final Application Interface (Frontend & E2E Success)

![alt text](image-11.png)
![alt text](image-1.png)

Validation: Shows the complete, authenticated UI and successful display of uploaded file metadata (text32.txt), confirming end-to-end functionality.

Figure 2: API Gateway and Security Authorizer (The Routing Layer)

Proof: The API is deployed, and the security authorizer is active.

![alt text](image-10.png)

Validation: Confirms that the API is deployed to the correct stage, and the Cognito Authorizer is correctly applied to the GET method to secure the endpoint.

Figure 3: Backend Logic and Execution

Proof: The Lambda function is correct and executable.

![alt text](image-2.png)
![alt text](image-3.png)

Validation: Demonstrates the core logic of the Lambda function and provides definitive proof of its correct execution and ability to generate a secure uploadUrl (pre-signed URL).

Figure 4: IAM Role Permissions (The Security Layer)

Proof: The function has the minimum necessary access rights.

![alt text](image-9.png)

Validation: Shows the Lambda Execution Role summary page, confirming the necessary policies for s3:PutObject and dynamodb:PutItem are attached, demonstrating the principle of least privilege.

Figure :5 Database and Metadata Storage (DynamoDB)
Proof: The database schema is correct and operational data is being recorded.

![alt text](image-5.png)
![alt text](image-4.png)

Validation: Confirms the existence of the File Upload Metadata table and proves that the Lambda function successfully writes metadata (linking userId to fileName) to the database upon upload.

Figure 6: Storage and Security Configuration

Proof: The core storage and its security settings are correct.

![alt text](image-6.png)
![alt text](image-7.png)
![alt text](image-8.png)

Validation: Confirms that Bucket Versioning is enabled and the necessary CORS policy is in place to allow secure file transfer from the web browser.

---

## 🧩 AWS Services Used

| Service | Category | Function |
| :--- | :--- | :--- |
| **S3** | Storage | Core file storage with **Versioning** and **Lifecycle Rules**. |
| **DynamoDB** | Database | Stores file metadata and user permissions. |
| **Cognito** | Authentication | Handles user login and identity management. |
| **IAM** | Access Control | Enforces **Role-Based Access Control (RBAC)** policies for resource access. |
| **Lambda** | Compute | Serverless functions for all backend logic (e.g., Pre-signed URL generation). |
| **API Gateway** | Networking | Exposes Lambda functions as a secure API. |

---

## 🧱 Tech Stack

| Type | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | **React / HTML / CSS** | The client application for file management, tagging, and history viewing. |
| **Backend Code** | **Node.js** | Runtime environment for the AWS Lambda functions. |
| **API Integration** | **AWS Amplify** | Tooling used in the React application for configuring API and Cognito endpoints. |

---

## 🧾 Future Enhancements

1.  **Search Indexing:** Integrate **AWS OpenSearch Service** for full-text content search capabilities within documents stored in S3.
2.  **Auditing and Logging:** Implement **CloudTrail** logging for all file access events and set up dashboards in **CloudWatch** for security auditing.
3.  **Cost Optimization:** Refine **S3 Lifecycle Rules** to automatically transition older file versions to lower-cost storage classes (e.g., Glacier).

---

## 🏁 Conclusion

This project successfully implements a highly secure, scalable, and serverless file storage system on AWS. By leveraging the specific capabilities of IAM and Cognito, the system adheres to a strict RBAC model, ensuring data integrity and access control as the foundation of the architecture.

---

## 📧 Contact

**Budidha Gideon Joy**
**TKR College of Engineering & Technology**
📍 **Hyderabad, India**
✉️ **gideonjoy612@gmail.com**
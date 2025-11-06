# Intern Management System API Endpoints

This document provides a detailed overview of the API endpoints for the Intern Management System. All endpoints are prefixed with `/api`.

 Interns API

 Add Intern

*   Method: `POST`
*   URL: `http://localhost:8080/api/interns`
*   Description: Adds a new intern to the system. The intern ID is generated automatically.
*   Request Body (raw JSON):

    ```json
    {
      "name": "John Doe",
      "email": "john.doe@example.com",
      "mobileNumber": "1234567890",
      "idCardType": "Premium",
      "dateOfJoining": "2024-07-28",
      "batch": {
        "id": 1
      }
    }
    ```

*   Success Response:

    *   Code: `200 OK`
    *   Content:

        ```json
        {
          "id": 1,
          "name": "John Doe",
          "email": "john.doe@example.com",
          "mobileNumber": "1234567890",
          "idCardType": "Premium",
          "dateOfJoining": "2024-07-28",
          "internId": "280724P1",
          "batch": {
            "id": 1,
            "startDate": "2024-07-01",
            "endDate": "2025-01-01",
            "interns": null
          }
        }
        ```

 Batches API

Create Batch

*   **Method:** `POST`
*   **URL:** `http://localhost:8080/api/batches`
*   **Description:** Creates a new batch. The end date is automatically calculated to be 6 months after the start date.
*   **Request Body (raw JSON):**

    ```json
    {
      "startDate": "2024-07-01"
    }
    ```

*   **Success Response:**

    *   **Code:** `200 OK`
    *   Content:

        ```json
        {
          "id": 1,
          "startDate": "2024-07-01",
          "endDate": "2025-01-01",
          "interns": []
        }
        

        
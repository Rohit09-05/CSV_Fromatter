# Image Processing CSV Uploader and Manager

## Overview

This project is a full-stack web application that allows users to upload CSV files containing product data and image URLs, processes these images asynchronously, and provides status tracking and CSV export functionality. It is built with a Node.js/Express backend and React frontend.

---

## Features

- Upload CSV data with product serial numbers, names, and multiple image URLs.
- Asynchronous backend processing for image compression and management.
- Real-time status check for processing progress.
- Export processed product data and compressed image URLs as CSV.
- Optional webhook URL for callback on processing completion.
- Persistent request tracking with unique request IDs.
- Clean, modern, and responsive frontend UI.

---

## Tech Stack

- Backend: Node.js, Express.js, MongoDB (via Mongoose)
- Frontend: React.js, Axios, React Router
- Styling: CSS3 with modular component-level styles
- Tools: Postman for API testing, MongoDB Atlas (optional) for cloud DB hosting

---

## Setup & Installation

### Backend

1. Clone repository and navigate to backend folder:
cd backend

2. Install dependencies:
npm install

3. Create `.env` file:
PORT=5000
MONGO_URI=mongodb://localhost:27017/DB_name

4. Start the backend server:
npm run dev



### Frontend

1. Navigate to frontend folder:
cd frontend

2. Install dependencies:
npm install

3. Start the React development server:
npm start

4. Visit `http://localhost:3000` in your browser.

---

## Usage

### Upload CSV

- Go to the Upload page.
- Paste properly formatted CSV data in the textbox (sample below).
- Optionally provide a webhook URL.
- Click Upload and note the returned Request ID.

### Check Status

- Navigate to Status page.
- Enter the Request ID.
- Click Get Status to view processing progress and details.

### Export CSV

- Go to Export page.
- Enter the Request ID.
- Click Download CSV to get the processed product data.

---

## Sample CSV Data

Serial Number,Product Name,Input Image Urls
1,SampleProduct1,https://via.placeholder.com/300,https://via.placeholder.com/250
2,SampleProduct2,https://via.placeholder.com/400
3,SampleProduct3,https://via.placeholder.com/500,https://via.placeholder.com/450,https://via.placeholder.com/350


---

## Notes

- Make sure backend is running on port `5000` and frontend on `3000` for local testing.
- API base URLs may need modification for production or cloud deployment.
- Request ID is persisted in localStorage for convenience across pages.
- CSV data in upload form clears after successful upload to avoid confusion.

---

## Future Improvements

- Support CSV file upload (not just text paste).
- Integration with cloud file storage for image hosting.
- Authentication & user accounts.
- More robust error handling and retry mechanisms.
- UI improvements and mobile responsiveness.

---

## License

This project is licensed under the MIT License.

---

## Contact

For issues or feature requests, please open an issue on GitHub.

---

Thank you for trying out the app!




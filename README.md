# National Road Sticker App

This is a Progressive Web App (PWA) designed for tracking and managing national road sticker acquisition records. The application allows users to easily add, view, and manage their sticker records, providing a seamless experience on iPhone and other devices.

## Project Structure

The project consists of the following files and directories:

- `src/index.html`: The main HTML file that defines the basic structure of the application.
- `src/index.css`: The CSS file that defines the styles for the application.
- `src/index.js`: The entry point of the application, responsible for initializing JavaScript and rendering components.
- `src/components/header.js`: Defines the header component, displaying the app title and navigation.
- `src/components/sticker-list.js`: Defines the component that displays the list of stickers.
- `src/components/sticker-form.js`: Defines the form component for adding new stickers.
- `src/services/db.js`: Service file for handling database-related operations, managing sticker retrieval and storage.
- `src/services/camera.js`: Service file for handling camera functionality, providing the ability to take photos of stickers.
- `src/types/index.ts`: Contains TypeScript type definitions used throughout the application.
- `public/manifest.json`: The PWA manifest file that defines the app's name, icons, display mode, and other settings.
- `public/service-worker.js`: File for configuring the service worker, implementing offline functionality and cache management.
- `public/icons`: Directory for storing icons used in the application.
- `package.json`: npm configuration file that defines project dependencies and scripts.

## Getting Started

To get started with the National Road Sticker App, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd national-road-sticker-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000` to view the application.

## Features

- User-friendly interface for managing national road sticker records.
- Ability to add new stickers with photos.
- View and manage existing sticker records.
- Offline functionality through service workers.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.
# Firebase Task Manager

A Flutter task-management app using Firebase Authentication and Cloud Firestore. Users register with an email address, verify their email, and manage tasks associated with their authenticated account.

## Features

### Authentication and profiles

- Email/password registration and login.
- Registration fields for full name, username, email, and password confirmation.
- Username uniqueness checks through the user-profile service.
- Email verification after registration, with a verification screen before dashboard access when required.
- Password-reset email flow.
- Sign-out and auth-state-based routing.
- User profile data stored separately in Firestore.

### Task management

- Create, view, update, complete, and delete tasks.
- High, medium, and low task priorities.
- Filter tasks by all, pending, or completed status.
- Firestore snapshot streams for live task updates.
- First-page task loading and pagination using the last Firestore document as a cursor.
- Batch deletion and a transaction-backed safe-completion operation.

### Firebase integrations

- Firebase Authentication for identity.
- Cloud Firestore for user profiles and tasks.
- Firebase Storage upload service for profile images (requires a configured Storage bucket and appropriate Firebase plan).
- Firebase App Check integration.
- Firebase Crashlytics integration.

## Technology

- Flutter and Dart
- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- Firebase App Check
- Firebase Crashlytics
- Firebase Emulator Suite
- Node.js tests for Firestore security rules

## Data access and security

Tasks are stored in the `tasks` collection with an `ownerId` tied to the current Firebase Auth UID. Firestore queries scope task reads to that owner, and the repository includes Firestore security rules plus automated rules tests.

Review `firestore.rules` before deploying. Configure Firebase Authentication, Firestore, App Check, and Storage in your own Firebase project; never commit private service credentials or production secrets.

## Project structure

```text
lib/
├── models/
├── providers/
├── repositories/
├── screens/
├── services/
├── widgets/
└── main.dart

firestore.rules
firebase.json
tests/firestore.rules.test.js
package.json
pubspec.yaml
```

## Getting started

### Prerequisites

- Flutter SDK and Dart SDK
- Android Studio, VS Code, or another supported Flutter IDE
- Node.js and npm
- A Firebase project with the required products enabled
- FlutterFire CLI

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/abdulbose2020-stack/firebase_task_manager.git
   cd firebase_task_manager
   ```

2. Install Flutter dependencies:

   ```bash
   flutter pub get
   ```

3. Configure the app for your own Firebase project:

   ```bash
   flutterfire configure
   ```

4. Install the Node.js dependencies used by the Firestore rules tests:

   ```bash
   npm install
   ```

5. Configure Email/Password authentication, Firestore, Storage (if using image uploads), and App Check in the Firebase console.

6. Run the app:

   ```bash
   flutter run
   ```

For local security-rule testing, start the Firebase Emulator Suite in one terminal:

```bash
firebase emulators:start
```

Then run the rules tests in another terminal:

```bash
npm test
```

Use your own Firebase configuration and emulator settings. Do not publish debug tokens, API secrets, or private credentials.

## Screenshots

Application screenshots will be added after capturing the current app screens. No illustrative or stock images are presented as actual application screenshots.

## Known limitations

- The app depends on a configured Firebase project and network access for authentication and Firestore operations.
- Profile image upload requires Storage configuration and a compatible Firebase billing plan.
- Production App Check enforcement, release configuration, and deployment still require environment-specific verification.
- Firebase usage and billing depend on the configured plan and actual usage.

## Future improvements

- Additional authentication providers.
- Task reminders and push notifications.
- More advanced task organization and search.
- Further production monitoring and release hardening.

## Author

**Abdullahi Ahmad Bose**

[GitHub profile](https://github.com/abdulbose2020-stack)

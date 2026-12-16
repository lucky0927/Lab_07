# TasksHub

A React Native (Expo) app built for **Practical Tutorial 07: Persistent Storage & Local Notifications**. It keeps a task list and a student profile on the device with AsyncStorage, shows a local notification when a task is saved, and lets the user pick a profile photo from the gallery.

## What Was Built

- **Hybrid navigation (`src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx`)**: Expo Router stack with a bottom tab navigator. Dashboard and Profile are tabs. Add New Task opens as a modal stack screen. Foreground notifications are enabled with `setNotificationHandler`.
- **Add Task (`src/app/add-task.tsx`)**: Collects a task name and a multiline description, appends the task to the `tasks` array in AsyncStorage (`JSON.stringify` / `JSON.parse`), then fires an immediate local notification and returns to the dashboard.
- **Dashboard (`src/app/(tabs)/index.tsx`)**: Reloads tasks with `useFocusEffect` every time the tab is focused, shows an empty state or a card list, and links to Add New Task.
- **Profile (`src/app/(tabs)/profile.tsx`)**: Saves student name, student ID, and a gallery image URI under the `studentProfile` key. Clear All Tasks wipes AsyncStorage, including saved tasks and profile details.
- **Output screenshots (`Output_Screens/`)**: Put lab screenshots here before submission, including proof that the image picker works.

The current Expo template keeps routes in `src/app` rather than a root `app` folder. That is the same file-based router layout described in the lab sheet.

## Running the Project

```bash
npm install
npx expo start
```

Open the project in Expo Go or an Android emulator. Allow notification and photo permissions when prompted.
# Lab_07

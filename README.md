# Task Manager RN

React Native (Expo) Task Manager app migrated from a web version.
The app uses JSONPlaceholder todos API, TanStack Query, Jotai, and optimistic updates.

## Tech Stack

- React Native
- Expo
- TypeScript
- TanStack Query v5
- Jotai
- React Native Safe Area Context

## Features

- Load tasks from JSONPlaceholder
- Display tasks in a native `FlatList`
- Add new task
- Edit task title
- Toggle task status: pending / done
- Delete task
- Optimistic updates with rollback on error
- Filter tasks by:
  - All
  - Pending
  - Done
- Search tasks by title
- Safe area support
- Keyboard avoiding behavior for inputs

## API

Tasks are loaded from:

```txt
https://jsonplaceholder.typicode.com/todos?_limit=20
```

JSONPlaceholder does not persist created todos, so locally created tasks keep their optimistic temporary id to avoid duplicate ids returned by the API.

## Installation

```bash
npm install
```

## Run On Android

Start Expo manually:

```bash
npx expo start
```

Then press:

```
a
```

to open the app on Android.

## Project Structure

```txt
src/
  entities/
    task/
  features/
    task-filter/
    task-mutations/
  pages/
    dashboard/
  provider/
  shared/
    api/
```

## Notes

The UI is implemented with native React Native components only.
No HTML elements or Tailwind classes are used.

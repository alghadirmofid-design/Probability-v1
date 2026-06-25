# Engine

## Responsibility

The engine knows **which component should render each lesson page**.

Flow

```text
Lesson JSON

↓

page.type

↓

pageRegistry

↓

React Component

↓

UI
```

The engine must NOT contain:

- lesson content
- styling
- business logic of components

It only connects lesson pages to React components.
## Next modules

- useLesson
- LessonPlayer
- LessonLayout
- LessonLoader
- ProgressStore
- SessionStore
- Validator
- Analytics
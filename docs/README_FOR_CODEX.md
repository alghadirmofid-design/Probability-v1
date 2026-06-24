# Probability Workshop Engine

## Welcome

You are working on the **Probability Workshop Engine** project.

This is a long-term software project.

The architecture has already been designed.

Your responsibility is to implement the architecture, **not redesign it**.

---

# Read Order

Before writing or modifying any code, read the following documents in this exact order.

1. /docs/SAD/Chapter-01-Vision.md

2. /docs/SAD/Chapter-02-System-Architecture.md

3. /docs/Specifications/COMPONENT_SPEC.md

4. /docs/Specifications/DEVELOPER_GUIDE.md

5. /docs/Learning/Learning-Experience-Blueprint.docx

These documents define the project.

Implementation must always follow them.

---

# Project Goal

The goal is to build an engine capable of running the eight Probability Workshop chapters.

Do not add features that are not required by the architecture.

Avoid over-engineering.

Keep the implementation simple, modular and maintainable.

---

# Architecture Rules

The following rules are mandatory.

Lesson contains data only.

Engine executes.

Components render.

Services provide reusable logic.

Renderer never contains lesson logic.

Components never know lesson content.

Components never communicate directly.

All communication happens through the Engine.

---

# Coding Rules

Use modern JavaScript (ES Modules).

Keep files small.

Use descriptive names.

Prefer composition over inheritance.

Avoid global variables.

Avoid large switch statements.

Avoid long if/else chains.

Do not duplicate logic.

Keep components independent.

---

# Lesson Rules

Lessons contain educational content only.

Lessons never contain:

- HTML

- CSS

- Rendering logic

- Business logic

Lessons only describe pages.

---

# Component Rules

Every component renders exactly one page.

Every component receives one Context object.

Every component returns one HTMLElement.

Components never modify State directly.

Components never access localStorage.

Components never call fetch() directly.

---

# Renderer Rules

Renderer chooses the Component.

Renderer renders the current page.

Renderer does not know educational content.

Renderer does not perform calculations.

---

# State Rules

State owns:

- current lesson

- current page

- answers

- variables

- session

Only the Engine updates State.

---

# Services

Reusable logic belongs inside Services.

Examples:

Validation

Autosave

Experiment

Aggregation

Highlight

WordCloud

---

# Documentation First

If implementation conflicts with documentation:

Documentation is always correct.

Do not silently change the architecture.

Explain the conflict.

---

# Final Rule

Write clean, readable, production-ready code.

The goal is long-term maintainability, not the shortest implementation.
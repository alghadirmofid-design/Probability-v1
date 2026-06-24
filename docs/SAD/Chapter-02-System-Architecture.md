# Probability Workshop Engine
# Software Architecture Document

Version: 1.0

Status: LOCKED

---

# Chapter 2
# System Architecture

---

## 2.1 Purpose

This chapter defines the internal architecture of the Probability Workshop Engine.

It specifies how the Engine is organized, how its modules interact, and how educational content is transformed into an interactive learning experience.

This chapter is the architectural reference for every implementation decision.

---

## 2.2 Architectural Style

The engine follows a **Layered Component-Based Architecture**.

Each layer has one responsibility.

Each layer communicates only with adjacent layers.

Responsibilities never overlap.

---

## 2.3 High-Level Architecture

```

Application

↓

Lesson Loader

↓

Router

↓

State Manager

↓

Renderer

↓

Component Registry

↓

Component

↓

Services

↓

DOM

```

---

## 2.4 Layer Overview

| Layer | Responsibility |
|--------|----------------|
| Application | Starts the Engine |
| Lesson Loader | Loads lesson data |
| Router | Controls navigation |
| State Manager | Stores runtime state |
| Renderer | Renders current page |
| Registry | Finds components |
| Component | Creates UI |
| Services | Shared business logic |
| DOM | Browser presentation |

---

# 2.5 Application Layer

Responsibilities

• Initialize Engine

• Load first lesson

• Register Components

• Initialize Services

• Initialize State

• Start Router

Application contains no educational logic.

---

# 2.6 Lesson Loader

Lesson Loader is responsible for loading lesson definitions.

Supported sources

• JavaScript modules

• JSON

Future versions may support remote APIs.

Lesson Loader never modifies lesson content.

---

# 2.7 Router

Router controls navigation.

Supported operations

next()

previous()

goto(pageId)

gotoIndex(index)

gotoLesson(id)

Router never renders UI.

Router never modifies DOM.

---

# 2.8 State Manager

State is the single source of truth.

Runtime information stored inside State:

Current Lesson

Current Page

Answers

Variables

Session

Temporary Data

Flags

UI Preferences

No runtime information exists outside State.

---

# 2.9 Renderer

Renderer is responsible for displaying exactly one Page.

Responsibilities

Read current Page.

Request Component.

Render DOM.

Replace previous DOM.

Nothing else.

Renderer performs no educational calculations.

---

# 2.10 Component Registry

Registry maps names to implementations.

Example

Hero

↓

HeroComponent

Reading

↓

ReadingComponent

Registry contains no rendering logic.

Registry contains no lesson logic.

---

# 2.11 Components

Components are responsible only for presentation.

Each Component renders one Page.

Each Component returns one HTMLElement.

Components never communicate directly.

Components never know lesson content.

---

# 2.12 Services

Services contain reusable business logic.

Examples

Validation

Autosave

Aggregation

Experiment

Highlight

Analytics

WordCloud

Services are stateless whenever possible.

---

# 2.13 DOM Layer

DOM is the final rendering target.

The Engine manipulates DOM only through Components.

Business logic never reaches DOM.

---

# 2.14 Runtime Flow

Application starts

↓

Lesson loads

↓

State initializes

↓

Router selects page

↓

Renderer requests component

↓

Registry returns component

↓

Component renders

↓

User interacts

↓

Component emits event

↓

Service processes event

↓

State updates

↓

Renderer renders again

---

# 2.15 Dependency Rules

Allowed

Application

↓

Router

↓

Renderer

↓

Registry

↓

Component

↓

Service

Forbidden

Lesson

↓

Component

Component

↓

Component

Service

↓

Renderer

Renderer

↓

Router

DOM

↓

Engine

---

# 2.16 Context Injection

Every Component receives exactly one Context object.

Context contains

page

state

router

services

events

theme

locale

No additional parameters are allowed.

---

# 2.17 Rendering Cycle

Renderer clears root container.

↓

Renderer requests Component.

↓

Component creates DOM.

↓

Renderer inserts DOM.

↓

Rendering completes.

Renderer never performs partial educational updates.

---

# 2.18 Event Flow

User Interaction

↓

Component

↓

Engine Event

↓

Service

↓

State

↓

Renderer

↓

DOM

All communication follows this flow.

---

# 2.19 Error Handling

Missing Lesson

Application Error

Missing Component

Renderer Error

Invalid Page

Router Error

Service Failure

Graceful Recovery

The Engine should never terminate unexpectedly.

---

# 2.20 Performance Rules

Only current Page is rendered.

Components should remain lightweight.

Lessons should support lazy loading.

Renderer minimizes DOM updates.

Services perform expensive calculations.

---

# 2.21 Extensibility Rules

Adding a Component

Requires

• New Component Folder

• Registry Registration

No Engine modification.

Adding a Lesson

Requires only lesson data.

Adding a Service

Requires registration only.

---

# 2.22 Architectural Constraints

Lessons contain data only.

Engine contains orchestration.

Components contain UI.

Services contain reusable logic.

State owns runtime data.

Renderer owns rendering.

Router owns navigation.

---

# 2.23 Architectural Principles

Single Responsibility

Component Isolation

Dependency Direction

Data Driven Design

Composition over Inheritance

Event Driven Communication

Loose Coupling

High Cohesion

---

# 2.24 Chapter Summary

The Probability Workshop Engine consists of independent architectural layers.

Each layer owns exactly one responsibility.

Educational content is completely separated from software implementation.

All future development must comply with this architecture.

---

Status

LOCKED
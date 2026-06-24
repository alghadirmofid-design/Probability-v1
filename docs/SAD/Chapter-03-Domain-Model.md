# Probability Workshop Engine
# Software Architecture Document

Version: 1.0

Status: LOCKED

---

# Chapter 3

# Domain Model

---

## 3.1 Purpose

This chapter defines the domain objects of the Probability Workshop Engine.

Every runtime object inside the Engine must conform to these definitions.

This document is the single source of truth for the project's data model.

---

# 3.2 Domain Overview

The Engine is built around six primary domain objects.

Lesson

↓

Page

↓

Component

↓

State

↓

Service

↓

Answer

Every other object is derived from these six.

---

# 3.3 Lesson

A Lesson represents one complete educational unit.

A Lesson contains ordered Pages.

A Lesson contains no rendering logic.

A Lesson contains no business logic.

### Required Fields

id

title

pages

### Optional Fields

description

version

author

metadata

### Example

```json
{
  "id": "probability-01",
  "title": "Introduction to Probability",
  "pages": []
}
```

---

# 3.4 Page

Page is the smallest executable unit.

Every Page has exactly one educational objective.

Every Page is rendered by exactly one Component.

### Required Fields

id

component

### Optional Fields

pattern

layout

title

text

question

options

content

media

service

validation

navigation

metadata

---

Example

```json
{
  "id":"F1-P1",
  "component":"Hero",
  "pattern":"Intro",
  "layout":"Default",
  "title":"...",
  "text":"..."
}
```

---

# 3.5 Component

A Component is responsible for rendering one Page.

A Component never knows:

Lesson

Probability

Mathematics

Other Components

Components are reusable.

---

# 3.6 Pattern

Pattern defines educational behaviour.

Examples

Intro

Think

Experience

Reflection

Collective

Compare

Explore

Pattern never changes visual appearance.

Pattern changes interaction.

---

# 3.7 Layout

Layout defines presentation.

Examples

Default

Rich

Compare

Chart

Ranking

Stats

Layout never changes educational meaning.

---

# 3.8 Content

Content contains educational information.

Possible fields

title

text

paragraphs

images

videos

links

quotes

lists

tables

Content contains no logic.

---

# 3.9 Interaction

Defines learner interaction.

Examples

Single Choice

Free Writing

Word Input

Sorting

Categorizing

Dragging

Experiment

---

# 3.10 Service Reference

A Page may request Services.

Examples

Validation

Autosave

Aggregation

Experiment

Highlight

WordCloud

Services are optional.

---

# 3.11 State

State stores runtime information.

State contains

Current Lesson

Current Page

Answers

Variables

Flags

Session

Temporary Data

State never contains rendering logic.

---

# 3.12 Session

Session represents one learner session.

Fields

startedAt

finishedAt

duration

progress

device

locale

---

# 3.13 Answer

Every learner response is stored as an Answer.

Different Components produce different Answer formats.

Examples

SingleChoice

```json
{
  "value": 2
}
```

FreeWriting

```json
{
  "text":"..."
}
```

WordInput

```json
{
  "words":[]
}
```

Sort

```json
{
  "order":[]
}
```

Experiment

```json
{
  "result":{}
}
```

---

# 3.14 Variable

Variables store temporary runtime values.

Variables may be used across Pages.

Variables are optional.

---

# 3.15 Metadata

Every object may include metadata.

Examples

difficulty

estimatedTime

tags

author

createdAt

updatedAt

Metadata never affects Engine behaviour.

---

# 3.16 Relationships

Lesson

contains

Pages

Page

uses

Component

Page

may use

Services

State

stores

Answers

Renderer

renders

Component

---

# 3.17 Naming Rules

Identifiers must be unique.

Page IDs

Example

F1-P1

F1-P2

F2-P1

Lesson IDs

probability-01

probability-02

Component names use PascalCase.

Pattern names use PascalCase.

Layout names use PascalCase.

---

# 3.18 Serialization

All domain objects must be serializable.

Objects should support

JSON

JavaScript Modules

Future formats may include APIs.

---

# 3.19 Validation Rules

Lesson must contain Pages.

Every Page must contain

id

component

Unknown Components are invalid.

Unknown Patterns generate warnings.

Unknown Layouts generate warnings.

---

# 3.20 Design Principles

Domain objects contain data only.

Objects never render UI.

Objects never manipulate DOM.

Objects never perform calculations.

Objects never know each other beyond defined relationships.

---

# Chapter Summary

The Domain Model defines every runtime object inside the Probability Workshop Engine.

All future implementation must follow these definitions.

Status

LOCKED
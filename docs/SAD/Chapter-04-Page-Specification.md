# Probability Workshop Engine
# Software Architecture Document

Version: 1.0

Status: LOCKED

---

# Chapter 4

# Page Specification

---

## 4.1 Purpose

Page is the smallest executable unit in the Probability Workshop Engine.

Every interaction, activity, question, experiment, reflection and transition
is represented as a Page.

The Engine never executes a Lesson directly.

The Engine always executes one Page at a time.

---

# 4.2 Definition

A Page is a declarative object describing

• what the learner sees

• what the learner can do

• what data is collected

• what validation is required

• where navigation continues

A Page contains no implementation code.

---

# 4.3 Page Lifecycle

Every Page follows the same lifecycle.

Loading

↓

Initialization

↓

Rendering

↓

Interaction

↓

Validation

↓

Completion

↓

Navigation

No page may skip lifecycle stages.

---

# 4.4 Required Fields

Every Page MUST define

id

component

These two fields are mandatory.

---

# 4.5 Optional Fields

pattern

layout

title

subtitle

text

question

content

media

interaction

validation

navigation

services

metadata

---

# 4.6 Page Identity

Page identifiers must be unique.

Recommended format

F1-P1

F1-P2

F2-P1

F3-P8

The Engine never generates Page IDs.

---

# 4.7 Component

Every Page is rendered by exactly one Component.

Example

Hero

Reading

SingleChoice

Experiment

Bridge

No Page may reference multiple Components.

---

# 4.8 Pattern

Pattern defines educational behaviour.

Examples

Intro

Think

Experience

Reflection

Collective

Compare

Pattern never changes visual appearance.

---

# 4.9 Layout

Layout defines presentation only.

Examples

Default

Rich

Compare

Chart

Ranking

Layout never changes educational meaning.

---

# 4.10 Content

Content contains educational information.

Examples

title

paragraphs

lists

tables

images

videos

captions

quotes

Content contains no logic.

---

# 4.11 Interaction

Interaction defines learner actions.

Examples

Read

Select

Write

Sort

Categorize

Drag

Experiment

Observe

Reflect

---

# 4.12 Validation

Validation determines whether a Page is complete.

Examples

Required Answer

Minimum Words

Valid Selection

Completed Experiment

Pages without interaction require no validation.

---

# 4.13 Navigation

Navigation defines where the learner moves next.

Supported actions

next

previous

goto

finishLesson

restartLesson

---

# 4.14 Services

Pages may request Services.

Examples

Validation

Autosave

Aggregation

Experiment

Highlight

WordCloud

Services are optional.

---

# 4.15 Metadata

Metadata may contain

difficulty

estimatedTime

author

tags

createdAt

updatedAt

Metadata never changes Engine behaviour.

---

# 4.16 Context

Every Page receives Context through its Component.

Context contains

page

state

router

services

events

theme

locale

---

# 4.17 Rendering Contract

Every Page

↓

Component

↓

HTMLElement

Pages never render themselves.

---

# 4.18 Completion

A Page is complete when

Validation passes

or

No validation exists.

Completion emits

pageCompleted

---

# 4.19 Events

Supported Events

pageLoaded

pageCompleted

answerChanged

selectionChanged

experimentFinished

navigationRequested

---

# 4.20 Example

{
  "id": "F1-P1",
  "component": "Hero",
  "pattern": "Intro",
  "layout": "Default",
  "title": "Welcome",
  "text": "..."
}

---

# 4.21 Design Rules

A Page contains data only.

A Page never contains JavaScript.

A Page never contains HTML.

A Page never manipulates State.

A Page never manipulates DOM.

---

# 4.22 Architectural Statement

The Page is the central domain object of the Probability Workshop Engine.

Everything executed by the Engine is represented as a Page.

All Components, Services, State updates and Navigation are driven by Page definitions.

---

Status

LOCKED
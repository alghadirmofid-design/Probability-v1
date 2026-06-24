# Probability Workshop Engine
# Component Specification

Version: 1.0

Status: LOCKED

---

# 1. Introduction

This document defines the public contract of every UI Component in the
Probability Workshop Engine.

Every component MUST follow this specification.

No component may introduce its own rendering contract.

---

# 2. General Principles

Every component:

• renders exactly one Page

• is independent

• contains no lesson-specific knowledge

• receives all required information through Context

• never directly modifies Engine State

• never communicates with another Component

---

# 3. Component Lifecycle

Engine

↓

Renderer

↓

Registry

↓

Component

↓

DOM

↓

User Interaction

↓

Events

↓

Services

↓

State

↓

Renderer

---

# 4. Component API

Every component MUST implement:

render(context)

context contains:

page

state

router

services

events

theme

---

render()

returns

HTMLElement

Only.

Never HTML string.

---

# 5. Component Folder Structure

Each component owns its folder.

Example

/components/Hero

index.js

template.js

events.js

style.css

README.md

---

# 6. Context Object

Every Component receives:

{

page,

state,

router,

services,

events,

theme

}

No other parameter is allowed.

---

# 7. Component Rules

Components NEVER

know lessons

know probability

know mathematics

know other components

modify State directly

perform persistence

perform networking

---

# 8. Event Rules

Components emit events only.

Examples

answerChanged

pageCompleted

selectionChanged

experimentFinished

wordAdded

Events never directly modify State.

---

# 9. Supported Components

Version 1 includes:

Hero

Reading

SingleChoice

ShowResults

FreeWriting

WordInput

WordCloud

PeersTags

Sort

Categorize

Experiment

Reflection

Bridge

---

#######################################################

COMPONENTS

#######################################################

-------------------------------------------------------

Hero

-------------------------------------------------------

Purpose

Introduce a lesson.

Pattern

Intro

Supported Layouts

Default

Inputs

title

text

Outputs

HTMLElement

Events

none

State

read only

Services

none

-------------------------------------------------------

Reading

-------------------------------------------------------

Purpose

Display educational content.

Patterns

Reading

Reflection

Compare

Rich

Supported Layouts

Default

Rich

Compare

Inputs

title

text

optional media

Outputs

HTMLElement

Events

none

State

read only

Services

none

-------------------------------------------------------

SingleChoice

-------------------------------------------------------

Purpose

Collect one choice.

Patterns

Think

Reflection

Experience

Inputs

question

options

Outputs

selected option

Events

answerChanged

pageCompleted

Services

Validation

-------------------------------------------------------

ShowResults

-------------------------------------------------------

Purpose

Display collective data.

Patterns

Collective

Layouts

Chart

Ranking

Stats

Inputs

dataset

Outputs

Visualization

Events

none

Services

Aggregate

-------------------------------------------------------

FreeWriting

-------------------------------------------------------

Purpose

Collect free text.

Inputs

question

placeholder

Outputs

text

Events

answerChanged

Services

Autosave

-------------------------------------------------------

WordInput

-------------------------------------------------------

Purpose

Collect one or more words.

Outputs

Array<String>

Events

answerChanged

Services

Autosave

-------------------------------------------------------

WordCloud

-------------------------------------------------------

Purpose

Display collective keywords.

Outputs

Visualization

Services

WordCloudService

-------------------------------------------------------

PeersTags

-------------------------------------------------------

Purpose

Display responses from other learners.

Services

Aggregate

-------------------------------------------------------

Sort

-------------------------------------------------------

Purpose

Order cards.

Outputs

Ordered Array

Events

answerChanged

Services

Validation

-------------------------------------------------------

Categorize

-------------------------------------------------------

Purpose

Categorize cards.

Outputs

Groups

Events

answerChanged

Services

Validation

-------------------------------------------------------

Experiment

-------------------------------------------------------

Purpose

Interactive simulation.

Examples

Coin

Dice

Spinner

Blind Box

Outputs

Experiment Result

Events

experimentFinished

Services

ExperimentService

-------------------------------------------------------

Reflection

-------------------------------------------------------

Purpose

Collect post-activity reflection.

Outputs

Text

Events

answerChanged

Services

Autosave

-------------------------------------------------------

Bridge

-------------------------------------------------------

Purpose

Connect one lesson to another.

Outputs

Navigation

Events

nextLesson

Services

Router

#######################################################

# Shared UI Rules

Every component

supports RTL

supports responsive layout

uses Engine typography

uses shared spacing

never defines global CSS

owns its styles

#######################################################

# Forbidden

No inline HTML generation

No lesson-specific code

No global variables

No switch inside components

No direct DOM query outside component root

No direct localStorage access

No direct fetch()

#######################################################

END OF DOCUMENT

Status: LOCKED
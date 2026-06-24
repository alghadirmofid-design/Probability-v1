# Probability Workshop Engine
## Software Architecture Document (SAD)

Version: 1.0
Status: LOCKED

---

# Chapter 1 — Vision

## 1.1 Purpose

Probability Workshop Engine is a software engine for running interactive learning workshops.

The engine is not a website builder and not a Learning Management System (LMS). Its purpose is to execute learning experiences.

The first educational content implemented on this engine is the Probability Workshop, consisting of eight chapters.

The engine itself must remain independent from this content.

---

## 1.2 Problem Statement

Traditional educational software usually mixes educational content with application logic.

This creates several problems:

• difficult maintenance

• poor scalability

• duplicated code

• impossible reuse

• expensive content production

Probability Workshop Engine solves this problem by separating educational content from software architecture.

---

## 1.3 Vision

The long-term vision is to create a reusable Learning Experience Engine capable of executing different workshops without modifying the engine.

The engine must support:

• interactive activities

• reflections

• experiments

• collaborative data

• educational workflows

• future AI services

without changing its architecture.

---

## 1.4 Design Philosophy

The architecture is based on four principles.

### Principle 1

Content never belongs to the Engine.

The engine knows nothing about mathematics, probability or any subject.

---

### Principle 2

Every page has exactly one educational objective.

Page is the smallest executable unit.

---

### Principle 3

Components are generic.

Hero is Hero.

Reading is Reading.

Experiment is Experiment.

No component knows anything about the educational content.

---

### Principle 4

Educational logic lives inside lesson data.

Software logic lives inside the Engine.

---

## 1.5 Educational Vision

The engine is designed to execute learning experiences rather than displaying information.

A learning experience may include:

• observation

• prediction

• experimentation

• comparison

• reflection

• discussion

• evidence evaluation

• collective feedback

The engine therefore supports educational workflows instead of static pages.

---

## 1.6 Scope

Version 1 supports:

• Hero

• Reading

• Single Choice

• Free Writing

• Word Input

• Word Cloud

• Collective Results

• Sort

• Categorize

• Experiment

• Reflection

• Bridge

Future versions may add additional components without changing the Engine.

---

## 1.7 Out of Scope

Version 1 intentionally excludes:

• authentication

• user management

• cloud synchronization

• lesson editor

• administration panel

• AI generated content

These features must be possible in future versions without redesigning the architecture.

---

## 1.8 Stakeholders

The project has four primary stakeholders.

Learner

Learning Designer

Software Developer

AI Coding Agent

---

## 1.9 Success Criteria

The project is considered successful if:

1. New lessons require only lesson data.

2. New components require no Engine modification.

3. Probability Workshop runs entirely on the Engine.

4. Components are reusable.

5. Educational content remains independent from software implementation.

---

## 1.10 Golden Principles

GP-01

Lesson is data.

---

GP-02

Engine executes.

---

GP-03

Component renders.

---

GP-04

Service contains shared logic.

---

GP-05

Components never know educational content.

---

GP-06

Lessons never contain HTML.

---

GP-07

Lessons never contain JavaScript logic.

---

GP-08

Engine must remain extensible.

---

## 1.11 Architectural Statement

Probability Workshop Engine is a data-driven, component-based learning engine.

Educational content, application logic and presentation layer are completely separated.

This principle governs every architectural decision in the project.

---

## 1.12 Architectural Decisions

### DD-001

Engine is independent from educational content.

Status: Accepted

---

### DD-002

Lesson contains data only.

Status: Accepted

---

### DD-003

Each Page is rendered by exactly one Component.

Status: Accepted

---

### DD-004

Components are reusable and domain-independent.

Status: Accepted

---

### DD-005

The Engine never contains lesson-specific logic.

Status: Accepted

---

END OF CHAPTER 1

Status: LOCKED
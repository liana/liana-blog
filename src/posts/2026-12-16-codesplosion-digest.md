---
layout: layouts/post.njk
title: "Case Study"
date: 2026-12-16
categories:
  - AI Strategy
featured_image: /assets/images/featured/codesplosion-digest.png
excerpt: "A personal web app that puts my meetings, email and tasks on one page each morning, and how I built it so the AI stays honest."
---

## Codesplosion Digest

**What it is.** A personal web app that puts my meetings, email and tasks on one page each morning.

**How it was built.** An AI coding assistant wrote the code under strict rules and checks. I made every product decision and approved each piece before it shipped.

## The problem

My workday lived in too many places. Meetings sat on my calendar, their context was buried in email and notes, and my tasks lived in yet another app. On a busy day it was easy to walk into a meeting having forgotten a promise I made in the last one.

## What I built

Each morning the Today page lays out my meetings. Every meeting gets a dossier with the people, their organization, recent email and a short AI brief. The page also tracks my tasks, shows my AI spend against a weekly budget, and ends the day with a shutdown routine that records what shipped and sets tomorrow's priority.

<figure style="max-width: 30rem; margin: 2.25rem auto;">
  <a href="/assets/images/case-studies/digest-today.png" target="_blank" rel="noopener" title="Open full size"><img src="/assets/images/case-studies/digest-today.png" alt="The Today page, with each feature numbered. All data is made up." style="width: 100%; height: auto; border: 1px solid #E7E5E4; border-radius: 0.5rem; box-shadow: 0 8px 24px -12px rgba(0,0,0,0.25); margin: 0;"></a>
  <figcaption style="font-size: 0.9rem; color: #78716C; text-align: center; margin-top: 0.6rem;">The Today page, with each feature numbered. All data is made up. Click to open full size.</figcaption>
</figure>

## How I measure success

I set the goals before any design work, so every later decision had something to answer to. Each goal has a starting point and a target, and the app records it.

| Goal | Target |
|---|---|
| Meetings with another person that have a dossier ready before they start | Every one |
| Time I spend preparing for a meeting | 5 minutes or less, down from my own estimate in week one |
| Workdays that end with the shutdown routine | 4 of 5 |
| Mornings that open on a priority I chose the night before | 4 of 5 |

Two more goals keep the app itself healthy. AI spend stays at or under $1.50 a week, and no more than 1 in 4 sentences in a brief should fail to match their source.

## The hard question

Claude wrote the code, and the app itself uses AI to write meeting briefs. So the question I kept asking was how I'd know the AI did what it was supposed to do.

I answered it the same way I would for a client, by treating it as two separate problems. The first is the code Claude wrote, which has to be clear, tested and easy to maintain, because I'll be the one changing it later. The second is the model the app calls while it runs, which has to return what we expect every time, without making things up. Deterministic code does most of the work, and the model gets only two jobs, writing each meeting's brief and drafting tomorrow's priority, which also keeps the app cheap to run.

## How I built it

The first five steps kept the code Claude wrote clear and tested, and the last three keep the model honest.

**Ground rules first.** Before any code was written, Claude got written rules it follows in every session. It asks before changing anything, stops and tells me when something fails, and every change has to pass one automatic check.

**A plan written one piece at a time.** The plan covered the problem, the goals above, who the app is for and what it does, and I approved each part before the next. A list of features we agreed not to build kept the project from growing out of control.

**Outside services tested first.** Small test programs checked how the calendar, email, notes and task list really behave. Several surprised us, and those were cheap to fix because nothing had been built on them yet.

**Screens tried before building.** I clicked through rough versions of the screens as a user would. That changed the layout, cut a feature and dropped a goal that duplicated my task list.

**Four checks on every piece.** The app was built in small working pieces. Claude checked its own work, the app ran through scripted tests in a real browser, a fresh reviewer that never saw the build read every change, and I tested it myself before anything shipped.

**The model was tested before it saw real email.** Each model job got evals, practice cases with correct answers written by hand, and I set the passing score before the first run. The smallest, cheapest model passed, so that's the one the app uses.

**Every model answer is checked.** If a sentence in a brief doesn't quote its source email or notes word for word, the app drops it. The model can't change anything on its own.

**Evals keep the model honest over time.** The evals run again whenever the model, its price or a prompt changes. Every answer is logged too, so if the app starts dropping more sentences, I'll know the model is drifting.

## Want this for your team?

This is the same process I bring to you. <a href="https://calendly.com/codesplosion/30min?utm_source=codesplosion.com&amp;utm_medium=website&amp;utm_content=case-study" target="_blank" rel="noopener">Book a 30-minute intro call</a>.

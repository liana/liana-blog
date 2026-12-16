---
layout: layouts/post.njk
title: "Codesplosion Digest"
date: 2026-12-16
categories:
  - Case Study
featured_image: /assets/images/featured/codesplosion-digest.png
excerpt: "A personal web app that puts my meetings, email, tasks and industry news on one page each morning, and how I made sure the AI did its job."
---

**What it is.** A personal web app that puts my meetings, email, tasks and industry news on one page each morning.

**How it was built.** An AI coding assistant wrote the code under strict rules and checks. I made every product decision and approved each piece before it shipped.

## The problem

My workday lived in too many places. Meetings sat on my calendar, their context was buried in email and notes, and the news I follow landed in my inbox next to everything else. On a busy day it was easy to walk into a meeting having forgotten a promise I made in the last one.

## How I'll know it's working

I set the goals before any design work, so every later decision had something to answer to. Each goal has a starting point and a target, and the app records most of them itself, so I never keep score by hand.

| Goal | Target |
|---|---|
| Meetings with another person that have a dossier ready before they start | Every one |
| Time I spend preparing for a meeting | 5 minutes or less, down from my own estimate in week one |
| Workdays that end with the shutdown routine | 4 of 5 |
| Mornings that open on a priority I chose the night before | 4 of 5 |

Two more goals keep the app itself healthy. AI spend stays at or under $1.50 a week, and no more than 1 in 4 brief statements should get dropped for failing the quote check. If that drop rate climbs, it's an early warning that the AI is drifting.

## What I built

Each morning the Today page lays out my meetings. Every meeting gets a dossier with the people, their organization, recent email and a short AI brief. The page also tracks my tasks, shows my AI spend against a weekly budget, and ends the day with a shutdown routine that records what shipped and sets tomorrow's priority.

<figure style="max-width: 30rem; margin: 2.25rem auto;">
  <a href="/assets/images/case-studies/digest-today.png" target="_blank" rel="noopener" title="Open full size"><img src="/assets/images/case-studies/digest-today.png" alt="The Today page, with each feature numbered. All data is made up." style="width: 100%; height: auto; border: 1px solid #E7E5E4; border-radius: 0.5rem; box-shadow: 0 8px 24px -12px rgba(0,0,0,0.25); margin: 0;"></a>
  <figcaption style="font-size: 0.9rem; color: #78716C; text-align: center; margin-top: 0.6rem;">The Today page, with each feature numbered. All data is made up. Click to open full size.</figcaption>
</figure>

Three newsletter pages gather my reading from public feeds and inbox newsletters. Each source keeps only its three newest items, so a busy source can't crowd out a quiet one.

<figure style="max-width: 36rem; margin: 2.25rem auto;">
  <a href="/assets/images/case-studies/digest-news-ai.png" target="_blank" rel="noopener" title="Open full size"><img src="/assets/images/case-studies/digest-news-ai.png" alt="The AI newsletter page, with each feature lettered. All data is made up." style="width: 100%; height: auto; border: 1px solid #E7E5E4; border-radius: 0.5rem; box-shadow: 0 8px 24px -12px rgba(0,0,0,0.25); margin: 0;"></a>
  <figcaption style="font-size: 0.9rem; color: #78716C; text-align: center; margin-top: 0.6rem;">The AI newsletter page, with each feature lettered. All data is made up. Click to open full size.</figcaption>
</figure>

## The hard question

Claude wrote the code, and the app itself uses AI to write meeting briefs. So the question I kept asking was how I'd know the AI did what it was supposed to do.

I answered it the same way I would for a client, by treating it as two separate problems. The first is the code Claude wrote, which has to be clear, tested and easy to maintain, because I'll be the one changing it later. The second is the model the app calls while it runs, which has to return what we expect every time, without making things up. Plain code does most of the work, and the model gets only two jobs, writing each meeting's brief and drafting tomorrow's priority. Code checks everything the model returns before anyone sees it, and keeping the model to two jobs also keeps the app cheap to run.

## How I made sure the AI did its job

**Ground rules first.** Before any code was written, the AI got a set of written rules it follows every time. It asks before changing anything, it stops and tells me when something fails, and every change has to pass one automatic check before it's accepted.

**A product plan written one piece at a time.** The product requirements covered the problem, the goals above, who the app is for and what it does. Each part was reviewed before the next was written. A list of features we agreed not to build kept the project from growing out of control.

**Every outside service tested first.** The app depends on a calendar, email, a task list and news feeds. Small test programs checked how each one really behaves. Several didn't match the plan, and those surprises were cheap to fix because nothing had been built on them yet.

**Screens prototyped before building.** I clicked through rough versions of the screens as a user would. That changed the layout, cut a planned feature and dropped a goal for tracking follow-ups from my notes, because they were already on my task list.

**Every piece passed four checks.** The app development was broken up into smaller working pieces. For each one, the AI checked its own work, the whole app ran through scripted tests in a real browser, a separate AI that hadn't seen the work reviewed every change, catching bugs the builder missed. And finally I smoke tested new features as the app evolved myself before anything shipped.

**The AI was tested before it saw real email.** Each AI job got a set of practice cases with correct answers written by hand, and I set the passing score before the first run. The smallest, cheapest AI model passed, so that's the one the app uses.

**Every AI answer is checked.** If a sentence in a brief doesn't quote its source email or notes word for word, the app drops it. The AI can't change anything on its own.

## Want this for your team?

This is the same process I bring to you. [Email me at info@codesplosion.com](mailto:info@codesplosion.com?subject=Intro%20call) to set up an intro call.

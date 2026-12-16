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

This is the third version of the app. This version keeps the features I opened every day and adds the way I plan my tasks.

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

I answered it the way I would on a professional product team. Regular deterministic code, not AI, gathers every fact on the page. AI does only two jobs, writing each meeting's brief and drafting tomorrow's priority. Everything AI produces gets checked before anyone sees it. Keeping AI to those two jobs also keeps the app cheap to run, under a $1.50 weekly AI budget.

## How I made sure the AI did its job

**Ground rules first.** Before any code was written, the AI got a set of written rules it follows every time. It asks before changing anything, it stops and tells me when something fails, and every change has to pass one automatic check before it's accepted. The [rules are public](https://github.com/liana/ai-governance).

**A product plan written one piece at a time.** The product requirements covered the problem, how we'd measure success, who the app is for and what it does. Each part was reviewed before the next was written. A list of features we agreed not to build kept the project from growing out of control.

**Every outside service tested first.** The app depends on a calendar, email, a task list and news feeds. Small test programs checked how each one really behaves. Several didn't match the plan, and those surprises were cheap to fix because nothing had been built on them yet.

**Screens prototyped before building.** I clicked through rough versions of the screens as a user would. That changed the layout, cut a planned feature and changed how we'd measure success.

**Every piece passed four checks.** The app development was broken up into smaller working pieces. For each one, the AI checked its own work, the whole app ran through scripted tests in a real browser, a separate AI that hadn't seen the work reviewed every change, catching bugs the builder missed. And finally I smoke tested new features as the app evolved myself before anything shipped.

**The AI was tested before it saw real email.** Each AI job got a set of practice cases with correct answers written by hand, and I set the passing score before the first run. The smallest, cheapest AI model passed, so that's the one the app uses.

**Every AI answer is checked.** If a sentence in a brief doesn't quote its source email or notes word for word, the app drops it. The AI can't change anything on its own.

## Want this for your team?

This is the same process I bring to you. [Email me at info@codesplosion.com](mailto:info@codesplosion.com?subject=Intro%20call) to set up an intro call.

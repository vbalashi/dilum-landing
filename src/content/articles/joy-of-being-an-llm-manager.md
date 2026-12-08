---
title: Joy of being an (LLM) manager.
slug: joy-of-being-an-llm-manager
description: I keep looking for ways to simplify routine work. I have already taught
  an agent to read my email and sort files.
date: '2026-04-28T09:13:10+00:00'
updated: '2026-12-08T10:56:37+00:00'
author: nikolai-khrustalev
category: professional-practice
lang: en
products: []
translationGroup: llm-manager
draft: false
---

I keep looking for ways to simplify routine work. I have already taught an agent to read my email and sort files. But agents still sometimes miss things.

Not because they are not trying. Long documents with subtle changes are exactly the kind of task where an LLM can start losing the thread: the context is large, the differences are small, and attention gets diluted.

I had to compare two versions of an agreement without using specialized tools. At first glance, an LLM agent looks perfect for this: fast, flexible, no extra dependencies. But a simple “compare these documents” prompt is not reliable enough when the context is long.

This is where engineering, or maybe managerial, ingenuity helps. Instead of a vague task, you give the agent a more constrained prompt that leaves less room for error:

> Find every clause in the new scanned document, including the appendices. Compare them with the original and highlight any added or missing clauses.

Hallucinations are still possible, but now they are easier to catch. The agent works clause by clause, and a missing piece becomes visible much faster. At least in my case, it worked.

**---**

The second example is editing a document while preserving its layout.

The task was simple: change the content without breaking the visual appearance. Fonts, margins, colors, spacing — everything had to stay as close to the original as possible.

I thought about how I used to check this myself. Visually, of course: open both documents side by side and compare them. So the agent needed the same verification method.

I asked Codex to take screenshots of the original scan and the final document, then compare them visually: fonts, margins, colors, spacing. The key point is that visual similarity can be expressed as a number. That gives the agent a feedback loop: make a change, compare, improve. After a few iterations, Codex got very close to the original.

You do not have to know in advance that this is possible. But if you spend five minutes asking, “how do people compare document layouts?”, the visual comparison approach appears pretty quickly.

> Both examples come down to the same question: before giving a task to an agent, ask yourself: **how will I know the result is correct?**

I try to formulate that answer and put it directly into the prompt.

Sometimes this approach changes not only how the task gets solved, but the task itself.

Previously published on [Substack](https://nikolkox.substack.com/p/joy-of-being-an-llm-manager) and [Medium](https://medium.com/@vbalashi/joy-of-being-an-llm-manager-b7ac15b785d3).

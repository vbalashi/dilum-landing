---
title: Lego for Presales
slug: lego-for-presales
description: How LLM agents help turn a customer hypothesis into a small working example
  — and why that still does not replace real engineering.
date: '2026-06-09T15:42:33+00:00'
updated: '2026-12-08T10:57:11+00:00'
author: nikolai-khrustalev
category: professional-practice
lang: en
products: []
translationGroup: lego-for-presales
draft: false
---

<figure><img src="/images/ghost-6b1025f3a0a47c0001e10370-e8491c1fc59eb27cd2c4.jpg" alt="desk with AI prototype and building blocks"><figcaption>desk with AI prototype and building blocks</figcaption></figure>

When I was a kid, I loved building Lego. I especially liked the instructions.

When you build a model on your own, without the booklet, at first it feels like you have more freedom. You can take any pieces you want and invent your own car, your own crane, your own spaceship. But I would quickly discover the frustrating side of that freedom. The structure leaned to one side, one part was barely holding together, the wheels ended up in the wrong place, and by the end I had built something that made sense only to me.

It worked better with the instructions.

That is a slightly embarrassing thing to admit, because a child's ego wants to believe in pure creativity. But the instructions did more than tell me the order of assembly. They gave me confidence that someone had already selected these pieces, tested them, and made them work together. This was especially obvious with Lego Technic: you could not just stick a pretty piece on top and pretend the model worked. If an axle was in the wrong place, the mechanism would not move. If the gears did not mesh, the model remained a plastic sculpture.

I keep thinking about this when I look at how LLM agents are changing AI prototyping. Not because I suddenly became the kind of person who can easily build everything by hand. Quite the opposite: I know very well the feeling when the idea is clear, the diagram is already in my head, and then the small technical mess begins.

**The main change, I think, is not that anyone can now "build a product". That is a dangerous simplification. Something else has changed: many more people can now turn their hypothesis into a small working example.**

For presales, this matters a lot, because presales already lives in the space between the product and the customer's real situation. A normal demo is good at showing how the product is designed and what is already there. That is what it is for. A customer-specific prototype does something different: it brings the conversation closer to a real workflow, where you can see what you really understood and what only sounded good in the description.

**In a standard demo, the environment is usually prepared.** That is normal: otherwise it would be hard to show the interface calmly, walk through the basic flow, highlight the product's strengths, and explain the logic the team built into it. I do not see that as deception or weakness. It is just that after such a demo there is almost always a next step: translating what everyone saw into the customer's real process.

One customer receives documents in one format, but from three different systems. Another has everything tied to an old mailbox and manual checks. A third customer's source data looks fine during the meeting, and then it turns out that half of the PDFs were scanned ten years ago. A good product may be flexible enough to handle this, but the customer still needs to see not just the possibility, but something close to their own case.

That is why I find prototypes interesting when they are built not "about AI" in general, but around a specific part of the customer's process. The prototype does not have to answer every question. It should make the right questions appear.

Suppose a customer has a stream of documents. Some arrive as scans, some as photos from a phone. The quality varies. From each document, the system needs to extract a few fields, identify the type, produce a short summary, and show the operator where the system is confident and where a human should check.

On a slide, this scenario is easy to make look orderly: OCR, classification, field extraction, summarization, search, operator interface. **The arrows go from left to right, the blocks connect, and the exceptions fit into a small footnote.**

In reality, things get messy. One document is rotated sideways. The second is in German. The third has a handwritten signature. In the fourth, a table has shifted during scanning. The fifth item is not really a document at all, but someone still sent it to the same inbox. At that point, a small prototype becomes more useful than a polished promise.

Such a prototype does not have to look like a product release. It may have a temporary interface and slow processing. A button may not have the name a designer would have chosen. Some errors may still be visible. But if it is built around the customer's scenario, the conversation changes: people stop arguing about the slide and start arguing about the prototype's behavior.

Do we really need this field? Why did the system decide this is a contract? Can we show confidence? What happens if the document is in German? What if there is a handwritten signature? What if the scan is rotated sideways? What if the customer is not allowed to send this data to an external service?

<figure><img src="/images/ghost-6b1025f3a0a47c0001e10370-a6a41dbac9858a537397.jpg" alt="generated interface example for extracting data from an imperfect document"><figcaption>generated interface example for extracting data from an imperfect document</figcaption></figure>

At that moment, the sales conversation becomes more concrete, even though the prototype has not proved anything definitive. It simply pulls the hypothesis out of the presentation and into something people can argue with.

A few years ago, the idea of "building a small product from ready-made models" sounded simpler than it really was. And yes, many people still work more or less in that mode. On paper, it all makes sense: take OCR, add speech-to-text, add classification, add summarization, add search to the flow, and connect everything into one scenario.

More and more often, I catch myself seeing models and open-source projects as building blocks. Not abstractly, as in "AI will help somewhere", but as specific pieces: [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) for OCR and document parsing, [Infinity-Parser](https://arxiv.org/abs/2506.03197) for complex scans, [Higgs Audio](https://huggingface.co/bosonai) for audio, [Gemma](https://ai.google.dev/gemma/docs) or [Qwen](https://github.com/QwenLM) as an LLM layer, [SAM 3](https://huggingface.co/docs/transformers/model_doc/sam3) for image segmentation. Not because these exact names are always required in a project. They simply make it easier to feel that more ready-made parts are now available, and that those parts can be assembled into a first testable scenario.

<figure><img src="/images/ghost-6b1025f3a0a47c0001e10370-1f567123b10bd3b33df1.jpg" alt="generated diagram showing models as blocks for a customer prototype"><figcaption>generated diagram showing models as blocks for a customer prototype</figcaption></figure>

**In practice, I usually got stuck not on the idea, but on the everyday mechanics of development: where to get the model, how to run it, why the library would not install, why the Python version was wrong.** Or why the example from the README worked for the author but failed for me on the third line. The construction set existed, but the pieces were not sorted into neat little bags. They were somewhere in a garage.

People who feel comfortable in that garage moved forward. I would more often start bargaining with myself: maybe drop it, maybe the diagram is enough, maybe we should ask someone more patient. I usually lacked either knowledge, or persistence, or the patience to deal with one more strange error. In theory, all of this was solvable. Psychologically, it often felt like a wall.

LLM agents did not remove this complexity. For me, they moved the point where I usually got stuck.

Now I can begin not with "how do I install this exact library", but with "what output do I actually want". From there, I can gradually ask an agent to look for suitable models, compare their limitations, prepare test data, run several approaches, make a simple interface, and connect everything into one small flow.

The flow may remain fragile, local, and quickly assembled. That is fine if it shows the system's behavior on data that looks like the customer's real data.

For me, this is "Lego for presales".

I do not mean that serious solutions can now be assembled like toys. It is easy to fool yourself here, especially when a mockup suddenly comes alive on the screen and starts to feel like a real system. Production still requires proper engineering: security, architecture, tests, monitoring, permissions, scaling, maintenance, clear UX. An LLM can help one person look into almost all of these areas, but it does not turn that person into an architect, developer, tester, designer, analyst, and salesperson at the same time.

**One person can build a convincing mockup, but a good product is still built by a team.** The important change is timing: the mockup has become available at a stage where, before, there was often only a conversation, a slide, and a request to engineering to "quickly take a look".

When someone in presales brings a small working model into an early meeting, they are testing their own understanding of the problem. What data is needed? Where does the workflow break? What does the customer see as value? What looks like a nice feature only until it meets the real process?

Sometimes such a prototype helps sell. And sometimes, just as importantly, it helps you avoid selling too much.

Slides agree with their author too easily. Any arrow goes where it needs to go, any block integrates with any other block, and exceptions sit quietly in a small footnote. A prototype is less polite: it crashes, slows down, confuses similar documents, asks for examples. That is useful. It brings the conversation back from the world of promises to the world of facts.

Maybe that is why I am not very interested in thinking about the new presales role as someone who "also writes code now". I prefer another way to say it: they have gained one more way to think with their hands.

**Someone in presales does not have to become a full-time engineer, and I certainly do not want to pretend that one person suddenly replaces a team. But they can test the shape of an idea faster, bring engineering an early working sketch, and prepare better input for a conversation about the real product.**

As a kid, I built better with the instructions than without them.

Now the difference is that the instructions can appear while you are building. You describe what you want to assemble. The agent helps find the pieces, suggests the order of assembly, warns you where the structure will fall apart, and sometimes attaches a couple of beams itself.

After that, it still depends on you: whether you understand what exactly you are building, for whom, and why.

Previously published on [Substack](https://nikolkox.substack.com/p/lego-for-presales) and [Medium](https://medium.com/@vbalashi/lego-for-presales-0cd822031bc5).

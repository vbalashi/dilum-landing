---
title: 'AI Safety Summit: a brief outline at the Current State of AI-related Security'
slug: ai-safety-summit-2023
description: Prior to the AI Safety Summit (AISS) event organized by the UK government
  last week on November 1–2, 2023, invited parties were asked to share their views
  on the defined set of topics.
date: '2023-11-07T14:07:01+00:00'
updated: '2026-12-08T10:55:36+00:00'
author: nikolai-khrustalev
category: professional-practice
lang: en
products: []
draft: false
---

> This article was written entirely by a human, without using the powerful summarization capabilities of a modern AI. Aside from the fact that I used some well-known tools to look for synonyms (which is a challenging task for non-natives) and fix all the “a-the” articles that I sometimes forget to put. Therefore, the errors, possible bias and incompleteness are subjective things. I excercise my neurons daily to evolve and improve the imaginary loss function result.

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-cb57e36e82343b828753.jpg" alt="Tech giants are trying to feat an AI on a Summit"><figcaption>Tech giants are trying to feat an AI on a Summit</figcaption></figure>

Prior to the AI Safety Summit (AISS) event organized by the UK government last week on November 1–2, 2023, invited parties were asked to [share their views](https://www.aisafetysummit.gov.uk/policy-updates/#company-policies) on the defined set of topics. Taking the level of this event, all were forced to provide opinions upfront, and everyone did it somewhat differently. This article is a synopsis of the shared materials.

Not only the structure of the responses revealed variations or similarities in approaches, but also the way they attempted to use or, conversely, avoid using suggested terminology. As a result, it is not always easy to compare the practices of different companies, whilst in turn provides clues as to whether the message is clear or too vague.

#### **Responsible Capability Scaling**

The first was an exercise to share thought-provoking ideas about scaling capability, and in particular the responsibilities associated with it. Out of all seven players, among which we can notice all beneficiaries of contemporary frontier model builders like **Meta** (llama2 model), **Microsoft**, **OpenAI** (GPT-3/4 & ChatGPT), **Anthropic** (Claude well known for it’s amazingly wide 100k tokens context window), **Amazon**, **Google**, and last but not least **Inflection** (which is building a personal AI assistant), not many were concise enough.

And what about scaling? It became a stumbling block. Since there was no strict definition of… no, not “scaling”, and not even “responsible”, but rather of the term “*capability*”. Amazon had the audacity to ask for a more precise definition of “*capability*”, which in turn should serve as a trigger for the creation of the “Framework”. Sounds like Amazon does not yet have a framework (which is hardly believable and almost impossible), at least not one they are willing to share with their peers or make public. And according to Amazon, “capability” not necessarily involves “risk”.

In Google's lengthy statement the term “scaling” was not explained to the degree I would expect, either being deliberately cautious about it or keeping it for the main part. They did mention the creation of the Responsible AI Council, and [reiterated general AI principles](https://ai.google/responsibility/principles/) (sometimes they resonate with ones they’ve had for decades, being a “Corporation of Good” or “Don’t be evil” corporation).

Meta, in turn, pointed out that the Fundamental AI Research (FAIR) team has been working on security for the whole decade, as they prioritize security and responsibility, and they referred to a number of artefacts (these are mostly model cards and policies) already produced by this body, or by AI teams in general. Yet not many statements about scalability.

Inflection responds directly to the message, agreeing wholeheartedly that “scaling these models must be done responsibly,” and not emphasizing the definitions. They do provide some concrete steps they are taking, such as “pre-deployment security,” “post-deployment monitoring,” and “global governance efforts.” And not scaling.

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-28940050d1c11daa8910.png" alt="Giants “not” scaling their Frontier Models"><figcaption>Giants “not” scaling their Frontier Models</figcaption></figure>

OpenAI has a more holistic and mature point of view on the subject, as they reveal few valuable point, like

> the RLHF (Reinforcement Learning from Human Feedback) technique used today will probably not be effective anymore when “superintelligence” comes on the scene.

This is due to the fact that “humans will not be able to reliably control **superintelligent** AI systems that are much smarter than us”. And there is a special body within OpenAI they call “**Superalignment**” and we might consider somewhat degree of confidence in it because it is co-led by no less than Ilya Sutskever (co-founder and chief scientist of OpenAI) and Jan Leike (head of Alignment).

And Antropic is the only one that gives us a clear definition of scale:

> We use “scaling” to refer to broadly increasing the capabilities and intelligence of AI systems, either through increasing compute used in training or through algorithmic improvements

While Antropic does not fully follow the recommended structure, it has the [most comprehensive document](https://www.anthropic.com/index/anthropics-responsible-scaling-policy) of any of its peers called “Responsible Scaling Policy”, where they expose a well-structured ideas, introducing so-called AI Safety Levels (as an analogy to the Biosafety Levels /BSL defined by the US government). Antropic leverages the security foundations of [Paul Christiano’s Responsible Scaling Policy (RSP) framework](https://evals.alignment.org/blog/2023-09-26-rsp/#:~:text=An%20RSP%20specifies%20what%20level,capabilities%20until%20protective%20measures%20improve.) and ARC Evals project (AI Research Consulting, also known as the Agent Alignment Research Center). The same document is being used by OpenAI to develop means for AI regularization.

#### **Red Teaming And Model Evaluations**

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-0ba37fc3bf798b5b29b6.jpg" alt="Red Teams perform ethical hacking"><figcaption>Red Teams perform ethical hacking</figcaption></figure>

[Red Teaming](https://www.ibm.com/blog/red-teaming-101-what-is-red-teaming/) (also known as “ethical hacking”) was the next topic of disclosure by the participants, and all reported their significant efforts in this area. Everyone uses a red team, either internal or external, or both, to work on their models to get the right output and make the necessary corrections. As a result, the model behaves more predictably and avoids responses that violate pre-agreed policies.

Again, only Antropic mentioned the very reasonable point:

> “model … demonstrated inability to elicit catastrophic risks during red-teaming (as opposed to merely a commitment to perform red-teaming)”.

This could mean that they have already faced a situation where human-based red-teams were not able to provide the necessary level of security, their efforts were simply not enough. One of the possible solutions could lead to the creation of another (AI-based?) service whose purpose will be to challenge the Frontier models and find the gaps that humans miss.

#### Model Reporting And Information Sharing

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-8ce81af0616d7e7591d8.png" alt="Model vendors sharing their Model Cards"><figcaption>Model vendors sharing their Model Cards</figcaption></figure>

Perhaps the easiest part for any company has been model reporting and information sharing. This is often referred to as a “model card” or “system card". It is a document, sometimes quite detailed, that describes the model’s purpose, capabilities, and other specifics. However, there is no standardized set of metadata that could be mandatory for describing key quantitative or qualitative characteristics. Although there has been an attempt to [bring a standard to this area](https://arxiv.org/pdf/1810.03993.pdf), not everyone follows it’s structure strictly, but just treats it as a best practice example. At least similarities are not always comparable.

#### Security Controls, Including Securing Model Weights

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-523fb3bed5339008dd49.png" alt="Model owners are trying to defend it’s Model Weights from kidnapping"><figcaption>Model owners are trying to defend it’s Model Weights from kidnapping</figcaption></figure>

No one questions the fact that all companies prioritize security measures. Every business protects its intellectual property, and Model Weights is no different (all businesses regard it as core intellectual property). I did not find any discrepancies in the players’ approach to security. In many cases, it is not transparent to the outside world, and often not to those inside who do not have the necessary permissions. And the only way we can be confident that everything is under control is through multiple reassurances. Leaks happen from time to time, but the topic of interest should raise even more concern about potential breaches. Let’s believe in goodness.

When it comes to features not only related to AI, such as *vulnerability discovery*, *reporting of issues and risky content* discovered after model release, here it can be seen a lot of maturity in every company with few fluctuations, and there is no evidence of any additional or extra effort to be taken, as the existing methods work quite well. At least until superintelligence comes into play…

#### Identifiers Of Ai-Generated Material

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-182cc46e76c576c87392.jpg" alt="Model vendors are trying to predict AI-generated content"><figcaption>Model vendors are trying to predict AI-generated content</figcaption></figure>

Is it possible to distinguish an AI-generated text from a human composition? Doubtlessly. Until some precautions are taken. It’s definitely a difficult task, but as in many other fields, there will be a lifelong competition where one model would try to predict the probability of other AI's model origin of the text. Looking at the [recent Kaggle competition](https://www.kaggle.com/competitions/llm-detect-ai-generated-text?utm_medium=email&utm_source=gamma&utm_campaign=comp-llm-text-2023), there could be interesting results. We’ll see.

But for now, when it comes to identifying AI traces, it is mostly about techniques like *watermarking*, *classifiers*, *metadata-based provenance*, digital *signature*, and *fingerprinting*. Most of them are only applicable to generated images and videos (and maybe less often, sound or music generation), while as for text generation, no one published significant descriptions (probably due to lack of existence of good tools for it).

#### Priority research and investment on societal, safety, and security risks

This is important. No one can predict all possible types of misuse, breaches, errors, behaviors, and other dangerous threats.

A “catastrophic risk” is clearly the most crucial. The definition could be arbitrary, so let’s take the one that’s the shortest. And actually the only one. Provided by Antropic.

> It defines a **Catastrophic Risk** as “large-scale devastation (e.g. thousands of deaths or hundreds of billions of dollars in damage) directly caused by an AI model that would not have occurred without it.

Because of the overwhelming effect it describes, I am even afraid to imagine it. Sci-fi writers and post-apocalyptic movie writers have done it so many times that all you have to do is open any video streaming or book library app and you’ll find some examples in the top ten list. I have faith that this will never, ever happen outside of fantasy worlds. Let’s believe in a better future.

The latter belief doesn’t mean that we shouldn’t consider less daunting and more obvious risks. Somewhat less frightening is the notion of “self-replication” or “autonomous replication”. Greatly, “ARC found that early versions of GPT-4 were ineffective at an autonomous replication task”, while Antropic’s model showed “early signs of autonomous self-replication”. Hmm… Ok, it was only a 50% overall success rate (I haven’t dug into the details yet), so we have some time before that happens.

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-42285e939bcb04f11940.png" alt="Antropic’s Claude replicating itself by 50%"><figcaption>Antropic’s Claude replicating itself by 50%</figcaption></figure>

Perhaps the most understandable risks today are closer to science fiction stories. CBRN (chemical, biological, radiological, and nuclear) or persuasion (sounds like nudges in behavioral economics or vote manipulation).

Google emphasizes its current focus on risk management: *misinformation*, *bias, toxicity, studying societal impacts, protecting customer privacy, building robust and reliable systems*, and developing techniques like *constitutional AI* to align with human values.

> We just have to keep in mind that in many of today’s issues, AI won’t be the main evil, but it could be used as a weapon in someone’s unaccountable hands.

**Fact**: job displacement was not in the scope of any participant’s answer… In any case, everyone should benefit from the use of AI, not suffer from it.

#### **Data Input Controls and Audits**

You may have heard that training is not as complicated as the preparation step, which requires a tremendous amount of data entry control and auditing. To ensure that the false, confusing, misleading or dangerous information is not disseminated in the results, everyone takes serious measures while collecting the data. Most of the information comes from the public web, sometimes licensed from third parties, and also provided by human trainers. The latter should be the case for some specific scenarios, as the amount of stored information is hardly comparable to live user input. The next level is a censorship which involves reducing things like hate speech, adult content, personal information, and spam.

<figure><img src="/images/ghost-6b102612a0a47c0001e1039a-9b10a2b33f213fc2417c.png" alt="Data collection and filtering"><figcaption>Data collection and filtering</figcaption></figure>

The output depends on how carefully the data is cleaned and curated. This needs to be a very robust, multi-step approach since the cost of error is high: retraining the model or updating its weights is neither time nor cost efficient.

#### Wrapping up

*Soon* after the results of the UK’s AISS, the [EU’s International AI Summit](https://global-aiconference.com/), several [White House Voluntary AI Commitments](https://www.whitehouse.gov/briefing-room/statements-releases/2023/07/21/fact-sheet-biden-harris-administration-secures-voluntary-commitments-from-leading-artificial-intelligence-companies-to-manage-the-risks-posed-by-ai/), we are expecting everything to be well coordinated and synchronized across multiple groups, teams an councils. Hopefully all following humanistic goals, not geopolitical ones.

> I’m not drawing any conclusions from the above, just giving my summary and letting you think about whether you consider the current states of AI security issues to be mature, or still at the very beginning of time.

Previously published on [Medium](https://medium.com/@vbalashi/ai-safety-summit-a-brief-outline-at-the-current-state-of-ai-related-security-675b405548b2).

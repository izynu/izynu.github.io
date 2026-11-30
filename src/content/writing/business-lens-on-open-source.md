---
title: 'A business lens on open-source work'
description: 'What a BBA in Entrepreneurship changes about how I decide what to build.'
date: 2026-11-08
topic: 'Entrepreneurship'
readingTime: '6 min read'
repo: 'https://github.com/izynu'
draft: false
---

I study business through a BBA in Entrepreneurship, and I write open-source software on the side. For a while those felt like two separate lives. One was about finding opportunities and operating ventures; the other was about commits and issues. They have more in common than I expected, and the course work has changed how I choose what to build.

## Opportunity before product

The first thing a business course gives you is a vocabulary for the moment before there is a product. Opportunity recognition, customer discovery, the distinction between a problem worth solving and a problem you happen to find interesting.

That distinction is uncomfortable when you apply it to code. It is easy to spend a month building a tool because the tool is satisfying to build. The course work asks a harder question: who has this problem, how do they solve it now, and what would have to be true for them to switch? For an open-source project the answers are quieter than for a startup, but they are not optional. A library nobody installs and a venture nobody buys fail the same way.

I still build things because they are interesting. I try to be honest that this is what I am doing, rather than dressing it up as market validation I did not do.

## The cost of the wrong thing

Every hour spent on a project that should not exist is an hour not spent on one that should. Entrepreneurship course work returns to sunk cost and opportunity cost more than any other idea, and in open-source the cost is easy to hide. There is no payroll, so there is no visible burn. There is just time, and the maintenance that arrives later.

One of the reasons I now write down limits for each project, in the README and on the project page, is that it forces the decision earlier. If I cannot name what the tool does not do, I probably have not thought about who it is for. The limits section is a small piece of business discipline wearing a documentation cloak.

## A repository is a product

The lecture model of a product has a customer, a value proposition, a channel, and an operating cost. A repository has a user, a reason to use it, a way to find it, and maintenance. Naming those four things changes what I ship.

Documentation is not a nicety; it is the channel. If someone cannot install the tool from the README in a few minutes, the tool may as well not exist, no matter how good the code is. Installation instructions, a quickstart, and an honest list of requirements are the equivalent of a storefront.

Support has a cost, and it does not go away when the project is free. Issues arrive. Some are bugs, some are questions, and some are requests that would take the project in a direction it was not built for. A product manager decides what is in scope. An open-source maintainer has to make the same call, usually alone, and usually without the language for it. The course work gave me the language: scope, positioning, and the willingness to say no to a feature because it does not serve the user the project is actually for.

## Distribution is part of the design

One of the less obvious lessons is that how a thing is delivered is part of the thing. A desktop tool that installs as a single executable is easier to trust than one that needs a runtime, a package manager, and a config file. A skills package that is plain markdown can be read and audited by the person installing it. Those are product decisions, not engineering details, and they affect whether anyone uses the work.

I think about the same thing with the sites I build. A page that loads no third-party scripts is not just faster; it is a different promise to the reader. The promise is part of the proposition.

## Stating limits is positioning

The habit I have carried furthest is the one I did not expect to matter: saying what a thing does not do.

In business terms this is positioning, and positioning is a decision about who the product is not for. A tool that claims to do everything is trusted by no one, because the claim is too broad to be true. A tool that says "this handles desktop-play quests for one game platform, it does not run the game, and the platform does not endorse this use" tells you exactly where you stand. Some people will walk away. The ones who stay know what they are getting.

I did not learn that from a framework. I learned it from watching what happens when a project overpromises: the issues fill with people asking for the thing it never claimed to do, and the maintainer spends their time explaining rather than building.

## What this does not make me

I want to be careful here. Studying entrepreneurship is not the same as having run a company. I have not raised money, I have not had customers in any commercial sense, and I am not going to describe my repositories as a portfolio of ventures. They are projects, some used by other people, most maintained by one person.

What the course work has done is give me a way to think about the projects as more than code: as things with users, costs, scope, and a reason to exist. That is a small shift and a useful one. It has made me slower to start and quicker to stop, which for someone who likes building is probably the right direction.

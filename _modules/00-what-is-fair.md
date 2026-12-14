---
title: "What is FAIR data, and why do I need it?"
number: 0
variant: "Short – 20-minute primer"   # the long version is 00-more-publications-stronger-grants
summary: "FAIR stands for Findable, Accessible, Interoperable and Reusable. The FAIR principles aim to make data, metadata and other digital research outputs easier for people and machines to find, access, understand and reuse, whether openly available or subject to access restrictions. This module is a foundation primer for audiences new to the topic."
benefit: "Know what the four letters ask of your data and metadata, and what FAIR doesn't mean."
certificate: "What FAIR data is: the four groups of FAIR principles and common misconceptions"
duration: 20
prerequisites: []
sources:
  - name: "Wilkinson et al. 2016 (Scientific Data)"
    url: "https://www.nature.com/articles/sdata201618"
    note: "The original FAIR Guiding Principles paper"
  - name: "GO FAIR Foundation – FAIR Principles"
    url: "https://www.go-fair.org/fair-principles/"
    note: "GFF's definitions and examples of the 15 FAIR principles"
  - name: "RDMkit – Why RDM?"
    url: "https://rdmkit.elixir-europe.org"
    note: "Framing for why FAIR matters in practice"
  - name: "The Turing Way – FAIR principles"
    url: "https://book.the-turing-way.org/reproducible-research/rdm/rdm-fair/"
    note: "Plain-language chapter on the FAIR principles; source of the FAIR illustration by Scriberia (CC BY 4.0)"
  - name: "FAIR Principles in a nutshell"
    url: "https://fairsharing.org/educational/#fair"
    note: "Factsheet summarising the FAIR Principles"
  - name: "OpenAIRE – How to make your data FAIR"
    url: "https://www.openaire.eu/how-to-make-your-data-fair"
    note: "Guide for researchers, letter by letter, with links to repositories and standards"
tags: [foundations, principles]
drawnFromExistingResources: true
# Foundational primer – belongs to both playbooks
playbook: [fairification, communicate-advocate]
audience: [researcher, phd-student, postdoc, pi, rdm-peer]
scenario: [starting-project, training-team, advocating-internally]
dataType: [n-a]
intent: [motivate, signpost]
session:
  - title: "What FAIR stands for"
    minutes: "0–5"
    script: "FAIR stands for Findable, Accessible, Interoperable and Reusable. The FAIR Guiding Principles were published in 2016 in Scientific Data. There are 15 of them, in four groups, one for each letter. They aim to make data, metadata and other digital research outputs, such as software and workflows, easier to find, access, understand and reuse. FAIR is particularly concerned with machine-actionability: enabling computers to find, access, interpret and reuse digital research outputs with minimal human intervention. Data are information collected, generated or used during research. Metadata are information describing data and other research outputs. The FAIR principles are applicable across research disciplines, but how they are interpreted and implemented can vary among communities. FAIR should be considered throughout the research lifecycle, whether the data will be shared openly or with restricted access."
    principles: ["F", "A", "I", "R"]
    slide:
      headline: "FAIR: Findable, Accessible, Interoperable, Reusable"
      lines:
        - "15 principles, in four groups"
        - "Published in 2016 in Scientific Data ([Wilkinson et al.](https://www.nature.com/articles/sdata201618))"
        - "For people and for machines"
        - "For data, metadata and other digital research outputs"
        - "For openly available and restricted-access resources"
        - "Applicable across research disciplines, with community-specific implementations"
      image:
        src: "/assets/images/turing-way/fair-principles.jpg"
        alt: "Illustration of the FAIR principles as a building on a path, with Findable, Accessible, Interoperable and Reusable in four circles around it"
        credit: "The Turing Way project illustration by Scriberia. Used under a CC-BY 4.0 licence. DOI: [10.5281/zenodo.3332807](https://doi.org/10.5281/zenodo.3332807)"
  - title: "The four groups"
    minutes: "5–10"
    script: "One explanation per letter. Findable: data and metadata have unique, persistent identifiers and are described and indexed so that people and machines can find them. Accessible: data and metadata can be retrieved using their identifiers through standard, open protocols, with access restrictions where necessary. Metadata remain available even if the data do not. Interoperable: data and metadata use shared formats and FAIR vocabularies, and include meaningful links to related resources, so they can be understood and combined across systems. Reusable: data and metadata are richly and accurately described, have clear licences and detailed provenance, and meet relevant community standards. The metadata needed to find a dataset may differ from the metadata needed to understand and reuse it."
    tip: "Keep this to the four groups. If people want the 15 principles, point them to [GO FAIR](https://www.go-fair.org/fair-principles/)."
    slide:
      headline: "The 15 principles, in four groups"
      cards:
        - title: "Findable"
          text: "Data and metadata have unique, persistent identifiers and are described and indexed so that people and machines can find them."
        - title: "Accessible"
          text: "Data and metadata can be retrieved using their identifiers through standard, open protocols, with access restrictions where necessary. Metadata remain available even if the data do not."
        - title: "Interoperable"
          text: "Data and metadata use shared formats and FAIR vocabularies, and include meaningful links to related resources, so they can be understood and combined across systems."
        - title: "Reusable"
          text: "Data and metadata are richly and accurately described, have clear licences and detailed provenance, and meet relevant community standards."
  - title: "Three misconceptions"
    minutes: "10–15"
    script: "Three things people often believe about FAIR. Ask for hands on each, then go through them."
    slides:
      - headline: "Which of these have you heard?"
        poll:
          question: "Which of these have you heard, or believed?"
          options: ["FAIR means open", "FAIR is just for big repositories", "FAIR is just a checklist"]
      - headline: "FAIR ≠ OPEN"
        lines:
          - "Accessible doesn't necessarily mean open: restricted access is allowed"
          - "FAIR requires open communication protocols, but the data themselves can have access restrictions"
          - "<strong>As open as possible, as closed as necessary</strong>"
        notes: "The openness of the communication protocol is distinct from the openness of the data. For example, HTTPS is an open protocol that can also support restricted access. Similarly, a clear data usage licence does not necessarily have to be an open licence."
      - headline: "FAIR isn't only for big repositories, or a checklist"
        lines:
          - "Not just for big repositories: FAIR applies to your own research outputs too, including spreadsheets, software and workflows"
          - "Not just a checklist: principles you apply with judgement, taking account of your research community's needs and standards"
        notes: "Repositories and other research infrastructures can help address many FAIR requirements, whilst others depend on the information researchers provide. There is no single way to implement FAIR across all research communities. FAIRness is also distinct from data quality: making data FAIR helps others find, understand and evaluate them, but does not guarantee their scientific quality."
  - title: "Where to go next"
    minutes: "15–20"
    checkpoint: true
    script: "Don't try to cover everything here. These are the places to go for more."
    slide:
      headline: "Where to go next"
      lines:
        - "[GO FAIR](https://www.go-fair.org/fair-principles/): the 15 principles with examples"
        - "[RDMkit](https://rdmkit.elixir-europe.org): why FAIR matters in practice"
        - "[Wilkinson et al. 2016](https://www.nature.com/articles/sdata201618): the original paper"
        - "[OpenAIRE guide](https://www.openaire.eu/how-to-make-your-data-fair): how to make your data FAIR, letter by letter"
      prompt: "Which aspect of FAIR could you improve the most for your own data?"
---

This is the short version of the FAIR introduction. For the full session, use the [long version](../00-more-publications-stronger-grants/).

This module sets out the basic vocabulary used in the rest of the playbook. Don't rewrite what others have already explained well. Draw on trusted resources and adapt them for your audience.

## The 15 principles, in four groups

- **Findable** – data and metadata have unique, persistent identifiers and are described and indexed so that people and machines can find them
- **Accessible** – data and metadata can be retrieved using their identifiers through standard, open protocols, with access restrictions where necessary. Metadata remain available even if the data do not
- **Interoperable** – data and metadata use shared formats and FAIR vocabularies, and include meaningful links to related resources, so they can be understood and combined across systems
- **Reusable** – data and metadata are richly and accurately described, have clear licences and detailed provenance, and meet relevant community standards

## Common misconceptions to surface

- "FAIR means open" – no. FAIR requires open communication protocols, but the data themselves can be open or closed; you just need to be clear about access
- "FAIR is just for big repositories" – it applies to your own research outputs too, including spreadsheets, software and workflows
- "FAIR is just a checklist" – FAIR is a set of principles that you apply with judgement, taking account of your research community's needs and standards

## Recommended further reading

Link to these rather than reproducing them:

- [GO FAIR – FAIR principles](https://www.go-fair.org/fair-principles/)
- [RDMkit – FAIR foundations](https://rdmkit.elixir-europe.org/)
- [The Turing Way – FAIR principles](https://book.the-turing-way.org/reproducible-research/rdm/rdm-fair/)
- [OpenAIRE – How to make your data FAIR](https://www.openaire.eu/how-to-make-your-data-fair)
- [FAIRsharing](https://fairsharing.org/) and [FAIRsharing Educational](https://fairsharing.org/educational): find standards, repositories and policies relevant to your research; explore factsheets
- [FAIR Cookbook: practical guidance and recipes for implementing FAIR](https://faircookbook.elixir-europe.org/)

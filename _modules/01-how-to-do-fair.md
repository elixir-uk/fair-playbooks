---
title: "Tools and resources to create and support FAIR data"
number: 1
summary: "A hands-on tour of three resources every life science RDM professional should know: RDMkit for orientation, the FAIR Cookbook for a specific task and FAIRsharing for standards, repositories and policies. Participants try each one with their own discipline or data type, then get a quick map of more specific tools for each letter of FAIR."
certificate: "Using tools and resources for FAIR data: RDMkit, the FAIR Cookbook and FAIRsharing"   # what the certificate of attendance says was covered
duration: 40
prerequisites: ["00-what-is-fair"]
timing_note: "If you're short of time, shorten each exercise to two minutes and read through the tools by FAIR letter without discussion."
leadContributors: ["Munazah Andrabi"]
sources:
  - name: "RDMkit"
    url: "https://rdmkit.elixir-europe.org"
    note: "Broad orientation: how to approach RDM for your kind of data, by topic, discipline and stage of the research data lifecycle."
  - name: "FAIR Cookbook"
    url: "https://faircookbook.elixir-europe.org"
    note: "Step-by-step recipes for specific FAIRification tasks"
  - name: "FAIRsharing"
    url: "https://fairsharing.org"
    note: "Curated, cross-disciplinary registry of standards, databases and policies, including the relationships among them, searchable by discipline, subject and data type"
tags: [resources, signposting, tools, hands-on]
playbook: [fairification]
audience: [rdm-peer, postdoc, researcher]
scenario: [starting-project, mid-project, training-team]
dataType: [mixed]
intent: [signpost, how-to, hands-on-exercise]
slide_title: "Tools and resources for FAIR data"
slide_subtitle: "What each one is for, and when to reach for it"
benefit: "Know which of three tools to open for which question, and where to look for anything else."
session:
  - title: "Three tools to know"
    minutes: "0–5"
    script: "Welcome. This session is a practical tour of the tools and resources that help you make data FAIR. By the end you'll have tried three core tools yourselves, you'll know where to find more specific tools for whichever letter or category of FAIR you need help with, and you'll know where to look for anything we don't cover."
    tip: "Many tools and resources support more than one aspect of FAIR and complement one another. Say so now, so people aren't surprised when the same tool turns up twice later."
    slide:
      headline: "Three tools, one map"
      lines:
        - "[RDMkit](https://rdmkit.elixir-europe.org) - Where do I start with research data management at any stage of the research data life cycle?"
        - "[FAIR Cookbook](https://faircookbook.elixir-europe.org) - How do I carry out a specific FAIRification task?"
        - "[FAIRsharing](https://fairsharing.org) - Which standards, databases and policies are relevant to my research?"
        - "Then a quick tour of tools for each letter of FAIR"
  - title: "RDMkit"
    minutes: "5–10"
    script: "RDMkit is maintained by ELIXIR, Europe's life-science data infrastructure. It's a community-maintained guide to good research data management, across the whole data lifecycle and not only FAIR. Think of it as your first stop for the question: how do I approach data management for my kind of data? It's organised by topic, discipline and stage of the research data lifecycle, so there are several ways to find guidance relevant to your work. Let's try it. In pairs, find the section for your own discipline, if there is one, and search for one topic you're unsure about, such as sensitive data, data management plans or metadata. In three minutes, tell us one thing you learned."
    tip: "[RDMkit](https://rdmkit.elixir-europe.org) doesn't cover every discipline equally. If a pair can't find their field, encourage them to explore the cross-disciplinary guidance by topic or stage of the research data lifecycle. If they still can't find what they need, treat that as a useful finding, note it as a gap and move on. If people are clearly stuck, suggest a topic for them to view, for example Human data, but only if it is relevant to your audience."
    slide:
      headline: "RDMkit: where do I start?"
      lines:
        - "Find your discipline. Is it there?"
        - "Search one topic you're unsure about"
        - "[rdmkit.elixir-europe.org](https://rdmkit.elixir-europe.org)"
      prompt: "In pairs, 3 minutes: one thing you didn't know"
  - title: "FAIR Cookbook"
    minutes: "10–15"
    script: "The FAIR Cookbook came out of FAIRplus, a European project that ran from 2019 to 2022 and developed guidelines and tools for making life-science data FAIR. Where RDMkit gives you broad orientation, the Cookbook gives you step-by-step recipes for specific tasks, such as assigning identifiers or choosing a data licence. The recipes are organised by FAIR letter or category and by task. The Cookbook, RDMkit and FAIRsharing complement one another, with cross-links among them where relevant. In pairs, find a recipe on identifiers or licensing and skim read it. Is it written for a beginner, or does it assume a technical background? In three minutes, tell us one recipe you'd bookmark for your own work."
    slide:
      headline: "FAIR Cookbook: how do I do this step?"
      lines:
        - "Find a recipe on identifiers or licensing"
        - "Beginner, or technical?"
        - "[faircookbook.elixir-europe.org](https://faircookbook.elixir-europe.org)"
      prompt: "In pairs, 3 minutes: one recipe you'd bookmark"
  - title: "FAIRsharing"
    minutes: "15–20"
    script: "FAIRsharing is a curated, cross-disciplinary registry of standards, databases and policies, and the relationships among them. You don't deposit data here, but instead search for resources relevant to your research, by discipline, subject or data type. You can explore which standards a repository implements, which repositories implement a particular standard, and which resources are recommended by funder or journal policies. Repository records also provide information about features such as identifier schemes, access conditions, licences and preservation policies. Being listed in FAIRsharing doesn't automatically mean a community endorses a resource, so check its status, relationships and any recommendations. In pairs, search for your own data type, organism or discipline, for example single cell. Pick one result and explore its relationships with other resources. Can you identify a relevant standard or repository? In three minutes, tell us one thing you found that could help with your own research."
    tip: "Coverage varies among disciplines. If participants cannot find a relevant disciplinary resource, encourage them to explore related disciplines or cross-disciplinary standards and repositories. FAIRsharing welcomes community contributions, including suggestions for missing resources and updates to existing records."
    slide:
      headline: "FAIRsharing: which resources are relevant to my research?"
      lines:
        - "Search your data type, organism or discipline"
        - "Explore a record: what standards, databases or policies are linked to it?"
        - "What does the record tell you about the resource?"
        - "[https://fairsharing.org](https://fairsharing.org)"
      prompt: "In pairs, 3 minutes: find something that could help with your research. Anything you didn't know existed?"
  - title: "Tools by FAIR letter"
    minutes: "20–35"
    script: "Beyond these three resources, there are dozens more, usually catering for one of the FAIR letters or categories. This is a quick tour; the full list of tools and their uses is in your handout. Findable: DataCite and Crossref support the registration of DOIs for research outputs, ORCID provides identifiers for researchers and ROR for research organisations. Identifiers.org provides resolution services for identifiers from many databases. Persistent identifiers, rich descriptive metadata and searchable resources all contribute to findability. Accessible: choose an appropriate disciplinary, institutional or generalist repository that supports retrieval through open communication protocols, with authentication and authorisation where needed. Examples include GEO for expression data, ENA for sequencing and Zenodo for a wide range of data types. Check whether the repository has a policy for keeping metadata available even if the data themselves are no longer available. Interoperable: use shared formats and knowledge representation languages, terms and identifiers from FAIR vocabularies, and meaningful links to related research outputs. The OBO Foundry includes many widely used life-science ontologies, such as the Gene Ontology, Cell Ontology, ChEBI, UBERON, OBI and the Human Phenotype Ontology. Use FAIRsharing to discover relevant vocabularies and other standards, and tools such as the Ontology Lookup Service to explore individual terms and their identifiers. Resources such as Bioschemas and the ISA framework support structured descriptions of research outputs, helping people and software interpret and combine information. Reusable: rich and accurate metadata, clear licences, detailed provenance and relevant community standards all support reuse. The Creative Commons licence chooser helps you select an appropriate Creative Commons licence. FAIRsharing helps you identify relevant community standards, including metadata schemas, reporting guidelines and vocabularies. Tools for documenting your data and guidance on suitable file formats also help others understand and reuse your research outputs."
    tip: "About three minutes per letter. Let people follow on their own screens. Use FAIRsharing and the ontology tools appearing under several letters to show that the FAIR letters overlap. Where repositories come up, you can point to your own institution's repository."
    slide:
      headline: "More tools, by letter"
      lines:
        - "F: [DataCite](https://datacite.org), [Crossref](https://www.crossref.org), [Identifiers.org](https://identifiers.org/), [ORCID](https://orcid.org), [ROR](https://ror.org), [FAIRsharing](https://fairsharing.org)"
        - "A: open protocols (e.g. HTTPS), disciplinary repositories, [Zenodo](https://zenodo.org), your institution's repository"
        - "I: [OLS](https://www.ebi.ac.uk/ols4/), [OBO Foundry](https://obofoundry.org), [BioPortal](https://bioportal.bioontology.org), [FAIRsharing](https://fairsharing.org), [Bioschemas](https://bioschemas.org), [ISA](https://isa-tools.org/), [FAIRDOMhub](https://fairdomhub.org/)"
        - "R: Creative Commons licence chooser, [FAIRsharing](https://fairsharing.org), [URGE](https://urge.usn.no/), file-format guidance, ontology tools"
  - title: "Wrap-up"
    minutes: "35–40"
    checkpoint: true
    script: "Two things to take away. RDMkit for orientation, the FAIR Cookbook for a specific task, FAIRsharing for discovering relevant standards, databases and policies and exploring the relationships among them. And today was an orientation. Come back to these tools when you need them. Which one tool are you most likely to use in the next month?"
    tip: "Send the handout afterwards: the quick reference, the full list by FAIR letter and the other things to consider."
    slide:
      headline: "Come back when you need them"
      lines:
        - "[RDMkit](https://rdmkit.elixir-europe.org): orientation"
        - "[FAIR Cookbook](https://faircookbook.elixir-europe.org): a specific FAIRification task"
        - "[FAIRsharing](https://fairsharing.org): discovering standards, databases, policies and their relationships"
      prompt: "Which tool will you use in the next month?"
---

## The situation

This module is for people who know what FAIR is but not which tools help them do it: researchers, data stewards and trainers who will go on to run the session themselves. They have usually come across one or two of these resources and don't know when to use which.

This module doesn't explain FAIR. If the room needs that first, run [What is FAIR data, and why do I need it?](../00-what-is-fair/). The three core tools come up again in later modules.

## The decision

Participants leave knowing which tool to use for which purpose, having tried each one on their own discipline, and knowing where to find more specific tools for the letter of FAIR they need help with.

## The session plan

{{ page.timing_note }}

<div class="session-slot"></div>

## Participant materials

| Material | Source | Status |
|---|---|---|
| The three core tools | [RDMkit](https://rdmkit.elixir-europe.org), [FAIR Cookbook](https://faircookbook.elixir-europe.org), [FAIRsharing](https://fairsharing.org) | **Linked**, used live in the exercises |
| Quick reference, tools by FAIR letter, other things to consider | Compiled at the BioFAIR Pathfinder Contentathon (lead: Munazah Andrabi) | **Handout**, below. Send it after the session. |

### Quick reference

| Tool | Background | Best for |
|---|---|---|
| [RDMkit](https://rdmkit.elixir-europe.org) | Maintained by ELIXIR | Broad orientation: how to approach RDM for your kind of data, by topic, discipline and stage of the research data lifecycle. |
| [FAIR Cookbook](https://faircookbook.elixir-europe.org) | Grew out of the FAIRplus project (2019–2022) | A specific FAIRification task, with step-by-step recipes |
| [FAIRsharing](https://fairsharing.org) | A curated, cross-disciplinary registry of standards, databases and policies | Discovering relevant resources, exploring the relationships among them and informing the selection of standards and repositories |

### Tools by FAIR letter

Many tools support more than one aspect of FAIR. They are grouped here according to their main uses, with cross-references where appropriate.

**Findable:** globally unique and persistent identifiers for data and metadata; rich metadata that explicitly identify the data they describe; registration or indexing in a searchable resource.

- Identifiers: [DataCite](https://datacite.org) (DOI registration for research outputs, including datasets), [Crossref](https://www.crossref.org) (DOI registration for scholarly outputs, including publications), [Identifiers.org](https://identifiers.org) (Resolution of compact identifiers across many life-science databases, part of ELIXIR), [ORCID](https://orcid.org) (researchers), [ROR](https://ror.org) (organisations), the [Digital Preservation Coalition's guidance on identifier systems](https://www.dpconline.org/handbook/technical-solutions-and-tools/persistent-identifiers), and [FAIRsharing](https://fairsharing.org/advancedsearch?operator=_and&fields=(operator=_and%26globallyUnique=true%26persistent=true%26resolvable=true)) (discover globally unique, persistent and resolvable identifier schemes).
- Finding repositories: [FAIRsharing](https://fairsharing.org), which provides information about research data repositories (among other resource types) and their characteristics.
- Structured metadata and web discovery: [Bioschemas](https://bioschemas.org), which builds on [Schema.org](https://schema.org) to support structured descriptions of life-science resources, helping search engines such as [Google Dataset Search](https://datasetsearch.research.google.com/) discover them.
- Research software discovery: [bio.tools](https://bio.tools) (ELIXIR's registry of bioinformatics tools, described using the [EDAM](https://edamontology.org/page) ontology).

**Accessible:** retrieval of data and metadata using their identifiers through standard, open communication protocols, with authentication and authorisation where needed; continued availability of metadata even if the data are no longer available.

- Protocols: HTTPS for retrieving data and metadata; [OAI-PMH](https://www.openarchives.org/pmh/) for harvesting metadata.
- Repositories: [Zenodo](https://zenodo.org) (generalist repository, hosted at CERN, with DataCite DOIs and versioning), [GEO](https://www.ncbi.nlm.nih.gov/geo/) (gene expression, NCBI) and [ENA](https://www.ebi.ac.uk/ena/) (sequencing, EMBL-EBI). Check your own: <span class="repo-slot" data-profile-repo>[ your institution's repository ]</span>.
- Repository capabilities: use [FAIRsharing](https://fairsharing.org) to explore repository access conditions, identifier schemes and preservation policies.

**Interoperable:** shared knowledge representation languages and formats, vocabularies that are themselves FAIR, and meaningful links to related resources, so data and metadata can be interpreted and combined across systems.

- Vocabulary discovery: [FAIRsharing](https://fairsharing.org), for discovering relevant vocabularies and their relationships with other standards and repositories.
- Ontologies and term lookup: [Ontology Lookup Service](https://www.ebi.ac.uk/ols4/), for exploring ontology terms, definitions and identifiers; [OBO Foundry](https://obofoundry.org), which includes widely used life-science ontologies such as the Gene Ontology, Cell Ontology, ChEBI, UBERON, OBI and the Human Phenotype Ontology; [BioPortal](https://bioportal.bioontology.org), which includes biomedical ontologies from within and outside OBO.
- Other controlled vocabularies and standards: [FAST](https://www.oclc.org/research/areas/data-science/fast.html), a controlled subject vocabulary; [ISO 639](https://www.iso.org/iso-639-language-code) for languages.
- Structured metadata and relationships: [Bioschemas](https://bioschemas.org) (see Findable); [ISA](https://isa-tools.org/index.html) (Investigation, Study, Assay), a framework for describing experiments and their associated data; [FAIRDOMHub](https://fairdomhub.org), a data management platform built on the ISA framework for multi-omics experiments.

**Reusable:** rich, accurate and relevant descriptions of data and metadata; clear and accessible licences; detailed provenance; and adherence to relevant community standards.

- Licensing: the [Creative Commons licence chooser](https://chooser-beta.creativecommons.org), which helps you select a Creative Commons licence and provides machine-readable licence information.
- Metadata standards and their discovery: [FAIRsharing](https://fairsharing.org) and the [Data Documentation Initiative](https://ddialliance.org). Examples of domain-relevant minimum-information standards include MIAME, MIMARKS, MIAPPE, MIAPE and MIQAS.
- Metadata documentation: the [URGE](https://urge.usn.no/) tool for writing a dataset README (University of South-Eastern Norway).
- File formats: [FAIR Spectra](https://fairspectra.net/) and the File Check Assistant from the UK Centre for Ecology and Hydrology.
- Provenance and packaging: [RO-Crate](https://www.researchobject.org/ro-crate/), for packaging research outputs with structured metadata, including provenance.
- Standard vocabularies: the ontology tools listed under Interoperable, because rich, standardised annotation also supports reuse.

### Other things to consider

- Data management planning: [DMPonline](https://dmponline.dcc.ac.uk) (Digital Curation Centre) and the [Data Stewardship Wizard](https://ds-wizard.org).
- The [OSF](https://osf.io/) (Open Science Framework) for organising, documenting and sharing research projects and their outputs.
- Assessing FAIRness: [FAIRassist](https://fairassist.org/tools) provides an actively maintained list of FAIR assessment tools. Examples include [F-UJI](https://www.f-uji.net) and the FAIRsFAIR project's [assessment tools](https://www.fairsfair.eu/tools-software). Automated assessments can help identify opportunities to improve FAIRness, but do not necessarily address every aspect of FAIR or establish data quality.

## What to adapt locally

- **Your institution's repository**: <span class="repo-slot" data-profile-repo>[ your institution's preferred repository ]</span>. Use it as an example when discussing repository capabilities and FAIR.
- **Research data support**: <span class="repo-slot" data-profile-team>[ set up your institution profile ]</span>, for disciplines the three tools don't cover well.
- **Examples in the exercises**: swap "single cell" in the [FAIRsharing](https://fairsharing.org) exercise for a data type your audience works with.

Before the session, check that [RDMkit](https://rdmkit.elixir-europe.org), the [FAIR Cookbook](https://faircookbook.elixir-europe.org) and FAIRsharing load on the venue's network, since institutional firewalls sometimes block them. Participants need a laptop or phone; pairs can share one. Check whether your audience's disciplines are well covered in RDMkit and FAIRsharing, so you're ready if they aren't.

## What goes wrong

**Someone's discipline isn't well covered.** Say so; coverage varies. Suggest they ask <span class="repo-slot" data-profile-team>[ research data support ]</span> for discipline-specific guidance, and mention that [RDMkit](https://rdmkit.elixir-europe.org) and [FAIRsharing](https://fairsharing.org) both accept community contributions.

**The network blocks one of the sites.** Show it on your own screen instead of asking everyone to reach it.

**You run out of time before the tools by FAIR letter.** Read it through quickly rather than dropping it, and point to the handout.

**Someone already knows all three tools.** Ask them to help other pairs, or to find one tool in the handout that's new to them.

**The session turns into a list of links.** Keep each tool tied to a question: where do I start, how do I do this step, and which standards, databases and policies are relevant to my research.

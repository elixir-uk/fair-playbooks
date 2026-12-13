---
title: "I'm late to the party"
number: 4
summary: "For researchers who already have, or are producing, data that could be more FAIR. Participants place their dataset on the data lifecycle, triage what is realistic from there, and leave with one Minimum Viable FAIR action for their own data."
certificate: "Making existing research data FAIR"   # what the certificate of attendance says was covered
duration: 60
prerequisites: []
tags: [legacy-data, post-project, motivation, lifecycle, triage]
useCases: [unpublished, published-not-fair, legacy]
leadContributors: ["Allyson Lister", "Nick Owen"]
playbook: [fairification]
audience: [postdoc, pi, researcher]
scenario: [ending-project, legacy-data]
dataType: [mixed]
intent: [motivate, how-to]
slide_title: "It's not too late to make your data FAIR"
slide_subtitle: "What you can still do, from wherever you are"
benefit: "Leave with one thing you can do this week that makes your data findable, citable and usable by your future self."
sources:
  - name: "NFDI4BIOIMAGE data management illustrations by Henning Falk (2024)"
    url: "https://doi.org/10.5281/zenodo.14186100"
    note: "“Imaging Data Lifecycle” and “Datasets Anonymous”, CC-BY 4.0, used unchanged with attribution"
  - name: "RDMkit – Data life cycle"
    url: "https://rdmkit.elixir-europe.org/data_life_cycle"
    note: "Participant reference for the lifecycle stages"
  - name: "F-UJI FAIR assessment tool"
    url: "https://www.f-uji.net"
    note: "Shows where an already-published dataset falls short"
  - name: "FAIR Cookbook"
    url: "https://faircookbook.elixir-europe.org"
    note: "Recipes for the deeper-retrofit actions (identifiers, licences, metadata)"
session:
  - title: "It's not too late"
    minutes: "0–10"
    cut: "Skip the horror stories; keep the reassurance."
    script: "Welcome. If you're here, you probably have data that isn't as FAIR as you'd like, and this session is for you. We won't dwell on how you should have started. We'll look at what is realistic from where you are now. Look at this lifecycle and imagine joining it at the very end, after everything has gone wrong. Sound familiar? I picked the worst case on purpose. You've probably already done some things that contribute to FAIRness, such as writing a methods section, providing a key to your columns or depositing data in a repository that assigns persistent identifiers. Don't worry, being late is normal."
    tip: "Make the reassurance the main message of this step, even when short of time. Run the poll for the use cases. Ask for hands and click each option (or press its number) to count. The result tells you which examples to lean on later. Invite one or two horror stories and keep them light."
    slide:
      headline: "Late? So is everyone."
      poll:
        question: "Which one is you?"
        options: ["Data not yet published", "Published data with limited FAIRness", "Legacy data from completed projects"]
      image:
        src: "/assets/images/nfdi4bioimage/imaging-data-lifecycle.jpg"
        alt: "Cartoon of the imaging data lifecycle, with a researcher's excuse at each stage, captioned Been there, done that"
        credit: "“Imaging Data Lifecycle”, NFDI4BIOIMAGE Consortium (2024): NFDI4BIOIMAGE data management illustrations by Henning Falk, Zenodo, [https://doi.org/10.5281/zenodo.14186100](https://doi.org/10.5281/zenodo.14186100), CC-BY 4.0"
  - title: "Where are you on the lifecycle?"
    minutes: "10–20"
    cut: "Cover only the stages people in the room are at."
    principles: ["R1.2"]
    script: "Wherever you join the lifecycle, some things are still realistic and some are hard or impossible to recover. Let's go stage by stage. If you're at planning, you're not late at all. At collecting, the person who gathered the data can still explain it, so capture that now. If you're sharing processed data or results, document as much as you can about how they were produced. If you cannot recover this information, consider whether sharing the raw data would be more useful, where appropriate, and clearly document any gaps in provenance."
    tip: "Count hands for each stage first, then spend your time on the stages people in the room are at. Look up each stage in the lifecycle reference table below. If you have time, try a variant. Each person starts from their own stage, goes back to Planning, and works forward through what they skipped, listing what they can still recover."
    slide:
      headline: "Where are you joining?"
      lines:
        - "The earlier you join, the more information you can capture and the less you need to recover later."
      poll:
        question: "Where is your dataset now?"
        options: ["Planning", "Collecting", "Processing", "Analysing", "Preserving", "Sharing", "Reusing"]
  - title: "Before you start"
    minutes: "20–25"
    optional: true
    cut: "Set as take-home."
    script: "A few questions before deciding what to do. Work on your own dataset, or a realistic one if you don't have it to hand. Can you share both the data and metadata, or just the metadata? Could you describe the data to someone else? What metadata already exists? Sequencing providers and core facilities often supply some. Who owns the data, who is responsible for them, and who can you still contact? Are there any legal, ethical or contractual restrictions? And where will the data and metadata go?"
    tip: "This works as individual work, in pairs or as a take-home. Even if the activity is omitted during the session, encourage participants to consider these questions before acting on their FAIRification priorities. Make sure people understand that FAIR is not the same as open. Encourage participants to check whether their project already has a data management plan (DMP), for example by asking their research office or checking their institution's DMP tool, such as [DMPonline](https://dmponline.dcc.ac.uk). It often answers half of these questions. Point people to <a href='https://rdmkit.elixir-europe.org/data_management_plan'>RDMkit on data management plans</a> and the <a href='https://ds-wizard.org'>Data Stewardship Wizard</a>."
    slide:
      headline: "Know what you've got"
      lines:
        - "What metadata already exists?"
        - "Who can still explain it?"
        - "What can be shared, and under what conditions?"
      prompt: "Answer for your own dataset"
      image:
        src: "/assets/images/nfdi4bioimage/datasets-anonymous.jpg"
        alt: "Cartoon of three datasets in a support group called Datasets Anonymous, unsure of their own acquisition date, channels and cell line"
        credit: "“Datasets Anonymous”, NFDI4BIOIMAGE Consortium (2024): NFDI4BIOIMAGE data management illustrations by Henning Falk, Zenodo, [https://doi.org/10.5281/zenodo.14186100](https://doi.org/10.5281/zenodo.14186100), CC-BY 4.0"
  - title: "Triage: quick wins vs deeper retrofit"
    minutes: "25–30"
    checkpoint: true
    principles: ["F2", "I2", "R1.1", "R1.2", "R1.3"]
    script: "With limited time, the most useful skill is triage. What gives the most FAIRness for the least effort? A few minutes may be enough to add relevant keywords, identify a licence or define your abbreviations. More substantial work might involve recovering detailed provenance, mapping your terminology to standard vocabularies or applying a community metadata standard. Remember that choosing an appropriate repository can do much of the FAIR work for you, through persistent identifiers, indexing, access mechanisms and standardised metadata. Find out what your repository already provides and focus your efforts on what is missing."
    tip: "This is the core of the session. Keep it even when you are very short of time."
    slide:
      headline: "Minutes, or days?"
      lines:
        - "<strong>Minutes:</strong> a DOI, keywords keywords, a licence, your abbreviations written down"
        - "<strong>Days:</strong> applying standards, mapping vocabulary terms, recovering provenance"
        - "An appropriate repository can do much of the FAIR work for you"
      prompt: "Start with the minutes"
  - title: "Minimum Viable FAIR"
    minutes: "30–35"
    checkpoint: true
    principles: ["F1", "F2", "A1.2", "I2", "R1.1"]
    script: "When you can't address every FAIR principle fully, aim for four things. Make sure your data have a persistent identifier and descriptive metadata to help people and software find them. Make your data available through their repository record, or say clearly how to request access if they must be restricted. Use standard formats and terms where possible, or at least describe your data structures and define your own terms clearly. Provide information about where your data came from, how they were produced and how they may be reused, including a licence. These are practical starting points for improving FAIRness. Then turn it round. If you were the one reusing this dataset, what would you need?"
    tip: "Let the room build the minimum from a reuser's point of view before you confirm the four actions. People accept it more readily when they get there themselves."
    slide:
      headline: "FAIR enough"
      lines:
        - "<strong>Findable:</strong> a persistent ID and descriptive metadata"
        - "<strong>Accessible:</strong> available from its record, or a clear way to request access"
        - "<strong>Interoperable:</strong> standard formats and terms, or clear descriptions of your own"
        - "<strong>Reusable:</strong> provenance information and a licence"
      prompt: "If you were reusing this dataset, what would you need?"
  - title: "Your priority worksheet"
    minutes: "35–50"
    cut: "Run the persistent-ID case as a whole-group discussion only."
    principles: ["F1", "R1.2"]
    script: "Take the four Minimum Viable FAIR actions and consider each one for your own dataset. Which are priorities, which are quick wins, and which may not be possible? Let's do two together. A persistent ID may already exist, or an appropriate repository may provide one with relatively little effort. Recovering provenance for legacy data can be much harder. Record what you can recover and document any gaps. Sometimes deciding not to share is a legitimate outcome."
    tip: "After the pairs have compared, count hands for each person's top priority and talk through the most popular one. Group people by use case, or let them work alone on their own dataset. Use the FAIR mapping below to answer questions about specific principles; don't present it."
    slide:
      headline: "Rate your four"
      lines:
        - "Which are priorities? Which are quick wins? Which may not be possible?"
        - "Then compare with a neighbour"
      poll:
        question: "What's your top priority?"
        options: ["A persistent ID and descriptive metadata", "A clear way to access the data", "Standard formats and terms, or clear descriptions of your own", "Provenance information and a licence"]
  - title: "Who can help here"
    minutes: "50–55"
    cut: "Show the slide; don't discuss it."
    script: "You don't have to do this alone. These are the people to contact at this institution for each kind of gap."
    tip: "Fill in your institution profile before the session so these lines show your own services."
    slide:
      headline: "You're not on your own"
      lines:
        - "Depositing: <span class='repo-slot' data-profile-repo>[ your institution's preferred repository ]</span>"
        - "Data management plans: <span class='repo-slot' data-profile-help='dmp'>[ DMP advice, usually the library ]</span>"
        - "Formats: <span class='repo-slot' data-profile-help='it'>[ IT or research computing ]</span>"
        - "Ethics and legal: <span class='repo-slot' data-profile-help='ethics'>[ ethics or legal office ]</span>"
        - "Everything else: <span class='repo-slot' data-profile-team>[ set up your institution profile ]</span>"
  - title: "Better, not perfect"
    minutes: "55–60"
    cut: "Skip discussion; keep the commitment."
    script: "Sometimes you won't have the time, information or resources to address every FAIR principle fully, and that's fine. Even small improvements in FAIRness can make a difference. Before you leave, tell us one quick win you'll do this week."
    tip: "Say it as a statement of values rather than reading out a list. Going round the room for commitments makes them more likely to happen."
    slide:
      headline: "	Every step towards FAIR counts"
      prompt: "Your one quick win this week?"
---

## The situation

This module is for researchers who have data that could be more FAIR, and feel it is too late to do anything about it. They usually fit one of three cases:

| Use case | What they say | Realistic goal |
|---|---|---|
| **Data not yet published** | "The journal or funder wants FAIR data before I can submit." | Create or improve the metadata needed to deposit the data in an appropriate repository. This is often the easiest case, because the PI and team may still be around to fill gaps. |
| **Published data with limited FAIRness** | "It's already out there, but it's a mess." | Improve it after the fact: check its persistent identifier (e.g., DOI), enrich its metadata, check/clarify its licence and consider whether a more appropriate repository is needed. |
| **Legacy data from completed projects** | "There's orphan data from a finished project and someone wants to keep it." | Recover enough metadata to support future use, or decide honestly to let it go, in line with relevant retention policies. |

Typical rooms: postdocs wrapping up, PhD students near submission, PIs with legacy data, data stewards inheriting other people's datasets. Mixed rooms are fine; see [What goes wrong](#what-goes-wrong).

This module does not explain what FAIR is. If your audience needs that first, run [What is FAIR data, and why do I need it?](../00-what-is-fair/) before it.

## The decision

Participants leave, having triaged their own dataset and committed to one Minimum Viable FAIR action they can do this week.

Also acknowledge that not retaining data can also be a legitimate outcome of triage. For some legacy data, insufficient information can be recovered to support meaningful reuse. Any decision not to retain the data must take account of relevant retention policies and legal or ethical requirements.

## The session plan

The session runs an hour. Step 3 is optional as an in-session activity. If you’re short of time, set it as take-home, but encourage participants to consider these questions before acting on their chosen FAIRification priority. About 30–40 minutes of it is core content; the rest is activity and discussion. Everything below, the live slides and both downloads are built from the same steps. Slides show only each step's headline, a few short lines and a prompt for the room; the script and timings stay with you.

<div class="session-slot"></div>

### Lifecycle reference for step 2

| If you're at… | What's realistic from here | Watch out for | Who can help |
|---|---|---|---|
| **Planning** | You're not late. Write or find the DMP; identify relevant metadata requirements, community standards and repositories. | A DMP may already exist that nobody told you about. | <span class="repo-slot" data-profile-help="dmp">[ DMP advice, usually the library ]</span> |
| **Collecting** | Record identifiers, methods and other relevant contextual information now, while the person who collected the data can explain it. | Consent forms may limit what can be shared. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **Processing** | Standardise identifiers in batch where appropriate, document processing steps and anonymise data if needed. | Sharing processed data without explaining what was done to them. Document any gaps in provenance and consider whether sharing the raw data would be more useful, where appropriate. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **Analysing** | Record the information needed to interpret and reproduce your results, including pipelines, software versions, parameters and run files where relevant. | Sharing derived results (e.g. clusters or annotations) without explaining how they were produced. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **Preserving** | Use open, well-documented formats where possible, taking care to preserve information during conversion. Document the data and their structure, for example in a README. | Some missing metadata may be impossible to recover. Work with what you have and document any gaps or uncertainties. | <span class="repo-slot" data-profile-help="it">[ IT or research computing ]</span> |
| **Sharing** | Choose an appropriate repository; check access conditions and licensing; contact people who have left; seek re-consent if needed and appropriate. | Reusability depends on what was recorded earlier. | <span class="repo-slot" data-profile-repo>[ your repository team ]</span>; <span class="repo-slot" data-profile-help="ethics">[ ethics or legal office ]</span> |
| **Reusing** | If you are responsible for the data, you may still be able to enrich the metadata, obtain a persistent identifier or deposit the data in an appropriate repository. | If you are reusing someone else's data, you may not be able to recover missing information or update the original metadata. | <span class="repo-slot" data-profile-repo>[ your repository team ]</span> |

## Participant materials

| Material | Source | Status |
|---|---|---|
| Lifecycle cartoon (step 1) and "Datasets Anonymous" (step 3) | [NFDI4BIOIMAGE illustrations by Henning Falk, 2024](https://doi.org/10.5281/zenodo.14186100), CC-BY 4.0 | **Reused unchanged**, embedded in the slides with the full citation |
| Lifecycle stages (step 2) | [RDMkit – Data life cycle](https://rdmkit.elixir-europe.org/data_life_cycle) | **Linked** for participants to follow up |
| Automated FAIR assessment of a published dataset | [F-UJI](https://www.f-uji.net) | **Linked**, for the "published data with limited FAIRness" case |
| How-to for deeper retrofit | [FAIR Cookbook](https://faircookbook.elixir-europe.org) recipes on identifiers, licences, metadata, vocabularies and interoperability | **Linked** |
| Planning help (step 3) | [RDMkit – Data management plan](https://rdmkit.elixir-europe.org/data_management_plan), [Data Stewardship Wizard](https://ds-wizard.org), [RDMkit – Preserving](https://rdmkit.elixir-europe.org/preserving) | **Linked** |
| Triage, Minimum Viable FAIR and the priority worksheet (steps 4–6) | Written at the Contentathon (Allyson Lister, Nick Owen and contributors) | **Declared gap.** We have not found an existing open resource that provides this combination of triage and prioritisation activities for late-stage data. If you know one, tell us and we'll link it instead. |
| "Before you start" questions (step 3) | Written at the Contentathon (Allyson Lister, Nick Owen and contributors) | **Declared gap**, adapted from standard DMP prompts |

## What to adapt locally

Fill these in before you run the session. If you have set up your [institution profile](../../branding/), the highlighted lines fill in automatically here, on the live slides and in both downloads.

- **Preferred repository**: <span class="repo-slot" data-profile-repo>[ your institution's preferred repository ]</span>
- **DMP advice and checking**: <span class="repo-slot" data-profile-help="dmp">[ DMP advice, usually the library ]</span>
- **Formats and conversion**: <span class="repo-slot" data-profile-help="it">[ IT or research computing ]</span>
- **Consent, ethics, legal and export control**: <span class="repo-slot" data-profile-help="ethics">[ ethics or legal office ]</span>
- **Licences**: <span class="repo-slot" data-profile-help="licensing">[ library scholarly communications ]</span>
- **Research data support**: <span class="repo-slot" data-profile-team>[ set up your institution profile ]</span>
- **Retention and disposal policies for legacy data**: [ link to your records-retention policy ]
- **Where project DMPs are kept** (for example [DMPonline](https://dmponline.dcc.ac.uk) or the research office), so you can find a project's plan before the session: [ link ]
- **How to obtain persistent identifiers for legacy data, including metadata-only records where appropriate**, if it does: [ process or contact ]
- **Optional:** swap the imaging cartoons for ones closer to your audience's discipline, keeping a full attribution line.

## What goes wrong

**Someone is embarrassed about how messy their data is.** Go back to the reassurance from step 1: this is normal, and the target is a realistic minimum rather than perfection. Share a horror story of your own first.

**A dataset is orphaned, with no metadata and nobody to contact.** Acknowledge honestly that it may not be possible to recover enough information to support meaningful reuse. Not retaining the data may be a legitimate outcome of triage, subject to relevant retention policies and legal or ethical requirements.

**The room has all three use cases.** Steps 1–5 apply to everyone. For the worksheet, group people by use case or let them work individually on their own dataset.

**You run out of time before the worksheet.** Don't drop it, because it's where people apply the session to their own data. Run the persistent-ID case as a whole-group discussion instead, but ensure everyone identifies one action for their own dataset.

**"None of this matters, nobody will reuse my data."** Don't argue in the abstract. One potential reuser is their future self. Ask whether they've ever struggled to reuse their own old data. Many funder and journal policies also encourage or require FAIR data, regardless of the anticipated level of reuse.

**Someone asks about a specific FAIR principle.** Use the mapping below as a lookup rather than presenting it.

## FAIR mapping

<details markdown="1">
<summary><strong>For the facilitator:</strong> how this session covers the FAIR principles, and the minimum for each when time is short. Use as a lookup; don't present it. These minimum actions are practical starting points for improving FAIRness; however, the interpretation and implementation of the FAIR principles can vary among communities, so these actions should not be considered universally applicable.</summary>

| Principle | In plain language | Minimum when you can't do it fully | Who can help |
|---|---|---|---|
| **F1** globally unique and persistent identifiers | Give your data and metadata unique identifiers that can be used to refer to them reliably over time. | Required. Check whether your data and metadata already have suitable identifiers. If not, use an appropriate disciplinary, institutional or generalist repository that provides globally unique, persistent and resolvable identifiers, such as DOIs (e.g. [Zenodo](https://zenodo.org)). | <span class="repo-slot" data-profile-repo>[ your repository team ]</span> |
| **F2** rich metadata | Describe your data so people and software looking for datasets like it can find it. | Provide a descriptive title, a short description and relevant keywords; choose the topic or data type in the repository. | <span class="repo-slot" data-profile-repo>[ your repository team ]</span> |
| **F3** metadata identifies the data | Make sure your metadata clearly identifies which data it describes. | Required. Include the identifier of the data within its metadata record, even if the data are held elsewhere. | <span class="repo-slot" data-profile-repo>[ your repository team ]</span> |
| **F4** searchable | Make sure people and software can find your data and metadata using search tools. | Required. If the data are held somewhere that is not searchable, create a metadata-only record in a searchable repository or catalogue that identifies the data. | <span class="repo-slot" data-profile-repo>[ your repository team ]</span> |
| **A1.1** open protocol | Make sure people and software can retrieve your data and metadata using standard, open protocols such as HTTPS. This does not mean that the data themselves must be open. | Required. Use a repository whose content is retrievable through an open protocol such as HTTPS. | <span class="repo-slot" data-profile-help="it">[ IT or research computing ]</span> |
| **A1.2** authentication and authorisation where needed | If access to your data needs to be restricted, make sure authorised users can still retrieve it. | Where access restrictions are necessary, use a repository that supports authentication and authorisation, and clearly describe how access can be obtained. | <span class="repo-slot" data-profile-help="ethics">[ ethics or legal office ]</span> |
| **A2** metadata outlives data | Make sure information about your data remains available even if the data themselves are no longer available. | Keep at least a minimal description of the dataset available, even if the data are withdrawn or deleted. | <span class="repo-slot" data-profile-repo>[ your repository team ]</span> |
| **I1** formal language | Use shared, well-defined ways of representing your data and metadata so that other people and their software can read and interpret them. | Use an open, documented format where possible, and clearly describe how your data are structured and what their contents mean. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **I2** FAIR vocabularies | Use terms from shared vocabularies that are themselves FAIR, so that people and software can understand, compare and combine datasets. | Use terms from existing FAIR vocabularies where possible, both for metadata field names and for their values. Where you have used your own terms, define them clearly so they can be mapped to standard terms later. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **I3** meaningful links to other resources | Link your data to related resources and explain how they are connected, so that people and software can understand the relationships. | Link to as many relevant resources as possible using their identifiers, and describe each relationship (e.g. is derived from, supplements, or is a new version of). | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **R1.1** licence | Tell people how they may reuse your data and metadata. Your data licence does not have to be an open licence. | Required. Clearly identify and link to the licences that apply to your data and metadata. | <span class="repo-slot" data-profile-help="licensing">[ library scholarly communications ]</span> |
| **R1.2** provenance | Explain where your data came from, who was involved in creating them and what has been done to them. | Record as much as you can about the origin of your data, who created them, the methods used and how they were processed. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |
| **R1.3** community standards | Follow the standards used by your research community so that others can understand and reuse your data. | Identify relevant community standards and meet as many of their requirements as possible using the information you have. | <span class="repo-slot" data-profile-team>[ research data support ]</span> |


**Use-case notes and links:**

- **F1.** Got 5 minutes? Check whether your (meta)data already have suitable identifiers such as DOIs. If not, an appropriate disciplinary, institutional or generalist repository can provide them. Check which identifier schemes are globally unique, persistent and resolvable in [FAIRsharing](https://fairsharing.org/advancedsearch?operator=_and&fields=(operator=_and%26globallyUnique=true%26persistent=true%26resolvable=true)), and see the [FAIR Cookbook identifiers recipe](https://faircookbook.elixir-europe.org/content/recipes/findability/identifiers.html). Legacy: if enough is known, the institution can mint an identifier for the metadata. If the data is already FAIR elsewhere, the legacy copy may not need keeping.
- **F2.** Data not yet published: use the paper or project documentation to identify relevant descriptive metadata, with the PI involved. Published data with insufficient metadata: use the associated publication to enrich the dataset's metadata. Legacy data from completed projects: recover descriptive metadata from available documentation, file contents and people familiar with the data.
- **F4.** Short on time: check that your repository provides a searchable catalogue of its records. More time: check whether your dataset can also be discovered through external search engines, registries or disciplinary discovery services.
- **A1.2.** Check whether your data require restricted access and whether your chosen repository supports the necessary access controls. Check what consent is in place and whether re-consent is possible. For personal data, see the UK Information Commissioner's Office (ICO) [guidance on data protection impact assessments](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/) and [RDMkit on data protection](https://rdmkit.elixir-europe.org/data_protection).
- **A2.** Legacy data: if the data are deleted, record why and ensure the metadata remain available, subject to any legal or ethical requirements. Metadata held by identifier registration agencies such as DataCite can provide a persistent, though potentially less detailed, description of the dataset even if the original repository closes.
- **I1.** Short on time: use an open, documented file format where possible (e.g. CSV for tabular data, taking care to preserve information during conversion) and provide a data dictionary or equivalent description. If a proprietary format is unavoidable, document the software needed to read it. More time: use machine-readable metadata structures, for example by packaging your data and metadata as an [RO-Crate](https://www.researchobject.org/ro-crate/) with a content description such as ISA-Tab.
- **I2.** Short on time: identify and define the terms and abbreviations used in your data and metadata, including metadata field names and their values. More time: use [FAIRsharing](https://fairsharing.org) or the [Ontology Lookup Service (OLS)](https://www.ebi.ac.uk/ols4/) to find relevant vocabularies, and tools such as [Zooma](https://www.ebi.ac.uk/spot/zooma/) to map your existing terms to them. Where possible, include the identifiers of the vocabulary terms alongside their human-readable labels. Your repository may already use standard vocabulary terms for its metadata field names, leaving you to focus on the values you provide.
- **I3.** Check for related datasets, publications, software and other resources to include in your metadata, using persistent identifiers where possible. Services such as [OpenAlex](https://openalex.org) can help identify related research outputs. Use your repository's structured relationship fields where available to specify how each resource relates to your data.
- **R1.1.** Plain-English licence summaries: [tl;drLegal](https://www.tldrlegal.com). Guidance: OpenAIRE's [How do I license my research data?](https://www.openaire.eu/how-do-i-license-my-research-data). Use your repository's structured licence fields where available, so that both people and software can identify the licence. Collaborators, industry partners and consent forms may limit which licences you can use.
- **R1.2.** Published data with insufficient provenance: the methods section of the associated publication is often a useful source of provenance information. Legacy data from completed projects: contact the original data creators, or look for related theses, lab books or people familiar with the research. Clearly document any gaps or uncertainties in the provenance you recover.
- **R1.3.** Use [FAIRsharing](https://fairsharing.org) to identify standards relevant to your research community. Your institution may already support particular standards, such as [ARC](https://arc-rdm.org) or [BIDS](https://bids.neuroimaging.io). Different standards can be used together: for example, [RO-Crate](https://www.researchobject.org/ro-crate/) can describe how research outputs are organised and related, whilst domain-specific standards describe their scientific content.
- **Legacy data, generally:** harvest embedded metadata with [ExifTool](https://exiftool.org) to build a file inventory. If an AI tool helps summarise it, ensure the tool is appropriate for the sensitivity of the information, validate the output and record its use as provenance.
- **All cases:** FAIR does not mean open. A closed dataset can still be FAIR.

</details>

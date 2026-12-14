---
title: "When a public repository solves most of the problem"
number: 2
summary: "For many life-science data types (sequencing, proteomics, protein and small molecule structures), depositing in an appropriate community repository can address many of the FAIR requirements. Using a real RNA-seq dataset in ArrayExpress, participants see what the repository provides and what they still need to provide themselves, including rich metadata and provenance."
certificate: "Making research data FAIR through a public repository"   # what the certificate of attendance says was covered
duration: 60
prerequisites: ["00-what-is-fair"]
credit: "Built from FAIR Pointers and the Galaxy Training Network tutorial FAIRification of an RNAseq dataset"
sources:
  - name: "Galaxy Training Network – FAIRification of an RNAseq dataset"
    url: "https://training.galaxyproject.org/training-material/topics/fair/tutorials/fair-rna/tutorial.html"
    note: "One of the two sources this session is built from. It provides a more detailed exploration of all 15 FAIR principles"
  - name: "EMBL-EBI ArrayExpress – E-MTAB-8316"
    url: "https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316"
    note: "The worked example: bulk RNA-seq from Alivernini et al. (2020), Nature Medicine"
  - name: "Alivernini et al. (2020), Nature Medicine, [FAIRsharing record](https://doi.org/10.25504/FAIRsharing.6k0kwd)"
    url: "https://doi.org/10.1038/s41591-020-0939-8"
    note: "The originating publication, used by participants in exercise 1"
  - name: "Ontology Lookup Service (OLS)"
    url: "https://www.ebi.ac.uk/ols4/"
    note: "Used in exercise 2 to look up an ontology term"
  - name: "MAGE-TAB specification"
    url: "https://www.fged.org/projects/mage-tab/"
    note: "The metadata format ArrayExpress uses (IDF and SDRF files), [FAIRsharing record](https://doi.org/10.25504/FAIRsharing.ak8p5g)"
  - name: "FAIR Pointers"
    url: "https://elixir-uk.github.io/FAIR-Pointers/"
    note: "One of the two sources this session is built from"
  - name: "GO FAIR – FAIR principles"
    url: "https://www.go-fair.org/fair-principles/"
    note: "The principles with practical examples"
  - name: "FAIRsharing"
    url: "https://fairsharing.org"
    note: "Finding relevant community repositories, their supported standards and information about their capabilities"
tags: [repositories, sequencing, metadata, ontologies]
playbook: [fairification]
audience: [researcher, postdoc, phd-student, rdm-peer]
scenario: [mid-project, ending-project]
dataType: [sequencing, proteomics]
intent: [how-to, hands-on-exercise]
slide_title: "Let the repository do the heavy lifting"
slide_subtitle: "What it does for you, and what it can't"
benefit: "See how a public repository can help make your data FAIR, and what you need to contribute yourself."
session:
  - title: "What a repository can and can't do"
    minutes: "0–10"
    principles: ["F", "A", "I", "R"]
    script: "Welcome. Today we'll look at a real, published dataset and see how FAIR works in practice: actual files, accession numbers and metadata. FAIR stands for Findable, Accessible, Interoperable and Reusable. The principles were published in 2016 as a framework for making research outputs useful to people and particularly to machines. One thing to keep in mind throughout this session: choosing an appropriate repository can do much of the FAIR work for you. A repository can provide persistent identifiers, search and retrieval mechanisms, and standardised metadata structures. It still relies on you to provide good descriptions of your data and other relevant information. Some repositories, including the one we'll look at today, have curation teams that help researchers with this. We'll briefly explore all fifteen FAIR principles using this example. The Galaxy training this session is built from explores them in greater depth, and the link is in your handout."
    tip: "If the group hasn't met FAIR before, spend two extra minutes on the letters and ask what they think each means before you explain. If they are experienced RDM practitioners, move quickly and give the time to the exercises. This module assumes people have done What is FAIR data, and why do I need it? or know the principles already."
    slides:
      - headline: "Deposit it, and you're partly done"
        cards:
          - title: "The repository gives you"
            items: ["Globally unique and persistent identifiers, and links between data and metadata", "Searching and indexing", "Retrieval through open protocols, with access controls where needed", "Continued availability of metadata if the data are removed", "Standard metadata structures, vocabularies and relationship fields", "Clear licensing information"]
          - title: "You still provide"
            items: ["Rich descriptions for discovery and reuse, following community standards and vocabularies", "Meaningful links to related research outputs and licensing information where needed", "Provenance: where the data came from, who created them and how they were processed"]
        prompt: "We'll check both columns on one real dataset"
        notes: "Repositories differ in the FAIR features they provide, and some principles require contributions from both the repository and the researcher. Curation teams can also help researchers meet these requirements. Use FAIRsharing to explore repositories, their supported standards, identifier schemes, access conditions, licences and preservation policies. Understanding what your chosen repository provides helps you identify what you still need to do yourself."
      - headline: "Have you done this before?"
        poll:
          question: "Have you deposited data in a public repository?"
          options: ["Yes, it went fine", "Yes, it was painful", "Not yet"]
        notes: "Count hands, then ask one or two people: what was the process like? It surfaces experience in the room and the pain points the session addresses."
  - title: "The dataset"
    minutes: "10–15"
    script: "RNA sequencing is one of the most widely used omic assays in the life sciences, so it makes a good example. The main output taken through to analysis is a count matrix you could open in Excel: genes as rows, samples as columns, and each number is how many RNA molecules from that gene were detected in that sample. A bulk RNA-seq submission to ArrayExpress has three parts. First, the metadata: which samples, under what conditions, with which reagents. Second, the raw FASTQ files containing the sequencing reads. Third, the count matrix produced from them. Our dataset is from Alivernini and colleagues, Nature Medicine 2020, on macrophages in the joints of people with rheumatoid arthritis. Its accession is E-MTAB-8316. The biology doesn't matter today. We're looking at how ArrayExpress supports FAIR."
    tip: "If the room works with other data types, name their equivalents: ArrayExpress also takes single-cell RNA-seq, PRIDE takes proteomics, MetaboLights takes metabolomics. The specific metadata requirements and formats may differ, but the same FAIR principles apply. If people don't know RNA-seq, sketch the count matrix and draw parallels with their own data. Use FAIRsharing to identify equivalent repositories and their supported standards for other data types."
    slides:
      - headline: "One real dataset"
        cards:
          - title: "What is RNA-seq?"
            items: ["Profiles gene expression across all genes", "Produces raw FASTQ files, processed into a count matrix", "Used to see which genes are on or off, e.g. in a disease"]
          - title: "Our dataset"
            items: ["Alivernini et al. (2020), Nature Medicine", "Macrophages in the joints of people with rheumatoid arthritis", "[ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) – [E-MTAB-8316](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316)"]
      - headline: "Three parts of a submission"
        lines:
          - "Metadata: which samples, conditions, protocols and reagents"
          - "Raw FASTQ files: the reads off the sequencer"
          - "Count matrix: genes × samples"
        image:
          src: "/assets/modules/02/img/components.svg"
          alt: "The three components of an RNA-seq submission: metadata, raw FASTQ files and a count matrix"
          credit: "FAIR-in-action Bridge Playbook"
  - title: "Find it: what the repository gave you"
    minutes: "15–25"
    principles: ["F1", "F4", "A1", "A1.1"]
    script: "When a dataset goes into ArrayExpress, it gets a persistent accession number like E-MTAB-8316. This identifies the dataset unambiguously within its identifier scheme and allows people to cite data the way they cite a paper. The metadata are also indexed by the repository, which means you can find datasets by typing keywords into the search box, including datasets that you didn't know existed. Once you've found this dataset, you can download it over the web using an open protocol (HTTPS), with no login or paywall. Other FAIR datasets may require authentication and authorisation before access is granted. The repository also supports links between the dataset and related research outputs, such as the publication describing it. Let's try it."
    tip: "If people can't find the accession, point them to the Data Availability section at the end of the paper and say it's the last of three. Use it as a talking point: accessions are often hard to find in papers. For fast finishers: how many assays are in this entry, and what file types are listed? Use [FAIRsharing](https://fairsharing.org/advancedsearch?operator=_and&fields=(operator=_and%26globallyUnique=true%26persistent=true%26resolvable=true)) to explore whether the identifier schemes used by different repositories are globally unique, persistent and resolvable."
    slides:
      - headline: "What the repository gives you"
        cards:
          - title: "A persistent identifier"
            text: "	Each dataset gets an accession number so people and software can identify, cite and retrieve it over time."
          - title: "Search"
            text: "Titles and descriptive metadata are indexed, so people and software can find datasets by keyword or accession number."
          - title: "Retrieval"
            text: "This dataset can be retrieved over HTTPS without logging in. Other FAIR datasets may require access controls."
      - headline: "Find the dataset"
        task:
          who: "In pairs"
          minutes: 5
          steps:
            - "Open the paper ([doi.org/10.1038/s41591-020-0939-8](https://doi.org/10.1038/s41591-020-0939-8)) and find the accession for the bulk RNA-seq data"
            - "Search for it on [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/)"
            - "Look for a link from the dataset record back to the originating publication"
            - "Note what you can see before you download anything"
          then: "Each pair names one thing the record shows without logging in"
        answers:
          headline: "What you should have found"
          lines:
            - "[E-MTAB-8316](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316), in the Data Availability statement: the last of three accessions, one per assay"
            - "The record shows the title, organism, experiment type, submission date, number of samples, licence and download links"
            - "Links to related publications help connect the dataset to the wider research record"
            - "All of it without logging in"
          prompt: "Accession numbers aren't always easy to find in a paper"
        notes: "FAIR principle I3 encourages meaningful links to related research outputs. Ideally, these links use identifiers and explicitly describe the relationship between the resources in a way that software can interpret."
  - title: "Read the metadata: what only you can provide"
    minutes: "25–35"
    checkpoint: true
    cut: "If short of time, skip the hands-on part and talk through one SDRF row together."
    principles: ["F2", "I1", "I2", "I3", "R1", "R1.3"]
    script: "Now the metadata. This is where much of the FAIR work happens, and where it can go wrong. ArrayExpress uses a standard called MAGE-TAB, with two files. The IDF covers information about the study: title, authors, design and protocols. The SDRF is a spreadsheet with one row per sample stating its characteristics, and links to its raw files. Rich metadata means more than a title and a date: it can include organism, tissue, disease, treatment, time points and any confounders you recorded. Some of this information helps people and software discover relevant datasets, whilst other information helps them understand and reuse the data. Search for synovial macrophage rheumatoid arthritis and you find this dataset because those words are in its metadata. Using a community standard helps tools and other databases interpret the metadata consistently. You can find out more about MAGE-TAB and its relationships with repositories and other standards through FAIRsharing. Ontologies can sound daunting. They provide defined terms and relationships that help people and software interpret information. Using terms and their identifiers from FAIR vocabularies, for both metadata field names and their values, makes it easier to compare and combine datasets without having to resolve different synonyms."
    tip: "Give pairs 2–3 minutes before opening it up. If the venue's network blocks [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) or [OLS](https://www.ebi.ac.uk/ols4/), talk the room through one SDRF row on your own screen. Many automated FAIR assessments focus primarily on metadata. A dataset may perform well against a particular FAIR assessment and still be difficult to reuse for a specific purpose. This exercise helps participants explore that distinction, so give it its full time."
    slides:
      - headline: "Two files describe the experiment"
        intro: "[ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) ([FAIRsharing record](https://doi.org/10.25504/FAIRsharing.6k0kwd)) uses the [MAGE-TAB](https://www.fged.org/projects/mage-tab/) standard ([FAIRsharing record](https://doi.org/10.25504/FAIRsharing.ak8p5g))."
        table:
          head: ["File", "What it holds"]
          rows:
            - ["IDF", "The study: title, authors, experimental design, protocols"]
            - ["SDRF", "One row per sample: its characteristics, and links to its raw data files"]
        prompt: "Both download from the ArrayExpress record as spreadsheets"
        notes: "Explore the ArrayExpress and MAGE-TAB records in FAIRsharing to see how repositories and the standards they implement are linked. You can use these relationships to identify the standards supported by your own chosen repository, or find repositories that implement a particular standard. Identifying these standards early in your project helps you understand what metadata you will need to collect."
      - headline: "Rich metadata, shared terms"
        cards:
          - title: "Rich metadata"
            text: "More than a title and a date: organism, tissue, disease, treatment, time points, confounders. Rich metadata helps people and software discover relevant datasets (F2), understand them and assess their suitability for reuse (R1)."
          - title: "Shared terms"
            text: "Ontologies provide defined terms and relationships, such as those in EFO, OBI and UBERON. Using shared terms and their identifiers helps people and software interpret and combine datasets."
        notes: "Use FAIRsharing to discover relevant vocabularies and their relationships with repositories and other standards. Use [OLS](https://www.ebi.ac.uk/ols4/) to explore individual terms, their definitions, identifiers and relationships."
      - headline: "Could you reuse this?"
        task:
          who: "In pairs"
          minutes: 8
          steps:
            - "Open the SDRF file for [E-MTAB-8316](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316)"
            - "Which variables are recorded? Are they named clearly and consistently?"
            - "Are controlled terms used, or free text? Are vocabulary term identifiers provided?"
            - "Look up rheumatic disease in [OLS](https://www.ebi.ac.uk/ols4/). Which ontologies contain this term, and what are the identifiers of the relevant terms?"
          then: "Who is responsible for the quality of this metadata: the researcher, the repository or the journal?"
        answers:
          headline: "What people usually find"
          lines:
            - "Some fields use ontology terms; others use free text for the same thing"
            - "An accession and structured metadata contribute to FAIRness, but do not address every FAIR principle"
            - "Rich, accurate and interpretable metadata helps others understand the data and assess their suitability for reuse"
          prompt: "That part depends on the information the researcher provides, with help from the curators."
  - title: "Licence and provenance"
    minutes: "35–40"
    principles: ["A1.2", "R1.1", "R1.2"]
    script: "Two things are easy to overlook. First, the licence. It tells people how they can share, copy, adapt or build on the data, including commercially. CC0 dedicates a resource to the public domain to the extent permitted by law. CC BY permits reuse with attribution. When you deposit, check which licences apply to your data and metadata. FAIR does not require an open licence or open access to the data. Some repositories support controlled access, allowing authorised users to retrieve restricted data whilst keeping the metadata publicly available where appropriate. Secondly, provenance: the history of the data, including where they came from, who created them and how they were processed. Which protocols were used to prepare and analyse samples? Which reference genome did you align to? Which software version did you run? This information helps others understand, evaluate and reuse your data, and supports reproducibility."
    tip: "Use your own institution's licensing advice here if you've set it up. Make sure people understand that FAIR does not mean open. FAIRsharing provides information about the licences and data access conditions of repositories, which can help researchers choose an appropriate repository for their data."
    slides:
      - headline: "Two things people forget"
        cards:
          - title: "A licence"
            text: "Says how others can share, copy and build on the data. CC0 supports public domain dedication; CC BY requires attribution. Check which licences apply to your data and metadata."
          - title: "Provenance"
            text: "Where the data came from, who created them and how they were processed: protocols, software versions, reference genome and processing steps."
        prompt: "FAIR allows controlled access and restrictive licences: the metadata can be open while the data are restricted"
      - headline: "So who does what?"
        table:
          head: ["Who", "What they handle"]
          rows:
            - ["The repository", "Identifiers, indexing, retrieval, metadata persistence, standard metadata structures and licensing information"]
            - ["The researcher", "Rich descriptions, provenance, vocabulary terms, links to related resources and information required by community standards"]
            - ["A curation team, where there is one", "	Helps researchers apply standards, use appropriate vocabulary terms and improve metadata quality"]
          notes: "These responsibilities can be shared. The precise division depends on the repository and its submission requirements. Researchers should check what their repository provides and what information they need to supply themselves."
        poll:
          question: "Which do you already record for your own data?"
          options: ["Protocols", "Software versions", "Reference genome", "A licence"]
  - title: "Build your metadata spreadsheet"
    minutes: "40–50"
    principles: ["F2", "I2", "R1.2", "R1.3"]
    cut: "If short of time, show the columns together and send the template afterwards."
    script: "Everything we've talked about, the rich metadata, the controlled terms, the batch information, has to come from somewhere. Identify the metadata requirements of your chosen repository and relevant community standards before you start your experiment. You can then record this information in a spreadsheet or other suitable tool as you go. In ArrayExpress, that spreadsheet becomes the SDRF and IDF files, which you generate through the Annotare submission tool. Bioinformaticians who analyse RNA-seq regularly ask for these."
    tip: "Start from the SDRF file and let people add what they think is missing. Encourage them to consider both the requirements of their chosen repository and the information others would need to discover, understand and reuse their data."
    slides:
      - headline: "What bioinformaticians ask you to record"
        cards:
          - items:
              - "Batch: sequencing run, extraction date, operator"
              - "Which samples are biological and which are technical replicates"
              - "RNA quality metrics"
              - "Covariates from your design, such as age, sex, BMI or time point"
              - "Workflow and software parameters and versions"
              - "Definitions and standard vocabulary identifiers for metadata fields and their values"
        prompt: "In [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) this becomes the IDF and SDRF, generated through Annotare"
      - headline: "What would you have missed?"
        task:
          who: "With the people around you"
          minutes: 8
          steps:
            - "Look at the SDRF and IDF files"
            - "What would you routinely record yourself?"
            - "What would you have missed? What's still missing?"
          then: "What does this tell you about when FAIR practice needs to start?"
        answers:
          headline: "Some metadata can be difficult or impossible to recover later"
          lines:
            - "Batch information is often lost if nobody records it at the bench"
            - "Identify metadata requirements and start collecting metadata when you design the experiment"
  - title: "Where it goes wrong"
    minutes: "50–60"
    checkpoint: true
    script: "A common failure is leaving FAIR to the end. The data is deposited the week before the paper goes in, under time pressure, with whatever metadata can be scraped together. Batch information is gone. The SDRF is incomplete. The data and scripts aren't in the place you thought you had put them. Identify your metadata requirements when planning the experiment. Keep a metadata spreadsheet like a lab notebook, adding to it as you go. By the time you submit, much of the information you need will already be recorded."
    tip: "People may laugh at starting on day one: it rarely happens. Ask the room what would make it possible in their lab, and let them think about it. At the end, point people to appropriate repositories for their data types, and to [FAIRsharing](https://fairsharing.org) to explore repository capabilities and relevant community standards."
    slides:
      - headline: "Common failures"
        lines:
          - "Deposited the week before the paper goes in"
          - "Cannot easily locate raw data and protocols used"
          - "The SDRF incomplete"
        prompt: "Identify metadata requirements during planning and start recording metadata on day one"
      - headline: "What you covered today"
        cards:
          - title: "The repository can provide"
            principles: ["F1", "F3", "F4", "A1", "A1.1", "A1.2", "A2", I1"]
          - title: "You need to contribute"
            principles: ["F2", "R1", "R1.2"]
          - title: "Shared responsibilities"
            principles: ["I2", "I3", "R1.1", "R1.3"]
        notes: "The precise division of responsibilities depends on the repository. Some FAIR features are provided by the infrastructure, whilst others depend on information supplied by researchers, often with help from curators. FAIRness helps others understand and evaluate the data, but does not guarantee their suitability for a particular reuse scenario."
        prompt: "What did the repository provide, what did the researcher contribute, and what else might you need to reuse the data?"
      - headline: "Key takeaways"
        numbered: true
        cards:
          - text: "Repositories can handle much of the plumbing: identifiers, search, retrieval and standard metadata structures"
          - text: "Researchers supply the content: rich descriptions, provenance and information required by community standards"
          - text: "Not every repository curates, and not every data type has a standard"
          - text: "Automated checks can help improve metadata quality. Use terms and identifiers from FAIR vocabularies to describe your variables"
        task:
          who: "Everyone"
          steps:
            - "Name one thing you'll record from now on"
          then: "Tell your neighbour, then a few people share with the room"
      - headline: "Want to go further?"
        lines:
          - "[FAIRification of an RNAseq dataset](https://training.galaxyproject.org/training-material/topics/fair/tutorials/fair-rna/tutorial.html): the Galaxy Training Network tutorial this session draws on, with all 15 principles, at your own pace"
          - "[FAIRsharing](https://fairsharing.org): find repositories and standards for your own data type, and explore which FAIR features your chosen repository supports."
---

## The situation

This module is for researchers whose data type has a well-established public repository: sequencing, proteomics, metabolomics, structures. Researchers often think of deposition as an admin step at the end of a project, and often do not understand how much of FAIR the repository already handles for them.

The session follows one published RNA-seq dataset in [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) from the paper to the metadata files. It uses RNA-seq as the example; you don't need to teach an RNA-seq workflow, and the same structure applies to other data types with a community repository. We use RNA-seq because it is a popular data type shared across life science research domains.

This module assumes people know what FAIR is. If they don't, run [What is FAIR data, and why do I need it?](../00-what-is-fair/) first. For data with no community repository, use [When there is no community standard or repository](../03-no-standards/) instead.

## The decision

Participants leave knowing which parts of FAIR the repository takes care of, which parts are their job, and that their part starts with a metadata spreadsheet on day one of the experiment.

## The session plan

<div class="session-slot"></div>

## Participant materials

| Material | Source | Status |
|---|---|---|
| The dataset and its metadata files (IDF, SDRF) | [ArrayExpress E-MTAB-8316](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316) | **Linked**, used live in exercises 1 and 2 |
| The paper | [Alivernini et al. (2020), Nature Medicine](https://doi.org/10.1038/s41591-020-0939-8) | **Linked**, exercise 1 |
| Ontology lookup | [Ontology Lookup Service](https://www.ebi.ac.uk/ols4/) | **Linked**, exercise 2 |
| All 15 principles, worked through on this dataset | [Galaxy Training Network tutorial](https://training.galaxyproject.org/training-material/topics/fair/tutorials/fair-rna/tutorial.html) | **Reused**: the basis of this module. Send it afterwards for people who want the full picture. |
| Who does what, principle by principle | The FAIR mapping table below | **Handout**: send it after the session |

## What to adapt locally

- **Your preferred repository**: <span class="repo-slot" data-profile-repo>[ your institution's preferred repository ]</span>
- **Licensing advice**: <span class="repo-slot" data-profile-help="licensing">[ library scholarly communications ]</span>
- **Research data support**: <span class="repo-slot" data-profile-team>[ set up your institution profile ]</span>
- **Swap the example** for a dataset in your audience's repository (PRIDE, MetaboLights, [ENA](https://www.ebi.ac.uk/ena/)) if RNA-seq is too far from their work. Keep the same three questions: what did the repository do, what did the researcher provide, what's missing?

Before the session, check that [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) and [OLS](https://www.ebi.ac.uk/ols4/) load on the venue's network, since institutional firewalls sometimes block them. Participants need a laptop or a phone with internet access; pairs can share one. Have the [SDRF file](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316) open in a tab in case the download is slow.

## What goes wrong

**People can't find the accession in the paper.** Point them to the Data Availability section at the end, and say it's the last of three. It shows how hard accession numbers can be to find.

**The venue network blocks [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) or [OLS](https://www.ebi.ac.uk/ols4/).** Run the exercises on your own screen and talk the room through one SDRF row.

**The room doesn't work with sequencing data.** Name their repository and say the structure is the same. Spend less time on RNA-seq and more on who does what.

**The metadata exercise runs long.** Cap the discussion and move on. The "Where it goes wrong" step is a checkpoint.

**"The repository does it all for me."** Use the SDRF: the curators help, but the researcher still has to record the batch, the covariates and the provenance at the bench.

## FAIR mapping

<details markdown="1">
<summary><strong>For the facilitator:</strong> who does what for each principle, using [ArrayExpress](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/) as the example. Use as a lookup, and send it as a handout afterwards.</summary>

| Principle | Meaning | ArrayExpress's role |
|---|---|---|
| **F1** globally unique and persistent identifiers | Data and metadata have globally unique and persistent identifiers that allow them to be reliably referenced over time | Assigns a persistent accession number within its identifier scheme (e.g. [E-MTAB-8316](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-8316)), enabling the dataset to be identified, cited and retrieved |
| **F2** rich metadata | Rich, structured metadata that helps people and software discover relevant datasets | Provides structured metadata fields and curation support; researchers supply the descriptive information needed for discovery |
| **F3** metadata identifies the data | Metadata explicitly include the identifier of the data they describe | The ArrayExpress record identifies the dataset through its accession number; the SDRF also provides explicit links between sample metadata and associated data files |
| **F4** searchable | Data and metadata are registered or indexed in a resource that people and software can search | Indexes dataset records and provides a searchable catalogue through which researchers can discover datasets |
| **A1** retrievable by identifier | Data and metadata can be retrieved using their identifiers through a standard communication protocol | Provides access through HTTPS, using the dataset accession number to locate the record |
| **A1.1** open protocol | The protocol used to retrieve data and metadata is open, free and universally implementable | Uses HTTPS, an open and widely supported communication protocol |
| **A1.2** authentication and authorisation where needed | The protocol supports authentication and authorisation where access restrictions are necessary | The example dataset is openly available without authentication. Where data require restricted access, an appropriate controlled-access repository, such as EGA, should be considered |
| **A2** metadata outlives data | Metadata remain available even if the data themselves are no longer available | Retains accessible metadata records for withdrawn datasets |
| **I1** formal language | Data and metadata use shared, well-defined representation languages that software can interpret | Uses structured, machine-readable metadata through the MAGE-TAB format |
| **I2** FAIR vocabularies | Data and metadata use terms from vocabularies that are themselves FAIR, including terms for metadata field names and their values | Supports the use of ontologies such as EFO, OBI and UBERON, with curation support to help researchers use appropriate terms |
| **I3** meaningful links to other resources | Data and metadata include links to related resources, with the nature of each relationship clearly defined | Supports links between datasets and related publications. Researchers can provide references to associated research outputs, such as publications, protocols and other datasets |
| **R1** richly described | Data and metadata are richly and accurately described to help people and software understand and reuse them | Provides structured metadata fields through MAGE-TAB and curation support; researchers supply the detailed information needed to understand and reuse the data |
| **R1.1** licence | Clear and accessible licences explain how data and metadata may be reused | Licence adopted at submission |
| **R1.2** provenance | Detailed information about where data and metadata came from, who created them and how they were processed | Provides metadata fields for recording protocols and processing information supplied by the researcher |
| **R1.3** community standards | Data and metadata meet standards recognised by the relevant research community | [MAGE-TAB](https://www.fged.org/projects/mage-tab/), checked by the curation team |

The session covers all 15 FAIR principles, using ArrayExpress as a practical example of how repositories and researchers contribute to FAIRness.

</details>

---
title: "FAIRification of GitHub repositories"
number: 5
status: outline   # see _data/statuses.yml
summary: "How to improve the FAIRness of code and analytical pipelines shared on GitHub. Covers the minimum-viable checklist (licence, README, citation, archived release) and the aspirational best-practice layer (containers, workflow standards, machine-readable metadata)."
duration: 60
prerequisites: []
tags: [github, code, reproducibility, side-room]
isSideRoom: true
leadContributors: ["Eva Caamaño Gutiérrez"]
playbook: [fairification]
audience: [researcher, postdoc, rdm-peer]
scenario: [mid-project, ending-project]
dataType: [code]
intent: [how-to, hands-on-exercise]
---

Sharing code on GitHub supports Open Science, but making code openly available does not necessarily make it FAIR. Clear licensing, documentation and persistent identifiers are important steps towards improving its FAIRness. Small, targeted changes can make a big difference. The FAIR Principles for Research Software ([FAIR4RS](https://doi.org/10.1038/s41597-022-01710-x)) build on the original FAIR principles to address the specific characteristics of research software.

This module is a side room. It runs as a one-hour parallel session outside the main playbook path. Use it when you're working with researchers who share code as well as data.

## What is GitHub (in this context)?

GitHub is a web-based platform for hosting and collaboratively developing digital materials – most commonly code, but also documentation, workflows and data-management resources. Built around Git (a version-control system), it records every change with attribution and timestamp, helping to capture provenance.

For research, GitHub supports reproducibility and transparency by giving teams a structured place to manage analysis code, documentation, and review of workflows. GitHub is a code hosting and development platform, not a dedicated research data repository or long-term archive. Use it alongside appropriate repositories for your research data and archived software releases, with persistent identifiers such as DOIs (e.g. through Zenodo or Figshare).

## What researchers need when they reach for someone else's code

Code is only useful if people can understand it, run it, reproduce the results and reuse it. That requires:

- Clear documentation (README +, where appropriate, vignettes)
- Version information and dependency management
- Example input and output data
- A clear and accessible licence explaining the conditions for reuse
- A recommended citation, including a persistent identifier where available
- Enough context for someone to judge whether the code suits their research question

Persistent identifiers, clear documentation, version information, licensing and links to persistent, related scholarly infrastructure contribute to the FAIRness of software shared on GitHub. Executability and testing are complementary good practices that support software quality and reproducibility.

## The practical checklist

Items marked Essential are practical starting points for improving FAIRness. Items marked Aspirational provide opportunities for further improvement. What constitutes a suitable minimum will depend on the software and its research community.

### Findable

- **Essential:** clear repository name and description; meaningful topics/tags
- **Essential:** a `README.md` describing the purpose and scope of the software
- **Essential:** archive software releases in an appropriate repository (e.g. Zenodo) that provides globally unique and persistent identifiers, such as DOIs
- **Essential:** explicitly include the software identifier in its associated metadata
- Aspirational: structured citation metadata (e.g. `CITATION.cff`)
- Aspirational: ensure individual software versions can be identified unambiguously, using version-specific persistent identifiers where appropriate
- Aspirational: register the software in a relevant searchable registry (e.g. bio.tools for bioinformatics software)

### Accessible

- **Essential:** make software and its metadata retrievable using their identifiers through standard, open protocols (e.g. HTTPS)
- **Essential:** where access restrictions are necessary, provide clear access procedures and support authentication and authorisation
- Aspirational: use an archive that keeps metadata available even if the software itself is no longer available
- Aspirational: document arrangements for long-term preservation if the project becomes inactive

FAIR Accessibility does not require software to be openly available. The openness of the communication protocol is distinct from the access conditions of the software itself.

### Interoperable

- **Essential:** open standard input/output formats where possible (CSV, TSV, JSON, FASTQ, etc.)
- **Essential:** document the expected structure and formats of input and output data
- Aspirational: use terms and identifiers from relevant FAIR vocabularies to describe software, inputs and outputs
- Aspirational: use established workflow management systems (e.g. Nextflow, Snakemake) or workflow standards (e.g. CWL) where appropriate
- Aspirational: link software to related data, publications, workflows and other software using persistent identifiers, describing the nature of each relationship

Use [FAIRsharing](https://fairsharing.org/) to discover relevant data formats, metadata standards and vocabularies for your research domain.

### Reusable

**FAIR practices**

- **Essential:** provide detailed documentation (`README.md`), including scientific/analytical purpose, installation, inputs, outputs and example usage
- **Essential:** provide a clear and accessible software licence (`LICENSE` file)
- **Essential:** document provenance, including software authors, versions and development history
- Aspirational: include persistent identifiers for contributors (e.g. ORCIDs)
- Aspirational: follow relevant community standards for software documentation and metadata
- Aspirational: provide structured, machine-readable provenance metadata and a changelog

**Complementary good software practices**

- **Essential:** provide installation instructions that work from a clean environment, and document and pin dependencies (e.g. `renv` for R)
- **Essential:** provide example input, output and test data in clearly identified folders
- **Essential:** document expected runtime, memory requirements and operating system assumptions
- **Essential:** avoid hard-coded local paths, institution-specific assumptions and embedded credentials
- Aspirational: use containers (e.g. Docker or Apptainer) or environment management tools (e.g. Conda)
- Aspirational: automated tests via GitHub Actions
- Aspirational: provide contribution guidance

FAIR software does not necessarily have to be openly licensed, executable or fully reproducible. However, these complementary practices help others run, evaluate and reuse the software.

## A good README skeleton

```markdown
# Project title

## Overview
What this repository does and who it is for.

## Citation
How to cite the software, including its version and persistent identifier, and any associated paper or preprint.

## Installation
Exact installation steps.

## Quick start
A minimal working example.

## Inputs
Required files, formats, metadata fields, relevant community standards and assumptions.

## Outputs
What files are produced and how to interpret them.

## Provenance
Software authors and contributors, development history, versions and links to related research outputs.

## Reproducibility
Software versions, containers, seeds, workflow engine, CI status.

## Data availability
Where input, example and full datasets are stored, including their identifiers and access conditions.

## Licence
Reuse conditions.

## Contact
Maintainer and support route.
```

A README provides useful documentation for people. Where possible, complement it with structured, machine-readable metadata, such as CITATION.cff or CodeMeta, to help software discover and interpret information about your research software.

## Common anti-patterns

- No README – if you don't have a link, you don't know it exists
- No licence – well-intentioned but legally ambiguous
- A README that doubles as a full vignette (a table of contents helps, but it's better to split vignettes out)
- Hard-coded paths from one institution's filesystem
- Code that requires version-specific dependencies without saying which

## Where this overlaps with other modules

- Module 1 (tools and resources) – [Zenodo](https://zenodo.org) for archiving software releases, and [FAIRsharing](https://fairsharing.org) for discovering relevant standards, repositories and identifier schemes.
- Module 2 (public repos) – Link software that processes a dataset to that dataset using persistent identifiers, describing the relationship between them.
- Module 4 (I'm late to the party): practical starting points for improving the FAIRness of existing research outputs.

> Facilitator note: this module was developed in a single 1-hour parallel session at Contentathon #2 (May 2026). It's deliberately written as a checklist. It works well as a structured walkthrough exercise where participants review their own repository (or a chosen public one) against the checklist and identify opportunities to improve its FAIRness and reuse.

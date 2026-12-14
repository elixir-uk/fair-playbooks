---
title: "More publications, stronger grants: making your data work harder"
number: 0.1
credit: "Built from the BIOMEDASA FAIR talk by Dr Zeliha Gozde Sahin, Dr Eva Caamaño Gutiérrez and Dr Saskia Lawson-Tovey (CBF, University of Liverpool)"
variant: "Long – full session"   # the short version is 00-what-is-fair
summary: "A FAIRy Tale. A more in-depth introduction to FAIR for researchers, clinicians and wet-lab scientists: the four elements of reusable research, what each FAIR letter asks of you, with good and bad practice, and one change you can make from today to increase the impact of your project."
benefit: "Leave with one change you can make from today to increase the impact of your project."
certificate: "FAIR in depth: making your data work harder"
duration: 60
prerequisites: []
# Authors of the original BIOMEDASA FAIR talk (v3.0, March 2026).
leadContributors: ["Dr Zeliha Gozde Sahin", "Dr Eva Caamaño Gutiérrez", "Dr Saskia Lawson-Tovey"]
sources:
  - name: "BIOMEDASA – More Publications, Stronger Grants: Making Your Data Work Harder (FAIR talk, v3.0, March 2026)"
    note: "By Dr Zeliha Gozde Sahin, Dr Eva Caamaño Gutiérrez and Dr Saskia Lawson-Tovey, Computational Biology Facility (CBF), University of Liverpool. Co-designers and advisors: Dr Anthony Evans, Dr Christina McDonald, Dr Susana Gonzalez Dominguez, Dr Maria Tsakiroglou, Dr Shakir Atoyebi."
tags: [foundations, principles, biomedical, clinical]
drawnFromExistingResources: true
playbook: [fairification]
audience: [researcher, phd-student, postdoc, pi]
scenario: [starting-project, training-team]
dataType: [n-a]
intent: [motivate, hands-on-exercise, signpost]
session:
  - title: "Exercise: two futures for your research"
    minutes: "0–5"
    slides:
      - headline: "Exercise: two futures for your research"
        task:
          who: "on your own"
          minutes: 1
          steps:
            - "Step 1: Imagine the ideal outcome – in one minute think about your current or recent research project. Imagine everything works perfectly. What is the best possible outcome for your project?"
          then: "Write it in a sentence."
      - headline: "Exercise: two futures for your research"
        task:
          who: "on your own"
          minutes: 1
          steps:
            - "Step 2: Now imagine the opposite. The hypothesis does not hold. The signal disappears with more data. No journal accepts your paper. The project ends. What is the best possible outcome for your work in this scenario?"
          then: "In one minute again write it in a sentence."
      - headline: "Exercise: two futures for your research"
        intro: "If you are struggling with this step – think:"
        lines:
          - "Could the data still be useful?"
          - "Could the methods help someone else?"
          - "Could the dataset become a reference or benchmark?"
          - "Could others avoid repeating the same experiment?"
  - title: "Data is the core opportunity"
    minutes: "5–10"
    slides:
      - headline: "”Data is the core opportunity and value”"
        intro: "John-Arne Røttingen (Wellcome Trust CEO – 26th Feb 26)"
      - headline: "What are we going to do?"
        lines:
          - "A more in-depth introduction to FAIR"
          - "Do an exercise to identify changes you can make from today to improve the FAIRness and increase the impact of your project."
  - title: "The four elements of reusable research"
    minutes: "10–20"
    slides:
      - headline: "What are the FAIR principles?"
        intro: "The FAIR principles aim to make data and other digital research outputs easier for both people and machines to find, access, combine and reuse."
        cards:
          - title: "Findable"
            icon: find
          - title: "Accessible"
            icon: key
          - title: "Interoperable"
            icon: puzzle
          - title: "Reusable"
            icon: reuse
        notes: "FAIR is particularly concerned with machine-actionability: enabling computers to find, access, interpret and reuse digital research outputs with minimal human intervention. The principles are applicable across research disciplines, but how they are interpreted and implemented can vary among communities. FAIR does not necessarily mean open."
      - headline: "The four elements of reusable research"
        cards:
          - title: "Data"
            text: "Information collected, generated or used during research"
          - title: "Metadata"
            text: "Information that describes data and other research outputs"
          - title: "Methods"
          - title: "Provenance"
        notes: "These four elements are closely related. Information about methods and provenance can itself form part of the metadata describing a dataset."
      - headline: "If I give you flour, eggs, butter, and sugar – what did I cook?"
        icon: chef
      - headline: "The four elements of reusable research"
        cards:
          - title: "Data"
            text: "Ingredients"
          - title: "Metadata"
            text: "Descriptions of the ingredients"
          - title: "Methods"
            text: "Recipe"
          - title: "Provenance"
            text: "Cooking history"
        prompt: "Sharing data without metadata and methods is like sharing ingredients without the recipe"
      - headline: "Data, metadata and dictionaries"
        intro: "Metadata is information that describes your data: it is data about data. Rich metadata is key to FAIR because it helps people and software find, interpret and reuse data."
        cards:
          - title: "Example data"
            table:
              head: ["SampleID", "Glucose", "LDL receptor", "TP53 Mut", "…"]
              rows:
                - ["PD11005", "5.1", "0.2", "1", ""]
                - ["PD11006", "5.9", "1.0", "0", ""]
                - ["PD21001", "7", "0.4", "1", ""]
                - ["PD21003", "5.4", "0.3", "1", ""]
                - ["PD21004", "3", "1.4", "0", ""]
            notes: "In the original FAIR principles, you will often see the notation (meta)data. This is shorthand indicating that the principle applies to data and metadata. Metadata are a common target of FAIR curation."
          - title: "Example metadata (sample information)"
            table:
              head: ["SampleID", "PatientID", "Sex", "Age", "BMI", "Smoking", "Sample Type", "Batch", "…"]
              rows:
                - ["PD11005", "P001", "1", "37", "18.5", "Yes", "Plasma", "B1P", ""]
                - ["PD11006", "P002", "0", "22", "25", "No", "Sputum", "B1S", ""]
                - ["PD21001", "P003", "1", "34", "27", "NA", "Plasma", "B2P", ""]
                - ["PD21003", "P054", "0", "47", "32", "NA", "Plasma", "B1P", ""]
                - ["PD21004", "P123", "1", "75", "29.5", "Ex", "Plasma", "B2P", ""]
      - headline: "Data, metadata and dictionaries"
        intro: "Example dictionary"
        table:
          head: ["Variable Name", "Description", "Data type", "Units", "Allowed values"]
          rows:
            - ["SampleID", "Unique sample identifier", "string", "-", "Unique ID"]
            - ["Glucose", "Plasma levels of D-glucose", "numeric", "mM", ""]
            - ["LDL receptor", "Protein levels of transmembrane LDL receptor", "numeric", "µg/mg membrane protein", "0-2"]
            - ["TP53 Mut", "TP53 mutation status", "categorical", "-", "0= wild type; 1=mutant"]
            - ["Sex", "Biological sex of participants", "categorical", "-", "0= female; 1=male"]
            - ["Age", "Age at recruitment", "integer", "years", "0-110"]
            - ["BMI", "Body mass index", "numeric", "Kg/m2", "15-50"]
            - ["Smoking", "Smoking behaviour", "categorical", "-", "Yes; No; NA; Ex= ex-smoker"]
  - title: "FAIR – Findable"
    minutes: "20–30"
    principles: ["F1", "F2", "F3", "F4"]
    script: "Findable means metadata and data should be easy to find for both humans and computers. Findability isn’t just IT’s job – it starts with clinicians and wet-lab scientists at the point of data generation."
    slides:
      - headline: "FAIR – Findable"
        lines:
          - "Findable = Data and metadata should be easy to find for both humans and computers"
        prompt: "Is making data \"findable\" just IT’s job?"
      - headline: "FAIR – Findable"
        intro: "What key steps can you take?"
        lines:
          - "✔️ Prepare rich, structured metadata to help people and computers discover your data"
          - "✔️ Plan where your data will live after project completion. Choose a repository or catalogue where your data and metadata can be registered or indexed in a searchable resource"
          - "✔️ Ensure your (meta)data have globally unique and persistent identifiers, such as DOIs"
          - "✔️ Ensure your metadata explicitly include the identifier of the data they describe"
          - "❌ Bad practice: Leave data cleaning, metadata collection and documentation until the end"
      - headline: "FAIR – Findable – rich metadata that describes the data"
        intro: "VOTING TIME – Which of these metadata descriptions would help you find a dataset relevant to your research?"
        cards:
          - title: "Option 1"
            items: ["Sample ID: PD001 (systematic, unique)", "Age: 65", "Sex: Male", "Diagnosis: Parkinson’s disease", "Collection date: 12/02/2023", "Tissue: Whole blood", "Processing method: EDTA tube, frozen at –80°C within 2 hours", "Sequencing platform: Illumina NovaSeq6000"]
          - title: "Option 2"
            items: ["Sample ID: Sample_1 (ambiguous)", "Age: Not recorded", "Sex: 1 (undefined code)", "Diagnosis: “PD” (unclear abbreviation)", "Collection date: Absent", "Tissue: Not documented", "Processing method: Not documented", "Sequencing platform: Missing"]
        notes: "Findability starts with collecting useful descriptive metadata. Details such as age, sex, diagnosis, collection date, tissue type and sequencing platform can help researchers identify datasets relevant to their work. Clear, consistent sample identifiers also help us keep track of individual samples, although these are not necessarily the globally unique and persistent identifiers required by FAIR. Rich metadata supports both discovery (F in FAIR) and reuse (R in FAIR), and the information needed for each may differ among research communities."
      - headline: "FAIR – explicit links between data and metadata"
        intro: "Use consistent identifiers to connect data and metadata, and globally unique and persistent identifiers to identify the metadata and datasets themselves"
        image:
          src: "/assets/images/biomedasa/data-metadata-link.png"
          alt: "A data table of gene counts and a metadata table of age, sex, diagnosis and collection date, linked by the same sample IDs"
          credit: "BIOMEDASA"
        notes: "We need explicit links between data and metadata so we never lose track of what belongs together. On the top, you can see gene expression values for three samples. On the bottom, you see the metadata describing those samples. Both tables share the same Sample ID, allowing us to match the experimental results to the right sample information. This example illustrates the importance of consistent local identifiers. When implementing FAIR, we also need to consider the identifiers of the datasets themselves. For example, the data spreadsheet could be assigned a globally unique and persistent identifier, such as a DOI (F1), which is then explicitly included in the metadata describing it (F3). The metadata themselves should also be identifiable using globally unique and persistent identifiers. This enables both people and software to identify unambiguously which dataset the metadata describe."
      - headline: "How to make your data more findable?"
        cards:
          - title: "FAIRsharing"
            items: ["[fairsharing.org](https://fairsharing.org/)", "Registry of standards, databases, and policies", "Helps researchers choose appropriate standards and repositories", "Supports researchers in making their data and metadata more FAIR"]
          - title: "HDR UK"
            items: ["[healthdatagateway.org](https://healthdatagateway.org/)", "National health data discovery portal (UK)", "Provides metadata catalogue of datasets from multiple organisations", "Makes datasets discoverable for research while respecting governance and access controls"]
        notes: "To make our data more findable, we need to follow FAIR principles. FAIRsharing helps by cataloguing community standards, databases, and policies, so we know how to describe our data consistently. Once our data are well described, portals like HDR UK Innovation Gateway provide the infrastructure to make them discoverable nationally and internationally, while also managing appropriate access controls. Together, these resources ensure our data don’t just sit on a server but can actually be found and reused by others."
  - title: "FAIR – Accessible"
    minutes: "30–35"
    principles: ["A1", "A1.1", "A1.2", "A2"]
    script: "Accessible means that data and metadata can be retrieved - using their identifiers - through standard, open communication protocols such as HTTPS. Storing data in secure institutional systems helps support this. If data are kept on a USB stick and someone leaves, they could become effectively inaccessible to the rest of the team. Accessibility also means that sensitive data can be made available through controlled access, so only authorised people can use them, in accordance with appropriate ethical approvals and oversight. Metadata should remain available even if the data themselves are no longer available. So, FAIR Accessibility isn't about making data open to everyone; it's about providing clear and reliable ways to access data and metadata."
    slides:
      - headline: "FAIR – Accessible"
        lines:
          - "Accessible = Data and metadata can be retrieved using their identifiers through standard, open communication protocols"
          - "✔️ Good practice: Use an appropriate repository with clear access procedures (e.g. EGA)"
          - "❌ Bad practice: “Data on a USB stick”, “Data on private drive” → inaccessible after someone leaves or there is malfunction of hardware"
        image:
          src: "/assets/images/nfdi4bioimage/data-available-upon-request.jpg"
          alt: "Cartoon: a researcher phones for data while a skeleton sits beside the ringing phone. Caption: Data is available upon request"
          credit: "\"Data is available upon request\", NFDI4BIOIMAGE Consortium (2024), illustration by Henning Falk, [doi:10.5281/zenodo.14186100](https://doi.org/10.5281/zenodo.14186100), CC BY 4.0"
      - headline: "FAIR – Accessible"
        lines:
          - "Accessible = Data can be made available under appropriate access conditions"
          - "✔️ Good practice: Use systems that support authentication and authorisation where needed"
          - "✔️ Good practice: Keep metadata available even if the data themselves are no longer available."
          - "❌ Bad practice: No documented procedure for obtaining access to restricted data"
        prompt: "⚠️ Warning: Controlled access for sensitive data. \"Accessible\" does not mean \"open to everyone\" – it means appropriately accessible with the right protections"
      - headline: "FAIR – Accessible – example: REDCap"
        lines:
          - "Dataset is stored in a REDCap project with role-based access controls (e.g. only approved users can view or export data)"
          - "Database validation rules ensure data are entered in the correct format (e.g. dates as DD/MM/YYYY, integers only, mandatory fields)"
          - "Access is logged, and data requests can be audited"
          - "This illustrates how controlled as well as open access can support FAIR Accessibility, whilst validation rules and audit trails support good research data management"
        notes: "REDCap illustrates how authentication and authorisation can support FAIR Accessibility. Additional features, such as persistent identifiers and standardised retrieval mechanisms, should also be considered when making the data FAIR."
      - headline: "FAIR – Making your research methods accessible"
        lines:
          - "✔️ Good practice: Make protocols, analysis code and workflows available through appropriate repositories, using persistent identifiers and open protocols such as HTTPS"
          - "✔️ Good practice: Provide clear access procedures where restrictions are necessary"
          - "✔️ Good practice: Keep metadata describing your methods available even if the methods themselves are no longer available"
          - "❌ Bad practice: Methods and analysis code stored locally, with no reliable way for others to access them"
          - "⚠️ Research integrity"
        notes: "The same FAIR Accessibility principles apply to other digital research outputs, including protocols, software and workflows. Making these outputs accessible does not necessarily mean making them open."
  - title: "FAIR – Interoperable"
    minutes: "35–40"
    principles: ["I1", "I2", "I3"]
    script: "Interoperable means that data can be understood and combined across systems and studies. In practice, this means using shared, well-defined ways of representing data and metadata, including standard formats and data models. It also means using terms from vocabularies that are themselves FAIR, so that everyone is speaking the same language. Finally, interoperability involves creating meaningful links to related research outputs, such as datasets, protocols, software and workflows, so that people and computers can understand how they are connected."
    tip: "Mention that the OMOP Common Data Model provides a standard structure for observational health data, whilst SNOMED CT is one of the standard clinical terminologies that can be used within it."
    slide:
      headline: "FAIR – Interoperable"
      lines:
        - "Interoperable = data and metadata that can be understood and combined across systems and studies"
        - "✔️ Good practice: Standard formats (e.g. CSV for tabular data) and standard data models (e.g. OMOP)"
        - "✔️ Good practice: Use terms and their identifiers from FAIR vocabularies"
        - "✔️ Good practice: Link to related datasets, methods, protocols, workflows and pipelines using their identifiers, and describe how they are related"
        - "❌ Bad practice: \"Excel sheet with yellow-highlighted rows = Parkinson’s patients, but no metadata to explain this.\""
      image:
        src: "/assets/images/biomedasa/ensembl-ids.png"
        alt: "Examples of Ensembl stable IDs for genes, transcripts and proteins"
        credit: "Ensembl stable IDs"
      notes: "Shared formats and data models help computers interpret the structure of data and metadata (I1). Using terms and identifiers from FAIR vocabularies helps computers interpret their meaning (I2). This applies to both metadata field names and their values. The Ensembl example illustrates how standard identifiers for biological entities can help researchers and software refer to the same genes, transcripts and proteins. Meaningful links to other research outputs help computers understand the relationships between them (I3). When converting data to standard formats such as CSV, take care to preserve information."
  - title: "FAIR – Reusable"
    minutes: "40–45"
    principles: ["R1", "R1.1", "R1.2", "R1.3"]
    script: "Reusable means making sure that data can continue to have value even after the original project is finished. For that to happen, both the data and the metadata need to be richly and accurately described so that others can understand and reuse them. We need detailed provenance, including protocols and any deviations, so others know exactly what was done. Clear licences explain how the data and metadata may be reused, and following relevant community standards helps others interpret and combine data. Where consent is required, consider whether it permits secondary use. Importantly, the documentation should be understandable to people and software outside the lab. In short, reusable data have the potential to remain useful far beyond their first purpose."
    slides:
      - headline: "FAIR – Reusable"
        intro: "Reusable = research that remains valuable beyond the original project"
        cards:
          - title: "Rich, accurate and relevant descriptions"
          - title: "Versioned with documented changes"
          - title: "Clear and accessible usage licence"
          - title: "Meet domain-relevant community standards"
          - title: "Associated with detailed provenance, including methods"
        notes: "Rich metadata supports both Findability (F2) and Reusability (R1). Metadata that helps someone discover a dataset may differ from the metadata they need to understand and reuse it. What constitutes sufficiently rich metadata depends on the research community. A clear usage licence does not necessarily have to be an open licence."
      - headline: "FAIR – Reusable – methods"
        intro: "VOTING TIME – Which of these methods paragraphs better supports the reuse of research data?"
        cards:
          - title: "Option 1"
            text: "“Raw RNA-seq reads were quality-checked using FastQC (v0.11.9). Adapter trimming was performed using Trim Galore (v0.6.7) with default parameters. Reads were aligned to the human reference genome (GRCh38) using STAR (v2.7.10a). Gene counts were generated using featureCounts (v2.0.3). Differential expression analysis was performed in R (v4.3.1) using DESeq2 (v1.40.2). Genes with an adjusted p-value < 0.05 after Benjamini–Hochberg correction were considered significant. All analysis scripts and workflow definitions are available in a public repository XYZ (DOI provided).”"
          - title: "Option 2"
            text: "“RNA-seq data were processed and analysed using standard bioinformatics tools. Differential expression analysis was performed to identify significant genes.”"
        notes: "Detailed methods, including software versions, parameters and references to analysis scripts and workflows, help others understand how the data were produced and assess whether they are suitable for reuse. This is an important aspect of provenance (R1.2)."
      - headline: "FAIR – Reusable"
        lines:
          - "Reusable = data that can be understood and reused beyond the original project"
          - "✔️ Good practice: Protocol uploaded with version history; deviations (e.g., longer incubation time) documented."
          - "✔️ Good practice: Document analysis code and use a version control system such as Git to record changes."
          - "❌ Bad practice: Only \"standard protocol followed\" written in lab notes, with no record of actual deviations."
      - headline: "FAIR – Reusable"
        lines:
          - "Reusable = data that can be understood and reused beyond the original project"
          - "✔️ Good practice: Where appropriate, consent forms explicitly address data sharing and reuse for future research, with suitable safeguards."
          - "❌ Bad practice: Future reuse is not considered when planning consent and governance → years later, additional approvals may be needed, or reuse may not be possible."
  - title: "FAIR – why it matters"
    minutes: "45–55"
    script: "FAIR matters for clinicians and wet-lab scientists because it protects the value of both patient contributions and the work that goes into generating data. Without FAIR practices, data can easily be lost, locked away, or misunderstood, which means all that effort is wasted. FAIR also helps save time and reduce errors, not only in your own projects but for others who might work with the data later. And importantly, FAIR connects directly to data legacy. Making data FAIR helps them remain useful long after the original project ends. That means your data can still be found, cited, and built upon years down the line, creating a lasting scientific record that others can trust and reuse."
    slides:
      - headline: "FAIR – why it matters"
        cards:
          - title: "Increases trust of research"
          - title: "Ensures research remains useful post project"
          - title: "Creates opportunities for reuse and interdisciplinary research"
          - title: "Protects the value of research and supports its long-term reuse"
        prompt: "MAXIMISES IMPACT"
      - headline: "Case study: COVID-19 genomic data sharing"
        lines:
          - "Identified genetic drivers of severe COVID-19"
          - "Directly informed therapeutic targets and clinical trials"
          - "Built almost entirely on reused + rapidly shared datasets"
        image:
          src: "/assets/images/biomedasa/covid-genomicc-paper.png"
          alt: "Article header: Genetic mechanisms of critical illness in COVID-19, Nature 2021"
          credit: "Pairo-Castineira et al., Nature 2021"
      - headline: "Case study: COVID-19 genomic data sharing"
        intro: "GenOMICC critically ill COVID-19 patients (new but rapidly standardised). Controls reused from existing datasets including the UK Biobank and the 100,000 genomes projects"
        cards:
          - title: "F"
            text: "Rich metadata and defined phenotypes helped researchers identify relevant existing cohorts."
          - title: "A"
            text: "Rapid-access frameworks enabled controlled but fast reuse of databases."
          - title: "I"
            text: "Critical harmonisation across datasets: variant calling pipelines, genome builds, phenotype definitions."
          - title: "R"
            text: "Clear governance, consent for further research and documented sequencing, genotyping and quality control pipelines supported reuse."
        prompt: "Impact: Saved time, reduced duplication, and created a lasting global data resource"
      - headline: "Case study: blood RNA → TB"
        lines:
          - "Uses re-analysis and integration of existing transcriptomic datasets"
          - "Works at modest cohort scale (hundreds, not hundreds of thousands)"
          - "Produces a parsimonious biomarker (16-gene signature) to predict active TB up to 12 months before."
          - "Has direct clinical application (TB risk prediction)"
          - "Source datasets: whole blood transcriptomics from TB progressors vs non-progressors. Combined: previously generated cohort data and publicly available datasets"
        image:
          src: "/assets/images/biomedasa/tb-rna-paper.png"
          alt: "Article header: A blood RNA signature for tuberculosis disease risk: a prospective cohort study, Lancet 2016"
          credit: "Zak et al., Lancet 2016. [doi:10.1016/S0140-6736(15)01316-1](https://doi.org/10.1016/S0140-6736(15)01316-1)"
      - headline: "Case study: PK/PD models"
        image:
          src: "/assets/images/biomedasa/pkpd-fair-sources.jpg"
          alt: "Infographic: FAIR sources for PK/PD modelling, showing anatomical, physiological, biochemical, drug-specific and clinical data feeding a PBPK model and then a PK/PD model"
          credit: "BIOMEDASA"
      - headline: "FAIR – why does it matter to YOU?"
        intro: "FAIR makes your data work harder for you"
        lines:
          - "Can increase publishability and credibility"
          - "Can strengthen funding applications"
          - "Enables scale beyond your cohort"
          - "Reduces rework – easier secondary analyses"
          - "Helps make your contribution visible (e.g. through DOIs and the Hidden REF)"
          - "Supports transparent research practices and provides an important foundation for AI-ready data – A FAIR-ready dataset is an AI ready dataset"
        notes: "You are probably thinking ”I do not have time and all I am assessed on are publications and securing competitive funding”. However: better structured data → faster analysis, fewer reviewer challenges. Reproducibility → fewer major revisions. 	Data availability → helps meet higher-tier journal data-sharing requirements. Funders increasingly assess data reuse potential, data management maturity and interoperability. FAIR enables meta-analysis, external validation, integration with platforms such as HDR-UK Gateway. Less time spent re-cleaning data, resolving unclear variable definitions and recovering knowledge when staff leave."
      - headline: "FAIR is not extra work – it is an investment that can save you time, strengthen your papers and improve your chances of funding."
  - title: "Turning FAIR into action"
    minutes: "55–60"
    checkpoint: true
    slides:
      - headline: "Turning FAIR into action"
        intro: "📂 Plan"
        lines:
          - "How are you collecting your metadata? Do you have data dictionaries? What information will be needed to find, understand, analyse and reuse the data (e.g. batches, quality control information)?"
          - "Are you aware of the repositories and community standards relevant to your community and type of data (e.g. repositories such as EGA and PRIDE)?"
          - "How are you going to share your methods? Do you have all the detail catalogued to fully reproduce what you are doing? (if you were to leave – can someone else pick up your research where you left it?)"
          - "If you are going to analyse omics data, consider how you will document, preserve and share your analysis code and workflows (e.g. using GitHub or Galaxy, alongside appropriate archival repositories)."
          - "💷 Budget for data stewardship roles in grants"
          - "👩‍💻 Involve data scientists and data stewards at project onset (QC, metadata, confounders, FAIR implementation)"
          - "🧩 Use templates & workflows"
        notes: "Choosing appropriate repositories, standards and tools early can help you address many FAIR requirements with less effort. Find out what your chosen infrastructure already provides and what information you will need to supply yourself."
      - headline: "How can you apply FAIR to your project? Pick a challenge!"
        task:
          who: "on your own"
          minutes: 5
          steps:
            - "Metadata – how are you going to map your samples to the other experiments/modalities acquired"
            - "Metadata – what key fields will be needed to find, understand, analyse and reuse your data?"
            - "Overall – which repositories and community standards could you use for your data?"
            - "Which software can you use to analyse your data? How will you communicate your methods in detail?"
          then: "Think in five minutes about one of these challenges. Can you commit to one change to improve your path to FAIRness? A few small changes early on can save you considerable time later."
---

> **Built from** the BIOMEDASA FAIR talk by Dr Zeliha Gozde Sahin, Dr Eva Caamaño Gutiérrez and Dr Saskia Lawson-Tovey (CBF, University of Liverpool).

This is the long version of the FAIR introduction. For a 20-minute primer, use the [short version](../00-what-is-fair/).


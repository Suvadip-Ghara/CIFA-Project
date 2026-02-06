// Dummy Data for CMGAH Database

const dbData = {
    // Differentially Expressed Genes
    deg: [
        { id: "LOC109890123", name: "Growth Hormone 1", tissue: "Liver", condition: "Male vs Female", logFC: 4.5, pVal: 0.001, reg: "Up" },
        { id: "LOC109890124", name: "Insulin-like Growth Factor 1", tissue: "Liver", condition: "Male vs Female", logFC: 3.2, pVal: 0.005, reg: "Up" },
        { id: "LOC109890125", name: "Myostatin", tissue: "Muscle", condition: "Control vs Treated", logFC: -2.1, pVal: 0.012, reg: "Down" },
        { id: "LOC109890126", name: "Interleukin-1 beta", tissue: "Kidney", condition: "Healthy vs Infected", logFC: 5.8, pVal: 0.0001, reg: "Up" },
        { id: "LOC109890127", name: "TNF-alpha", tissue: "Kidney", condition: "Healthy vs Infected", logFC: 4.9, pVal: 0.0002, reg: "Up" },
        { id: "LOC109890128", name: "Vitellogenin A", tissue: "Gonad", condition: "Male vs Female", logFC: -6.5, pVal: 0.0001, reg: "Down" },
        { id: "LOC109890129", name: "Heat Shock Protein 70", tissue: "Muscle", condition: "Control vs Treated", logFC: 1.8, pVal: 0.045, reg: "Up" },
        { id: "LOC109890130", name: "Cytochrome P450", tissue: "Liver", condition: "Control vs Treated", logFC: 2.3, pVal: 0.02, reg: "Up" },
        { id: "LOC109890131", name: "Lysozyme C", tissue: "Kidney", condition: "Healthy vs Infected", logFC: 3.1, pVal: 0.008, reg: "Up" },
        { id: "LOC109890132", name: "Gonadotropin Releasing Hormone", tissue: "Brain", condition: "Male vs Female", logFC: 1.5, pVal: 0.05, reg: "Up" },
        { id: "LOC109890133", name: "Actin Beta", tissue: "Muscle", condition: "Control vs Treated", logFC: 0.1, pVal: 0.8, reg: "Up" },
        { id: "LOC109890134", name: "Superoxide Dismutase", tissue: "Liver", condition: "Control vs Treated", logFC: 1.2, pVal: 0.1, reg: "Up" },
        { id: "LOC109890135", name: "Catalase", tissue: "Liver", condition: "Control vs Treated", logFC: 1.1, pVal: 0.15, reg: "Up" },
        { id: "LOC109890136", name: "MHC Class I", tissue: "Kidney", condition: "Healthy vs Infected", logFC: 4.2, pVal: 0.001, reg: "Up" },
        { id: "LOC109890137", name: "MHC Class II", tissue: "Kidney", condition: "Healthy vs Infected", logFC: 3.8, pVal: 0.003, reg: "Up" },
        { id: "LOC109890138", name: "Aromatase", tissue: "Gonad", condition: "Male vs Female", logFC: -5.2, pVal: 0.0001, reg: "Down" },
        { id: "LOC109890139", name: "Estrogen Receptor Alpha", tissue: "Gonad", condition: "Male vs Female", logFC: -3.5, pVal: 0.004, reg: "Down" },
        { id: "LOC109890140", name: "Androgen Receptor", tissue: "Gonad", condition: "Male vs Female", logFC: 2.8, pVal: 0.01, reg: "Up" }
    ],

    // Functional Annotation Data (More descriptive)
    functional: [
        { id: "LOC109890123", name: "GH1", desc: "Growth Hormone 1, somatotropin", go: "GO:0005125 (Cytokine activity)", kegg: "ko04060 (Cytokine-cytokine receptor interaction)" },
        { id: "LOC109890124", name: "IGF1", desc: "Insulin-like growth factor 1", go: "GO:0005159 (Insulin-like growth factor receptor binding)", kegg: "ko04151 (PI3K-Akt signaling pathway)" },
        { id: "LOC109890125", name: "MSTN", desc: "Myostatin, growth differentiation factor 8", go: "GO:0005125 (Cytokine activity)", kegg: "ko04350 (TGF-beta signaling pathway)" },
        { id: "LOC109890126", name: "IL1B", desc: "Interleukin-1 beta", go: "GO:0005125 (Cytokine activity)", kegg: "ko04620 (Toll-like receptor signaling pathway)" },
        { id: "LOC109890127", name: "TNF", desc: "Tumor necrosis factor", go: "GO:0005125 (Cytokine activity)", kegg: "ko04668 (TNF signaling pathway)" },
        { id: "LOC109890128", name: "VTG", desc: "Vitellogenin", go: "GO:0008270 (Zinc ion binding)", kegg: "ko04913 (Ovarian steroidogenesis)" },
        { id: "LOC109890129", name: "HSP70", desc: "Heat shock 70kDa protein", go: "GO:0003773 (Heat shock protein binding)", kegg: "ko04141 (Protein processing in endoplasmic reticulum)" },
        { id: "LOC109890130", name: "CYP1A", desc: "Cytochrome P450 family 1 subfamily A", go: "GO:0004497 (Monooxygenase activity)", kegg: "ko00980 (Metabolism of xenobiotics by cytochrome P450)" },
        { id: "LOC109890131", name: "LYZ", desc: "Lysozyme", go: "GO:0003796 (Lysozyme activity)", kegg: "ko04624 (Toll and Imd signaling pathway)" },
        { id: "LOC109890132", name: "GNRH1", desc: "Gonadotropin releasing hormone 1", go: "GO:0005179 (Hormone activity)", kegg: "ko04912 (GnRH signaling pathway)" },
        { id: "LOC109890136", name: "MHC-I", desc: "Major Histocompatibility Complex Class I", go: "GO:0042612 (MHC class I protein complex)", kegg: "ko04612 (Antigen processing and presentation)" },
        { id: "LOC109890138", name: "CYP19A1", desc: "Aromatase, cytochrome P450 family 19 subfamily A member 1", go: "GO:0008406 (Gonad development)", kegg: "ko00140 (Steroid hormone biosynthesis)" }
    ],

    // Pathways
    pathways: [
        { id: "ko00010", name: "Glycolysis / Gluconeogenesis", class: "Metabolism", genes: 45 },
        { id: "ko00020", name: "Citrate cycle (TCA cycle)", class: "Metabolism", genes: 30 },
        { id: "ko04151", name: "PI3K-Akt signaling pathway", class: "Environmental Information Processing", genes: 120 },
        { id: "ko04060", name: "Cytokine-cytokine receptor interaction", class: "Environmental Information Processing", genes: 85 },
        { id: "ko04110", name: "Cell cycle", class: "Cellular Processes", genes: 60 },
        { id: "ko04210", name: "Apoptosis", class: "Cellular Processes", genes: 55 },
        { id: "ko04620", name: "Toll-like receptor signaling pathway", class: "Organismal Systems", genes: 40 },
        { id: "ko04912", name: "GnRH signaling pathway", class: "Organismal Systems", genes: 35 },
        { id: "ko00190", name: "Oxidative phosphorylation", class: "Metabolism", genes: 50 },
        { id: "ko04310", name: "Wnt signaling pathway", class: "Environmental Information Processing", genes: 48 }
    ],

    // Datasets
    datasets: [
        { id: "DS-001", title: "Liver Transcriptome Control vs Treated", type: "Transcriptomics (RNA-Seq)", size: "4.2 GB", date: "2024-01-15" },
        { id: "DS-002", title: "Kidney Transcriptome Infected Model", type: "Transcriptomics (RNA-Seq)", size: "3.8 GB", date: "2024-02-10" },
        { id: "DS-003", title: "Muscle Metabolome Profile", type: "Metabolomics (LC-MS)", size: "150 MB", date: "2024-03-05" },
        { id: "DS-004", title: "Gut Microbiome Metagenomics", type: "Metagenomics (16S rRNA)", size: "1.2 GB", date: "2024-03-20" },
        { id: "DS-005", title: "Gonadal Transcriptome Male vs Female", type: "Transcriptomics (RNA-Seq)", size: "4.5 GB", date: "2024-04-01" },
        { id: "DS-006", title: "Serum Proteome Profile", type: "Proteomics", size: "800 MB", date: "2024-04-15" }
    ]
};

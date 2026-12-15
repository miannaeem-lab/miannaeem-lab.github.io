// ---------------------------------------------------------------------------
// ALL WEBSITE CONTENT LIVES HERE.
// Edit this file to update the site; the page templates read from it.
// ---------------------------------------------------------------------------

import type { Props as MediaProps } from "../components/ResearchMedia.astro";

// ---------- Identity ---------------------------------------------------------

export const site = {
  name: "Mian Muhammad Naeem Abid",
  initials: "MN",
  role: "Doctoral Researcher in Computer Vision",
  affiliation: "Computer Vision Lab, CAIDAS & IFI, University of Würzburg",
  affiliationUrl: "https://www.caidas.uni-wuerzburg.de/",
  advisor: { name: "Prof. Dr. Radu Timofte", url: "https://scholar.google.com/citations?user=u3MwH5kAAAAJ&hl=en" },
  location: "Würzburg, Germany",

  // Split on purpose: the page assembles the address with JavaScript,
  // so simple spam bots can't harvest it from the HTML.
  email: { user: "miannaeem1994", domain: "gmail.com" },

  // Final address (also set `site` in astro.config.mjs to the same value)
  url: "https://miannaeem-lab.github.io",

 description:
  "Doctoral Researcher at the University of Würzburg in computer vision and machine learning: efficient models, segmentation, vision–language models, medical imaging.",
  
  portrait: "/images/profile.jpg",
  ogImage: "/images/profile.jpg", // image shown when the link is shared (LinkedIn, X, Slack)
  cv: "/cv.pdf", // put cv.pdf into /public

  // Job-market banner in the hero. Set show: false to hide it.
  availability: {
    show: false,
    // show: true,
    text: "Expected PhD completion: late 2027 · Interested in postdoc & research scientist roles",
  },

  links: {
    scholar: "https://scholar.google.com/citations?hl=en&user=irpkqX0AAAAJ&view_op=list_works",
    github: "https://github.com/miannaeem-lab",
    linkedin: "https://www.linkedin.com/in/mian-naeem-598419218/",
    orcid: "https://orcid.org/0000-0002-4969-3069",
  },

  citationsTotal: 135,      // from Google Scholar
  citationsAsOf: "Dec 2026", // update when you refresh the citation counts below
};

// ---------- News (newest first) ---------------------------------------------
// `text` may contain simple HTML (<strong>, <a href>). Can add months as well.

export const news: { date: string; text: string }[] = [
  {
    date: "2026",
    text: "<strong>🏆 Best Student Paper Award</strong> at ICIP 2026 for “When Simplicity Wins” (Top 3%, Spotlight Oral).",
  },
  {
    date: "2026",
    text: "<strong>“When Simplicity Wins”</strong> accepted to ICIP 2026 as a spotlight oral.",
  },
  {
    date: "2026",
    text: "<strong>Gazemo</strong>, saccade-inspired lightweight segmentation, accepted and presented at CVPR 2026.",
  },
  {
    date: "2025",
    text: "<strong>LeMoRe</strong> accepted to ICIP 2025 as an oral.",
  },
  {
    date: "2025",
    text: "<strong>DataFormer</strong> accepted at CVPR 2025 NTIRE workshop.",
  },
  
];

// ---------- Research themes --------------------------------------------------

export const researchThemes = [
  {
    title: "Efficient visual perception",
    text: "Lightweight segmentation architectures that stay accurate under tight compute budgets: context modeling, efficient attention, and biologically inspired feature processing.",
    venues: ["CVPR 2026", "ICIP 2026", "ICIP 2025", "CVPRW 2025"],
    icon: "bolt",
  },
  {
    title: "Open-vocabulary perception with foundation models",
    text: "Using foundation models such as SAM and CLIP to segment categories never seen during training, in images and video.",
    venues: [],
    icon: "scan",
  },
  {
    title: "Medical image analysis",
    text: "Lung-nodule identification from CT, and brain-tumor segmentation with radiomics-based survival prediction from MRI.",
    venues: ["Neurocomputing", "IJIST"],
    icon: "pulse",
  },
  {
    title: "Vision–language and 3D understanding",
    text: "Connecting visual perception with language, and extending scene understanding from images to video and 3D.",
    venues: [],
    icon: "cube",
  },
];

// ---------- Publications -----------------------------------------------------

export interface Publication {
  year: string;
  venueShort: string; // badge, e.g. "CVPR 2026"
  venue: string;
  venueUrl: string;
  title: string;
  url: string;
  authors: string; // comma-separated; your own name is bolded automatically
  detail?: string;
  citations?: number;
  selected?: boolean; // selected = shown as a large card with teaser image
  teaser?: string;
  distinctions?: string[];
  links?: { label: string; url: string }[];
  code?: string; // link to the paper's repository (not your profile root)
}

export const publications: Publication[] = [
  {
    year: "2026",
    venueShort: "ICIP 2026",
    venue: "IEEE International Conference on Image Processing",
    venueUrl: "https://2026.ieeeicip.org/",
    title:
      "When Simplicity Wins: Bottleneck-Aware Context Modeling for Lightweight Semantic Segmentation",
    url: "https://ieeexplore.ieee.org/document/11629861",
    authors: "Mian Muhammad Naeem Abid, Nancy Mehta, Zongwei Wu, Radu Timofte",
    detail: "pp. 1–6",
    selected: true,
    teaser: "/images/siconmo_proposed_model.png",
    distinctions: ["Best Student Paper Award", "Top 3%", "Spotlight Oral"],
    links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/11629861" }],
    code: "", // Repository URL once public
  },
  {
    year: "2026",
    venueShort: "CVPR 2026",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
    venueUrl: "https://cvpr.thecvf.com/",
    title:
      "Gazemo: Mimicking Human Saccades via Foveal-Peripheral Feature Modeling for Lightweight Semantic Segmentation",
    url: "https://openaccess.thecvf.com/content/CVPR2026F/html/Abid_Gazemo_Mimicking_Human_Saccades_via_Foveal-Peripheral_Feature_Modeling_for_Lightweight_CVPRF_2026_paper.html",
    authors: "Mian Muhammad Naeem Abid, Radu Timofte",
    detail: "pp. 7293–7303",
    // citations: ,
    selected: true,
    teaser: "/images/gazemo_proposed_method_segmentation.png",
    links: [
      {
        label: "Paper",
        url: "https://openaccess.thecvf.com/content/CVPR2026F/html/Abid_Gazemo_Mimicking_Human_Saccades_via_Foveal-Peripheral_Feature_Modeling_for_Lightweight_CVPRF_2026_paper.html",
      },
    ],
    code: "",
  },
  {
    year: "2025",
    venueShort: "ICIP 2025",
    venue: "IEEE International Conference on Image Processing",
    venueUrl: "https://2025.ieeeicip.org/",
    title: "LeMoRe: Learn More Details for Lightweight Semantic Segmentation",
    url: "https://ieeexplore.ieee.org/document/11084523",
    authors: "Mian Muhammad Naeem Abid, Nancy Mehta, Zongwei Wu, Radu Timofte",
    detail: "pp. 2163–2168",
    // citations: 7,
    selected: true,
    teaser: "/images/lemore_viewpoints.png",
    distinctions: ["Oral"],
    links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/11084523" }],
  },
  {
    year: "2025",
    venueShort: "CVPRW 2025",
    venue: "IEEE/CVF CVPR Workshops (NTIRE)",
    venueUrl: "https://cvpr.thecvf.com/",
    title: "DataFormer: Differential Additive Transformer for Lightweight Semantic Segmentation",
    url: "https://openaccess.thecvf.com/content/CVPR2025W/NTIRE/html/Abid_DataFormer_Differential_Additive_Transformer_for_Lightweight_Semantic_Segmentation_CVPRW_2025_paper.html",
    authors: "Mian Muhammad Naeem Abid, Nancy Mehta, Zongwei Wu, Radu Timofte",
    detail: "pp. 820–831",
    // citations: ,
    selected: true,
    teaser: "/images/dataformer_segmentation_model.png",
    links: [
      {
        label: "Paper",
        url: "https://openaccess.thecvf.com/content/CVPR2025W/NTIRE/html/Abid_DataFormer_Differential_Additive_Transformer_for_Lightweight_Semantic_Segmentation_CVPRW_2025_paper.html",
      },
    ],
  },
  {
    year: "2022",
    venueShort: "IJIST",
    venue: "International Journal of Imaging Systems and Technology",
    venueUrl: "https://onlinelibrary.wiley.com/journal/10981098",
    title:
      "Brain Tumor Segmentation and Multiview Multiscale Based Radiomic Model for Patient's Overall Survival Prediction",
    url: "https://onlinelibrary.wiley.com/doi/10.1002/ima.22678",
    authors:
      "Kiran Fiaz, Tahir Mustafa Madni, Fozia Anwar, Uzair Iqbal Janjua, Asra Rafi, Mian Muhammad Naeem Abid, Nasira Sultana",
    detail: "Vol. 32, Issue 3, pp. 982–999",
    selected: true,
    teaser: "/images/multiview_multiscale_radiomic1.png",
    // citations: ,
  },
  {
    year: "2021",
    venueShort: "Neurocomputing",
    venue: "Neurocomputing",
    venueUrl: "https://www.sciencedirect.com/journal/neurocomputing",
    title: "Multi-view Convolutional Recurrent Neural Networks for Lung Cancer Nodule Identification",
    url: "https://www.sciencedirect.com/science/article/pii/S092523122100103X",
    authors: "Mian Muhammad Naeem Abid, Tehseen Zia, Mubeen Ghafoor, David Windridge",
    detail: "Vol. 453, pp. 299–311",
    selected: true,
    teaser: "/images/lung_cancer_nodules_and_non_nodules.png",
    // citations: ,
  },
  {
    year: "2021",
    venueShort: "IJIST",
    venue: "International Journal of Imaging Systems and Technology",
    venueUrl: "https://onlinelibrary.wiley.com/journal/10981098",
    title:
      "Multi-level Dilated Convolutional Neural Network for Brain Tumor Segmentation and Multi-view based Radiomics for Overall Survival Prediction",
    url: "https://onlinelibrary.wiley.com/doi/abs/10.1002/ima.22549",
    authors: "Asra Rafi, Tahir Mustafa Madni, Uzair Iqbal, Mian Muhammad Naeem Abid",
    detail: "pp. 1–17",
    selected: true,
    teaser: "/images/multi_level_dilated_cnn1.png",
    // citations: ,
  },
  {
    year: "2018",
    venueShort: "iCoMET 2018",
    venue: "International Conference on Computing, Mathematics and Engineering Technologies",
    venueUrl: "https://ieeexplore.ieee.org/xpl/conhome/8337998/proceeding",
    title:
      "Demand Side Management for Residential Areas using Hybrid Bacterial Foraging and Bat Optimization Algorithm",
    url: "https://ieeexplore.ieee.org/abstract/document/8346369",
    authors: "Mian Muhammad Naeem Abid, Nadeem Javaid, Muhammad Hassan Rahim, Sheeraz Aslam",
    detail: "pp. 1–8",
    selected: true,
    teaser: "/images/demand_side_management.png",
    // citations: ,
  },
];

// ---------- Visual results (interactive) ------------------------------------

export const results: { title: string; venue: string; description: string; media: MediaProps }[] = [
  {
    title: "Bottleneck-aware context modeling",
    venue: "ICIP 2026 · Best Student Paper",
    description: "Drag the slider to compare the input image with our model's prediction.",
    media: {
      type: "comparison",
      before: "/images/org_img1.jpg",
      after: "/images/out_img1.jpg",
      beforeLabel: "Input",
      afterLabel: "Prediction",
      alt: "Segmentation result of the ICIP 2026 model",
    },
  },
  {
    title: "Gazemo: foveal-peripheral feature modeling",
    venue: "CVPR 2026",
    description: "Gazemo selects saccade points across the scene, as human vision does, and segments the image from foveal detail and peripheral context.",
    media: {
      type: "image",
      src: "/images/gazemo_saccades_fast_gif.gif",
      alt: "Gazemo: input image, saccade points, and segmentation result",
    },
  },
];

// ---------- Supervision ------------------------------------------------------

export interface SupervisionProject {
  title: string;
  role: string;
  date: string;
  status: string;
  description: string;
  tags: string[];
  image?: string;
  credit?: string; // optional: source of a figure that isn't yours
}

export const supervision: SupervisionProject[] = [
  {
    title: "Adapting SAM 3 for Model-Assisted Annotation of Printed Circuit Boards",
    role: "Master's thesis",
    date: "2025 – 2026",
    status: "Ongoing",
    description:
      "Adapting SAM 3's text, click and exemplar prompts to model-assisted annotation of printed circuit boards.",
    tags: ["Foundation models", "SAM 3", "Annotation"],
    image: "/images/sam3_model.png",
    credit: "Figure: Carion et al., “SAM 3: Segment Anything with Concepts”, ICLR 2026.",
  },
  {
    title: "Expert-Guided Interactive Colorization of Ancient Egyptian Art",
    role: "Master's thesis",
    date: "2025 – present",
    status: "Ongoing",
    description:
      "Interactive, expert-in-the-loop colorization of ancient Egyptian artwork with vision transformers.",
    tags: ["Interactive vision", "Colorization", "Cultural heritage"],
    image: "/images/interactive_colorization_egyptian_images.png",
  },
  {
    title: "Colorization of Egyptian Relief Images",
    role: "Master's thesis",
    date: "2025",
    status: "Completed",
    description: "Automatic colorization of Egyptian relief images.",
    tags: ["Colorization", "Cultural heritage"],
    image: "/images/egyptian_relief_img_colorization.png",
  },
  {
    title: "Vertebra Segmentation in CT Scans",
    role: "Master's Praktikum",
    date: "2024",
    status: "Completed",
    description: "Deep-learning segmentation of vertebrae in computed tomography scans.",
    tags: ["Medical imaging", "CT", "Segmentation"],
    image: "/images/vertebrate_segmentation.png",
  },
  {
    title: "Portrait and Face-Parsing Segmentation",
    role: "Master's Praktikum",
    date: "2024",
    status: "Completed",
    description: "Semantic segmentation for portraits and facial-part parsing.",
    tags: ["Face parsing", "Segmentation"],
    image: "/images/face_parsing_segmentation1.png",
  },
];

// ---------- Experience & education ------------------------------------------

export const experience = [
  {
    role: "Doctoral Researcher & Teaching Assistant",
    organization: "Computer Vision Lab, CAIDAS & IFI, University of Würzburg",
    url: "https://www.caidas.uni-wuerzburg.de/",
    location: "Würzburg, Germany",
    date: "Oct 2025 – present",
    points: [
      "Research on open-vocabulary perception with foundation models and efficient semantic segmentation.",
      "First-author papers at ICIP 2026 (Best Student Paper) and CVPR 2026 Findings.",
      "Supervising Master's theses, Praktika and seminars; lecturing and examining.",
    ],
  },
  {
    role: "Researcher & Teaching Assistant",
    organization: "Computer Vision Lab, CAIDAS & IFI, University of Würzburg",
    url: "https://www.caidas.uni-wuerzburg.de/",
    location: "Würzburg, Germany",
    date: "Oct 2022 – Sep 2025",
    points: [
      "Research on efficient and lightweight semantic segmentation.",
      "First-author papers at ICIP 2025 and the NTIRE Workshop at CVPR 2025.",
      "Supervised Master's and Bachelor's theses and Praktika; teaching and examinations.",
    ],
  },
  {
    role: "Senior Machine Learning Engineer",
    organization: "SLOSH AI Solutions",
    url: "",
    location: "Islamabad, Pakistan",
    date: "Jul 2021 – Aug 2021",
    points: [
      "Deep-learning models for medical image analysis; dataset curation and filtering.",
    ],
  },
  {
    role: "Research Associate",
    organization:
      "Medical Imaging and Diagnostic Lab, National Center of Artificial Intelligence, COMSATS University Islamabad",
    url: "https://www.comsats.edu.pk/",
    location: "Islamabad, Pakistan",
    date: "Mar 2020 – Feb 2021",
    points: [
      "Lung-cancer identification (CT), brain-tumor segmentation (MRI) and tuberculosis classification (X-ray).",
      "Published peer-reviewed articles; supervised researchers and students.",
    ],
  },
];

export const education = [
  {
    degree: "PhD in Computer Science (in progress)",
    distinction: "",
    university: "University of Würzburg",
    url: "https://www.uni-wuerzburg.de/en/",
    date: "2025 – present",
    detail: "Advisor: Prof. Dr. Radu Timofte",
  },
  {
    degree: "Master of Science in Computer Science",
    distinction: "Ranked 1st in class · CGPA 4.00/4.00",
    university: "COMSATS University Islamabad",
    url: "https://www.comsats.edu.pk/",
    date: "2017 – 2019",
    detail: "Thesis: Lung cancer nodule detection using multi-view recurrent neural networks",
  },
  {
    degree: "Master of Computer Science",
    distinction: "Gold Medal · CGPA 3.95/4.00",
    university: "PMAS Arid Agriculture University",
    url: "https://www.uaar.edu.pk/",
    date: "2014 – 2016",
    detail: "Thesis: NAEVCS, an electronic vote-casting system",
  },
];

// ---------- Service, talks, honors, skills ----------------------------------

export const reviewing = [
  { name: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)", url: "https://cvpr.thecvf.com/" },
  { name: "British Machine Vision Conference (BMVC)", url: "https://bmvc2026.bmva.org/" },
  { name: "IEEE International Conference on Image Processing (ICIP)", url: "https://2026.ieeeicip.org/" },
  { name: "IEEE Robotics and Automation Letters (RA-L)", url: "https://www.ieee-ras.org/publications/ra-l" },
  { name: "Chinese Conference on Pattern Recognition and Computer Vision (PRCV)", url: "https://link.springer.com/conference/ccprcv" },
];

export const talks = [
  "Spotlight oral, ICIP 2026",
  "Poster, CVPR 2026",
  "Oral, ICIP 2025",
  "Poster, NTIRE Workshop @ CVPR 2025",
  "Research talks, University of Würzburg",
  "Oral, iCoMET 2018",
  "NAEVCS system demonstration, Election Commission of Pakistan (invited)",
];

export const honors = [
  "Best Student Paper Award, ICIP 2026 (Top 3%, spotlight oral)",
  "Top of class, MS Computer Science, COMSATS University Islamabad",
  "Gold Medal, Master of Computer Science, PMAS Arid Agriculture University",
  "Merit scholarships for academic performance",
];

export const skills = [
  { group: "Programming", items: "Python · PyTorch · TensorFlow · Keras · MATLAB · C#" },
  { group: "Machine learning", items: "Deep learning · Computer vision · Semantic segmentation · Medical image analysis · Image processing" },
  { group: "Research computing", items: "Linux · Docker · Kubernetes · Slurm · Jupyter Notebook · Google Colab" },
  { group: "Development", items: "Visual Studio Code · PyCharm · Overleaf" },
  { group: "Databases", items: "Microsoft SQL Server · Microsoft Access" },
  { group: "Other", items: "Supervision · Teaching · Team management · Presentations" },
  { group: "Languages", items: "English (C1) · Urdu (native) · German (A1)" },
];

export const activities = [
  "Champion, basketball (college level)",
  "Champion, volleyball (college level)",
  "Silver medal, football (university)",
  "Runner-up, inter-collegiate football competition",
];
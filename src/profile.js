// Change the placeholder name, university, email and links here.
export const profile = {
  name: "Narjes Rezaei",
  initials: "NR",
  headline: "Computer Engineering",
  focus: "Data Science & Machine Learning",
  status: "B.Sc. student · Prospective M.Sc. in Data Science",
  bio: "I’m a Computer Engineering undergraduate with a strong interest in data science, signal processing, and understanding complex systems. I’m particularly curious about EEG signals and how computational methods can help uncover subtle patterns in brain activity. I enjoy exploring the intersection of mathematics, machine learning, and data analysis, especially in applications that help us better understand the human brain. I’m preparing for graduate studies in Data Science to deepen my knowledge and pursue these interests through research.",
  email: "your.email@example.com",
  emailIsPlaceholder: true,
  university: "University name",
  graduation: "Expected graduation year",
  artwork: "./img.webp",
  artworkAlt: "Cobalt-blue halftone artwork depicting an older man and a curling octopus tentacle",
  links: [
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "Google Scholar", url: "" },
  ],
};

export const interests = [
  { title: "Machine Learning", description: "Predictive models, learning from data, and evaluating model performance." },
  { title: "Statistical Learning", description: "Uncertainty, inference, and the mathematical foundations of data-driven methods." },
  { title: "Data Analysis", description: "Exploratory analysis, data visualization, and communicating meaningful insights." },
];

export const projects = [
  { id: "exploratory-data-analysis", title: "Exploratory Data Analysis", category: "Data analysis", tags: ["Python", "Pandas", "Matplotlib"], description: "From raw data to patterns: cleaning, exploring, and visualizing a public dataset.", overview: "An illustrative project exploring how data quality, missing values, and feature distributions affect the interpretation of a dataset.", approach: ["Define questions and inspect the dataset.", "Clean missing values and explore distributions.", "Build visualizations and summarize findings."], repo: "", demo: "" },
  { id: "predictive-modeling", title: "Predictive Modeling", category: "Machine learning", tags: ["Python", "Scikit-learn"], description: "Comparing classification models with a reproducible evaluation workflow.", overview: "An example of a systematic baseline-first approach to supervised learning.", approach: ["Split data into training and test sets.", "Fit baseline models and compare validation metrics.", "Analyze errors and discuss model limitations."], repo: "", demo: "" },
  { id: "data-visualization", title: "Data Visualization", category: "Data communication", tags: ["Python", "Plotly"], description: "Turning trends and relationships into an interpretable visual story.", overview: "A sample project to communicate patterns in a dataset through a series of clear, accessible charts.", approach: ["Identify the audience and central question.", "Design charts that reveal relevant relationships.", "Write a concise interpretation with appropriate qualifications."], repo: "", demo: "" },
];

export const posts = [
  { id: "thinking-with-data", title: "Learning to think with data", category: "Study notes", excerpt: "Why the right question matters more than the first algorithm.", body: ["A data science workflow starts with a question, not an algorithm. Understanding what a dataset represents, how it was collected, and its limitations can be as important as model selection.", "This is an illustrative draft. Replace it with your own notes, examples, and references when ready."] },
  { id: "engineering-to-data-science", title: "From engineering to data science", category: "Personal notes", excerpt: "Connecting computational thinking with statistical reasoning.", body: ["Computer engineering provides a foundation in computational thinking. Data science adds a focus on evidence, uncertainty, and interpretation.", "This sample article can be replaced with a personal reflection on your academic journey."] },
];

export const sampleSkills = ["Python", "SQL", "Git", "NumPy", "Pandas", "Scikit-learn"];

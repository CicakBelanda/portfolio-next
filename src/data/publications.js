// Publications (PRD Section 4.8).
//
// Verified (resume): the owner has authored three Scopus-indexed
// international publications in AI/ML, covering Machine Learning, NLP
// (IndoBERT/RoBERTa), and predictive modeling (XGBoost/LSTM).
//
// Not yet provided: titles, authors, venues, years, descriptions, DOIs, and
// links. Each record is therefore a placeholder (`isPlaceholder: true`) with
// those fields left empty. Never fill them in without the owner's details.
// Fill a record in, then set `isPlaceholder: false`.
//
// `doi` is the bare DOI (for example "10.xxxx/xxxxx"); `url` is used only
// when there is no DOI.
export const researchAreas = [
  "Machine Learning",
  "NLP (IndoBERT / RoBERTa)",
  "Predictive modeling (XGBoost / LSTM)",
];

export const publications = [1, 2, 3].map((number) => ({
  id: `publication-${number}`,
  title: null,
  authors: [],
  venue: null,
  year: null,
  description: null,
  doi: null,
  url: null,
  indexing: ["Scopus"],
  order: number,
  isPlaceholder: true,
}));

/**
 * Current research direction.
 * Only the active, user-verified research topic is recorded here.
 * Do not add unconducted topics, completed publications, or invented dates.
 */

export interface ResearchDirection {
  title: string;
  description: string;
  status: string;
  stageNote: string;
  focusAreas: string[];
}

export const RESEARCH_DIRECTION: ResearchDirection = {
  title: 'Sentinel-2 Satellite Image Processing and Super-Resolution',
  description:
    'Exploring image enhancement, satellite image processing, deep-learning-based super-resolution and quantitative evaluation of reconstructed satellite imagery.',
  status: 'Research in Progress',
  stageNote:
    'Ongoing experimentation and evaluation. This is active research in progress, not completed academic research or published work.',
  focusAreas: [
    'Satellite Image Processing',
    'Image Enhancement',
    'Deep-Learning Super-Resolution',
    'Quantitative Evaluation of Reconstructed Imagery',
  ],
};

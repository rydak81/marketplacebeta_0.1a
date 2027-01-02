import { editorialCover } from '../editorial-covers'
import type { AnalysisArticle, AnalysisFigure } from './types'

export function analysisCover(article: AnalysisArticle): AnalysisFigure | undefined {
  return article.cover ?? editorialCover('analysis', article.slug) ?? article.sections.find(section => section.figure)?.figure
}

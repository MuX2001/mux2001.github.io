import type { LocalizedText } from './site'
export interface Activity { date:string; title:LocalizedText; detail:LocalizedText; url?:string }
export const talks:Activity[]=[]
export const teaching:Activity[]=[]

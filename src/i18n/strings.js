import en from './ui/en'
import uz from './ui/uz'
import ru from './ui/ru'
import * as enContent from '../data'
import * as uzContent from '../data/uz'
import * as ruContent from '../data/ru'

// Interface text, one object per language with the same keys.
export const UI = { en, uz, ru }

// Section content (personas, pricing, FAQ…), same shape in every language.
export const CONTENT = { en: enContent, uz: uzContent, ru: ruContent }

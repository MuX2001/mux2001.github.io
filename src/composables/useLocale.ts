import { ref } from 'vue'
import type { LocalizedText } from '../data/site'
export type { LocalizedText } from '../data/site'

const locale = ref<'en' | 'zh'>('en')

export function useLocale() {
  function toggleLocale() {
    locale.value = locale.value === 'en' ? 'zh' : 'en'
    document.documentElement.lang = locale.value
    try {
      localStorage.setItem('site-locale', locale.value)
    } catch {}
  }
  function restoreLocale() {
    try {
      if (localStorage.getItem('site-locale') === 'zh') locale.value = 'zh'
    } catch {}
    document.documentElement.lang = locale.value
  }
  /** Plain strings are shown as-is in both languages. */
  const t = (text: LocalizedText) => (typeof text === 'string' ? text : text[locale.value])
  return { locale, toggleLocale, restoreLocale, t }
}

import { SITE_NAME } from '../constants/site';
export function useSeoMetaPage(title: string, description?: string): void {
  useHead({ title: title + ' | ' + SITE_NAME, meta: description ? [{ name: 'description', content: description }] : [] });
}

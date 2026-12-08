import { getTranslations } from 'next-intl/server';
import type { ZipToolConfig } from './zip-tools';
import { pathToToolKey } from './tool-i18n';
import { formatNumber } from './formatters';

export const ARCHIVE_INPUT_MIB = 100;

export type ArchiveGroupKey =
  | 'create'
  | 'unzip'
  | 'view'
  | 'edit'
  | 'merge'
  | 'split'
  | 'protect'
  | 'unlock'
  | 'toZip'
  | 'fromZip';

const SLUG_TO_GROUP: Record<string, ArchiveGroupKey> = {
  'create-zip': 'create',
  'unzip-zip': 'unzip',
  'view-zip': 'view',
  'edit-zip': 'edit',
  'merge-zip': 'merge',
  'split-zip': 'split',
  'protect-zip': 'protect',
  'unlock-zip-file': 'unlock',
  'rar-to-zip': 'toZip',
  '7z-to-zip': 'toZip',
  'tar-to-zip': 'toZip',
  'tar-gz-to-zip': 'toZip',
  'tar-bz2-to-zip': 'toZip',
  'tar-xz-to-zip': 'toZip',
  'gz-to-zip': 'toZip',
  'bz2-to-zip': 'toZip',
  'xz-to-zip': 'toZip',
  'iso-to-zip': 'toZip',
  'zip-to-tar': 'fromZip',
  'zip-to-tar-gz': 'fromZip',
  'zip-to-tar-bz2': 'fromZip',
  'zip-to-tar-xz': 'fromZip',
  'zip-to-gz': 'fromZip',
  'zip-to-bz2': 'fromZip',
  'zip-to-xz': 'fromZip',
};

const GROUP_RELATED_PATHS: Record<ArchiveGroupKey, string[]> = {
  create: ['/unzip-zip', '/protect-zip', '/edit-zip'],
  unzip: ['/view-zip', '/create-zip', '/unlock-zip-file'],
  view: ['/unzip-zip', '/edit-zip', '/split-zip'],
  edit: ['/merge-zip', '/view-zip', '/protect-zip'],
  merge: ['/edit-zip', '/split-zip', '/create-zip'],
  split: ['/merge-zip', '/unzip-zip', '/create-zip'],
  protect: ['/unlock-zip-file', '/create-zip', '/edit-zip'],
  unlock: ['/protect-zip', '/unzip-zip', '/view-zip'],
  toZip: ['/unzip-zip', '/create-zip', '/zip-to-7z'],
  fromZip: ['/create-zip', '/unzip-zip', '/7z-to-zip'],
};

export async function getLocalizedArchiveGuidance(locale: string, config: ZipToolConfig) {
  const [archiveT, catalogT] = await Promise.all([
    getTranslations({ locale, namespace: 'ArchiveGuidance' }),
    getTranslations({ locale, namespace: 'ToolsCatalog' }),
  ]);

  const slug = config.slug;
  const group = SLUG_TO_GROUP[slug] || 'toZip';
  const maxMiB = formatNumber(ARCHIVE_INPUT_MIB, locale);
  const vars = {
    from: config.fromFormat,
    to: config.toFormat,
    maxMiB,
  };

  const toolKey = pathToToolKey(`/${slug}`);
  const translatedName = catalogT(`${toolKey}.name`);

  const intro = archiveT(`slugs.${slug}.intro`, vars);
  const step2Name = archiveT(`slugs.${slug}.step2Name`, vars);
  const step2Text = archiveT(`slugs.${slug}.step2Text`, vars);

  const steps = [
    { name: archiveT('step1Name'), text: archiveT('step1Text', vars) },
    { name: step2Name, text: step2Text },
    { name: archiveT('step3Name'), text: archiveT('step3Text') },
  ];

  const features = [1, 2, 3, 4].map((idx) => ({
    title: archiveT(`groups.${group}.f${idx}Title`, vars),
    description: archiveT(`groups.${group}.f${idx}Desc`, vars),
  }));

  const useCases = [1, 2, 3].map((idx) => archiveT(`groups.${group}.u${idx}`, vars));
  const tips = [1, 2, 3].map((idx) => archiveT(`groups.${group}.t${idx}`, vars));

  const faqs = [
    {
      question: archiveT(`slugs.${slug}.faqQ`, vars),
      answer: archiveT(`slugs.${slug}.faqA`, vars),
    },
    {
      question: archiveT(`groups.${group}.faqQ`, vars),
      answer: archiveT(`groups.${group}.faqA`, vars),
    },
    {
      question: archiveT('sizeFaq.q'),
      answer: archiveT('sizeFaq.a', vars),
    },
  ];

  const relatedLinks = (GROUP_RELATED_PATHS[group] || []).map((relPath) => {
    const relKey = pathToToolKey(relPath);
    return {
      href: relPath,
      label: catalogT(`${relKey}.name`),
      context: catalogT(`${relKey}.shortDesc`),
    };
  });

  const howToTitle = archiveT('howToTitlePattern', { name: translatedName });

  return {
    translatedName,
    howToTitle,
    intro,
    steps,
    features,
    useCases,
    tips,
    faqs,
    relatedLinks,
  };
}

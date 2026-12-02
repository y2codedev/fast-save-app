'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  Code,
  Sparkles,
  Check,
  Copy,
  Download,
  Trash2,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Minimize2,
  FileCode,
  HelpCircle,
  Columns,
  Rows,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Papa from 'papaparse';
import { parse as parseYaml, stringify as stringifyYaml } from 'yaml';
import { formatFileSize, formatNumber } from '@/lib/formatters';

type DataFormat = 'JSON' | 'XML' | 'YAML' | 'CSV';
type IndentSize = '2 spaces' | '4 spaces' | '8 spaces' | 'Tab' | 'Compact';
type LayoutMode = 'split' | 'stacked';

const SAMPLE_DATA: Record<DataFormat, string> = {
  JSON: `{\n  "user": {\n    "id": 1042,\n    "name": "Asha Rao",\n    "email": "asha@example.com",\n    "active": true\n  },\n  "preferences": {\n    "theme": "dark",\n    "notifications": false\n  }\n}`,
  XML: `<server>\n  <environment>production</environment>\n  <region>ap-south-1</region>\n  <logging enabled="true">info</logging>\n  <cache>\n    <ttlSeconds>900</ttlSeconds>\n  </cache>\n</server>`,
  YAML: `server:\n  host: api.example.com\n  port: 443\n  tls: true\n  timeouts:\n    connectSeconds: 5\n    requestSeconds: 30`,
  CSV: `sku,name,category,price,in_stock\nTSHIRT-001,Cotton T-Shirt,Apparel,24.99,true\nMUG-002,Ceramic Mug,Home,12.50,true\nBAG-003,Canvas Tote,Accessories,18.00,false`,
};

export default function DataFormatter() {
  const t = useTranslations('DataFormatter');
  const commonT = useTranslations('Common');
  const locale = useLocale();
  const units = {
    bytes: commonT('units.bytes'),
    kb: commonT('units.kb'),
    mb: commonT('units.mb'),
    gb: commonT('units.gb'),
  };

  const [format, setFormat] = useState<DataFormat>('JSON');
  const [targetFormat, setTargetFormat] = useState<DataFormat>('YAML');
  const [indent, setIndent] = useState<IndentSize>('2 spaces');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('split');

  const [input, setInput] = useState<string>(SAMPLE_DATA['JSON']);
  const [outputFormat, setOutputFormat] = useState<DataFormat>('JSON');
  const [output, setOutput] = useState<string>('');

  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeAction, setActiveAction] = useState<string>('format');

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const outputRef = useRef<HTMLTextAreaElement>(null);
  const leftLineNumbersRef = useRef<HTMLDivElement>(null);
  const rightLineNumbersRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>, side: 'left' | 'right') => {
    const ref = side === 'left' ? leftLineNumbersRef : rightLineNumbersRef;
    if (ref.current) {
      ref.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const getIndentString = () => {
    switch (indent) {
      case '2 spaces':
        return '  ';
      case '4 spaces':
        return '    ';
      case '8 spaces':
        return '        ';
      case 'Tab':
        return '\t';
      case 'Compact':
        return '';
    }
  };

  const formatXml = (xmlStr: string, indentStr: string): string => {
    let formatted = '';
    const reg = /(>)(<)(\/*)/g;
    xmlStr = xmlStr.replace(reg, '$1\n$2$3');
    let pad = 0;
    const lines = xmlStr.split('\n');

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      let delta = 0;
      if (trimmed.match(/.+<\/\w[^>]*>$/)) {
        delta = 0;
      } else if (trimmed.match(/^<\/\w/)) {
        if (pad !== 0) pad -= 1;
      } else if (trimmed.match(/^<\w[^>]*[^\/]>.*$/) && !trimmed.match(/^<\?/) && !trimmed.match(/^<!/)) {
        delta = 1;
      }

      formatted += indentStr.repeat(pad) + trimmed + '\n';
      pad += delta;
    });
    return formatted.trim();
  };

  const minifyXml = (xmlStr: string): string => {
    return xmlStr.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
  };

  const parseCsvRows = (text: string) => {
    const parsed = Papa.parse<string[]>(text, { delimiter: ',', skipEmptyLines: true });
    if (parsed.errors.length) throw new Error(parsed.errors[0].message);
    if (!parsed.data.length) throw new Error(t('errors.csvEmpty'));
    if (parsed.data.some((row) => row.length !== parsed.data[0].length)) {
      throw new Error(t('errors.csvMismatch'));
    }
    return parsed.data;
  };

  const parseCsv = (text: string) => {
    const [headers, ...rows] = parseCsvRows(text);
    if (headers.some((key) => !key.trim()) || new Set(headers).size !== headers.length) {
      throw new Error(t('errors.csvHeaders'));
    }
    return rows.map((row) => Object.fromEntries(headers.map((key, index) => [key, row[index]])));
  };

  const xmlToObject = (xmlStr: string): any => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlStr, 'text/xml');
    const errorNode = doc.querySelector('parsererror');
    if (errorNode) {
      throw new Error(`${t('errors.invalidXmlPrefix')} ${errorNode.textContent}`);
    }

    const nodeToObject = (node: Element): any => {
      const obj: any = Object.create(null);
      if (node.children.length === 0) {
        return node.textContent;
      }
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        const childName = child.nodeName;
        const childValue = nodeToObject(child);
        if (obj[childName] !== undefined) {
          if (!Array.isArray(obj[childName])) {
            obj[childName] = [obj[childName]];
          }
          obj[childName].push(childValue);
        } else {
          obj[childName] = childValue;
        }
      }
      return obj;
    };

    return { [doc.documentElement.nodeName]: nodeToObject(doc.documentElement) };
  };

  const objectToXml = (obj: any, rootName = 'root'): string => {
    const toXml = (item: any, tag: string): string => {
      if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(tag)) {
        throw new Error(t('errors.xmlFieldNames'));
      }
      if (Array.isArray(item)) {
        return item
          .map((i) => toXml(i, tag === 'features' ? 'feature' : tag === 'items' ? 'item' : tag))
          .join('\n');
      } else if (typeof item === 'object' && item !== null) {
        const inner = Object.keys(item)
          .map((k) => toXml(item[k], k))
          .join('\n');
        return `<${tag}>\n${inner}\n</${tag}>`;
      } else {
        return `<${tag}>${String(item).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</${tag}>`;
      }
    };
    return toXml(obj, rootName);
  };

  const handleFormat = () => {
    setOutput('');
    setOutputFormat(format);
    setActiveAction('format');
    setStatusMsg(null);
    const ind = getIndentString();
    try {
      if (format === 'JSON') {
        const parsed = JSON.parse(input);
        setOutput(indent === 'Compact' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, ind));
        setStatusMsg({ type: 'success', text: t('status.formattedJson') });
      } else if (format === 'XML') {
        if (indent === 'Compact') {
          setOutput(minifyXml(input));
        } else {
          setOutput(formatXml(input, ind));
        }
        setStatusMsg({ type: 'success', text: t('status.formattedXml') });
      } else if (format === 'YAML') {
        const parsed = parseYaml(input);
        setOutput(stringifyYaml(parsed, { indent: Math.max(2, ind.length) }).trimEnd());
        setStatusMsg({ type: 'success', text: t('status.formattedYaml') });
      } else if (format === 'CSV') {
        setOutput(Papa.unparse(parseCsvRows(input)));
        setStatusMsg({ type: 'success', text: t('status.formattedCsv') });
      }
    } catch (e: any) {
      setStatusMsg({
        type: 'error',
        text: t('status.syntaxError', { detail: e.message || t('errors.invalidStructure') }),
      });
    }
  };

  const handleMinify = () => {
    setOutput('');
    setOutputFormat(format);
    setActiveAction('minify');
    setStatusMsg(null);
    try {
      if (format === 'JSON') {
        const parsed = JSON.parse(input);
        setOutput(JSON.stringify(parsed));
        setStatusMsg({ type: 'success', text: t('status.minifiedJson') });
      } else if (format === 'XML') {
        setOutput(minifyXml(input));
        setStatusMsg({ type: 'success', text: t('status.minifiedXml') });
      } else if (format === 'YAML' || format === 'CSV') {
        setOutput(
          format === 'CSV'
            ? Papa.unparse(parseCsvRows(input))
            : stringifyYaml(parseYaml(input), { collectionStyle: 'flow' }).trimEnd()
        );
        setStatusMsg({ type: 'success', text: t('status.minifiedGeneric', { format }) });
      }
    } catch (e: any) {
      setStatusMsg({
        type: 'error',
        text: t('status.minifyError', { detail: e.message || t('errors.invalidSyntax') }),
      });
    }
  };

  const handleValidate = () => {
    setActiveAction('validate');
    try {
      if (format === 'JSON') {
        JSON.parse(input);
      } else if (format === 'XML') {
        xmlToObject(input);
      } else if (format === 'YAML') {
        parseYaml(input);
      } else if (format === 'CSV') {
        const rows = parseCsv(input);
        if (rows.length === 0) throw new Error(t('errors.csvNoRecords'));
      }
      setStatusMsg({ type: 'success', text: t('status.validSyntax', { format }) });
    } catch (e: any) {
      setStatusMsg({
        type: 'error',
        text: t('status.invalidSyntax', { detail: e.message || t('errors.malformedStructure') }),
      });
    }
  };

  const handleConvert = () => {
    setOutput('');
    setOutputFormat(targetFormat);
    setActiveAction('convert');
    setStatusMsg(null);
    const ind = getIndentString() || '  ';
    try {
      let dataObject: any = null;
      if (format === 'JSON') {
        dataObject = JSON.parse(input);
      } else if (format === 'XML') {
        const rawObj = xmlToObject(input);
        const keys = Object.keys(rawObj);
        dataObject = keys.length === 1 ? rawObj[keys[0]] : rawObj;
      } else if (format === 'YAML') {
        dataObject = parseYaml(input);
      } else if (format === 'CSV') {
        dataObject = parseCsv(input);
      }

      let converted = '';
      if (targetFormat === 'JSON') {
        converted = JSON.stringify(dataObject, null, ind);
      } else if (targetFormat === 'XML') {
        converted = formatXml(objectToXml(dataObject, 'data'), ind);
      } else if (targetFormat === 'YAML') {
        converted = stringifyYaml(dataObject, { indent: Math.max(2, ind.length) }).trimEnd();
      } else if (targetFormat === 'CSV') {
        const arr = Array.isArray(dataObject) ? dataObject : [dataObject];
        converted = Papa.unparse(
          arr.map((row) =>
            typeof row === 'object' && row !== null
              ? Object.fromEntries(
                  Object.entries(row).map(([key, value]) => [
                    key,
                    typeof value === 'object' && value !== null ? JSON.stringify(value) : value,
                  ])
                )
              : { value: row }
          )
        );
      }

      setOutput(converted);
      setStatusMsg({
        type: 'success',
        text: t('status.convertedSuccess', { from: format, to: targetFormat }),
      });
    } catch (e: any) {
      setStatusMsg({
        type: 'error',
        text: t('status.conversionFailed', { detail: e.message, format }),
      });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'f' || e.key === 'F')) {
        e.preventDefault();
        handleFormat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, format, indent]);

  useEffect(() => {
    handleFormat();
  }, [format]);

  const handleLoadSample = (fmt: DataFormat) => {
    setFormat(fmt);
    setInput(SAMPLE_DATA[fmt]);
    setOutput('');
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!output) return;
    const extension = outputFormat.toLowerCase();
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `formatted-output.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const countLines = (str: string) => (str ? str.split(/\r?\n/).length : 0);
  const getByteSize = (str: string) => new Blob([str]).size;

  return (
    <div className="mx-auto max-w-[1500px] px-3 sm:px-6 lg:px-8">
      {/* Top Banner / Hero Title */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('badge')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          {t('titleMain')}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {t('subtitle')}
        </p>
      </div>

      {/* Control Toolbar */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-2xl p-4 sm:p-5 shadow-xl mb-6 space-y-4">
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-800/80">
          <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="df-format-select" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex-shrink-0">
                {t('formatLabel')}
              </label>
              <select
                id="df-format-select"
                value={format}
                onChange={(e) => {
                  const newFmt = e.target.value as DataFormat;
                  setFormat(newFmt);
                  if (input === SAMPLE_DATA[format]) {
                    setInput(SAMPLE_DATA[newFmt]);
                  }
                }}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-bold text-sm rounded-xl px-3.5 py-2 focus:ring-2 focus:ring-indigo-500 transition-all outline-none cursor-pointer"
              >
                <option value="JSON">JSON</option>
                <option value="XML">XML</option>
                <option value="YAML">YAML</option>
                <option value="CSV">CSV</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="df-indent-select" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex-shrink-0">
                {t('indentLabel')}
              </label>
              <select
                id="df-indent-select"
                value={indent}
                onChange={(e) => setIndent(e.target.value as IndentSize)}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-medium text-sm rounded-xl px-3.5 py-2 focus:ring-2 focus:ring-indigo-500 transition-all outline-none cursor-pointer"
              >
                <option value="2 spaces">{t('indents.twoSpaces')}</option>
                <option value="4 spaces">{t('indents.fourSpaces')}</option>
                <option value="8 spaces">{t('indents.eightSpaces')}</option>
                <option value="Tab">{t('indents.tab')} (\t)</option>
                <option value="Compact">{t('indents.compact')}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start xl:justify-end gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={handleFormat}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-md shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Code className="h-4 w-4" aria-hidden="true" />
              <span>{t('buttons.format')}</span>
            </button>

            <button
              type="button"
              onClick={handleMinify}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700/80 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold text-sm transition-all"
            >
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
              <span>{t('buttons.minify')}</span>
            </button>

            <button
              type="button"
              onClick={handleValidate}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/80 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-sm transition-all"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{t('buttons.validate')}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setInput('');
                setOutput('');
                setStatusMsg(null);
              }}
              aria-label={t('buttons.clearTitle')}
              title={t('buttons.clearTitle')}
              className="flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 font-semibold text-sm transition-all"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t('buttons.clear')}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 dark:bg-gray-800/70 p-2 rounded-xl border border-gray-200/80 dark:border-gray-700/70 w-full sm:w-auto">
            <label htmlFor="df-target-select" className="text-xs font-bold px-1 text-gray-700 dark:text-gray-300">
              {t('convertToLabel')}
            </label>
            <select
              id="df-target-select"
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value as DataFormat)}
              className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-indigo-600 dark:text-indigo-400 font-bold text-sm rounded-lg px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="JSON">JSON</option>
              <option value="XML">XML</option>
              <option value="YAML">YAML</option>
              <option value="CSV">CSV</option>
            </select>
            <button
              type="button"
              onClick={handleConvert}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow transition-all"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('buttons.convertNow')}</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl self-end sm:self-auto w-full sm:w-auto justify-end">
            <span className="text-xs font-semibold text-gray-500 me-2 ps-2 hidden lg:inline">
              {t('layoutLabel')}
            </span>
            <button
              type="button"
              onClick={() => setLayoutMode('split')}
              aria-pressed={layoutMode === 'split'}
              title={t('buttons.splitViewTitle')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-xs transition-all ${
                layoutMode === 'split'
                  ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Columns className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('buttons.splitView')}</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('stacked')}
              aria-pressed={layoutMode === 'stacked'}
              title={t('buttons.stackedViewTitle')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-xs transition-all ${
                layoutMode === 'stacked'
                  ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Rows className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('buttons.stackedView')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <AnimatePresence>
        {statusMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            role={statusMsg.type === 'error' ? 'alert' : 'status'}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-6 font-medium text-sm shadow-md border text-start ${
              statusMsg.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}
          >
            {statusMsg.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" aria-hidden="true" />
            )}
            <span className="flex-1 font-semibold">{statusMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dual/Stacked Editor View */}
      <div className={`grid gap-6 ${layoutMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* INPUT PANE */}
        <div className="flex flex-col bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden min-h-[520px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-gray-950 border-b border-gray-800 text-gray-300 text-xs font-semibold min-h-[48px]">
            <div className="flex items-center gap-2 truncate">
              <FileCode className="w-4 h-4 text-indigo-400 flex-shrink-0" aria-hidden="true" />
              <span className="font-bold uppercase tracking-wider truncate">
                {t('inputHeader', { format })}
              </span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 font-mono text-[11px] flex-shrink-0">
              <span className="bg-gray-900 px-2 py-0.5 rounded border border-gray-800">
                {t('linesCount', { count: countLines(input), formattedCount: formatNumber(countLines(input), locale) })}
              </span>
              <span dir="ltr" className="bg-gray-900 px-2 py-0.5 rounded border border-gray-800">
                {formatFileSize(getByteSize(input), locale, 2, units)}
              </span>
            </div>
          </div>

          <div dir="ltr" className="relative flex flex-1 overflow-hidden bg-[#0e1117]">
            <div
              ref={leftLineNumbersRef}
              aria-hidden="true"
              className="w-12 py-4 select-none bg-[#0a0c10] text-gray-600 font-mono text-xs text-right pr-3 overflow-hidden leading-6"
            >
              {Array.from({ length: Math.max(countLines(input), 1) }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <textarea
              ref={inputRef}
              dir="ltr"
              aria-label={t('inputHeader', { format })}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onScroll={(e) => handleScroll(e, 'left')}
              placeholder={t('inputPlaceholder')}
              className="flex-1 p-4 bg-transparent text-gray-200 font-mono text-xs sm:text-sm leading-6 resize-none focus:outline-none placeholder-gray-600 selection:bg-indigo-900/80 overflow-auto text-left"
              spellCheck={false}
              wrap="off"
            />
          </div>

          <div className="px-4 py-2.5 bg-gray-950 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
            <span className="font-medium">{t('loadSampleLabel')}</span>
            <div className="flex items-center gap-1.5">
              {(['JSON', 'XML', 'YAML', 'CSV'] as DataFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => handleLoadSample(fmt)}
                  className={`px-2.5 py-1 rounded border transition-colors text-[11px] font-bold ${
                    format === fmt
                      ? 'bg-indigo-900/60 border-indigo-500 text-indigo-300 shadow-sm'
                      : 'bg-gray-800/80 border-gray-700 hover:bg-gray-700 text-gray-300'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* OUTPUT PANE */}
        <div className="flex flex-col bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden min-h-[520px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-gray-950 border-b border-gray-800 text-gray-300 text-xs font-semibold min-h-[48px]">
            <div className="flex items-center gap-2 truncate">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0 animate-pulse" aria-hidden="true" />
              <span className="font-bold uppercase tracking-wider text-emerald-400 truncate">
                {activeAction === 'convert'
                  ? t('convertedOutputHeader', { format: outputFormat })
                  : t('formattedOutputHeader', { format: outputFormat })}
              </span>
              <span dir="ltr" className="bg-gray-900 px-2 py-0.5 rounded border border-gray-800 text-gray-400 text-[11px] font-mono ms-1 flex-shrink-0">
                {formatFileSize(getByteSize(output), locale, 2, units)}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 ms-auto">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!output}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />}
                <span>{copied ? t('buttons.copied') : t('buttons.copyCode')}</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                disabled={!output}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('buttons.downloadFile')}</span>
              </button>
            </div>
          </div>

          <div dir="ltr" className="relative flex flex-1 overflow-hidden bg-[#0a0c12]">
            <div
              ref={rightLineNumbersRef}
              aria-hidden="true"
              className="w-12 py-4 select-none bg-[#07090d] text-gray-600 font-mono text-xs text-right pr-3 overflow-hidden leading-6"
            >
              {Array.from({ length: Math.max(countLines(output), 1) }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <textarea
              ref={outputRef}
              dir="ltr"
              aria-label={
                activeAction === 'convert'
                  ? t('convertedOutputHeader', { format: outputFormat })
                  : t('formattedOutputHeader', { format: outputFormat })
              }
              value={output}
              onScroll={(e) => handleScroll(e, 'right')}
              readOnly
              placeholder={t('outputPlaceholder')}
              className="flex-1 p-4 bg-transparent text-emerald-300 font-mono text-xs sm:text-sm leading-6 resize-none focus:outline-none placeholder-gray-600 selection:bg-emerald-900/80 overflow-auto text-left"
              spellCheck={false}
              wrap="off"
            />
          </div>

          <div className="px-4 py-2.5 bg-gray-950 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-400 font-medium">
            <span>{t('footerLocalNote')}</span>
            <span dir="ltr">{t('shortcutLabel')}</span>
          </div>
        </div>
      </div>

      {/* Feature Guide */}
      <div className="mt-14 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-200/80 dark:border-gray-800 p-6 sm:p-10 shadow-sm text-start">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <HelpCircle className="h-7 w-7 text-indigo-500 flex-shrink-0" aria-hidden="true" />
          <span>{t('guideTitle')}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
          <div className="space-y-2.5">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500" aria-hidden="true" />
              <span>{t('guidePillars.privacyTitle')}</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('guidePillars.privacyDesc')}
            </p>
          </div>
          <div className="space-y-2.5">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500" aria-hidden="true" />
              <span>{t('guidePillars.conversionTitle')}</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('guidePillars.conversionDesc')}
            </p>
          </div>
          <div className="space-y-2.5">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{t('guidePillars.validationTitle')}</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('guidePillars.validationDesc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

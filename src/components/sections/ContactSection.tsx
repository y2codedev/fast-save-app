'use client';

import React, { useState } from 'react';
import {
  Mail,
  Clock,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Send,
  HelpCircle,
  ShieldCheck,
  Bug,
  Lightbulb,
  MessageSquare,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Shield,
  Zap,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function ContactSection() {
  const t = useTranslations('ContactPage');
  const commonT = useTranslations('Common');

  const inquiryTopics = [
    { id: 'general', label: t('topics.general.label'), icon: MessageSquare, subject: t('topics.general.subject') },
    { id: 'bug', label: t('topics.bug.label'), icon: Bug, subject: t('topics.bug.subject') },
    { id: 'feature', label: t('topics.feature.label'), icon: Lightbulb, subject: t('topics.feature.subject') },
    { id: 'privacy', label: t('topics.privacy.label'), icon: ShieldCheck, subject: t('topics.privacy.subject') },
  ];

  const faqs = [
    { question: t('faqs.privacy.q'), answer: t('faqs.privacy.a') },
    { question: t('faqs.frozen.q'), answer: t('faqs.frozen.a') },
    { question: t('faqs.free.q'), answer: t('faqs.free.a') },
    { question: t('faqs.request.q'), answer: t('faqs.request.a') },
  ];

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string>('general');
  const [userMessage, setUserMessage] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedTopic = inquiryTopics.find((item) => item.id === selectedTopicId) || inquiryTopics[0];
  const supportEmail = 'support@y2code.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(supportEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(selectedTopic.subject);
    const defaultBody = `${t('mailtoGreeting')}\n\n${t('mailtoRegarding', { topic: selectedTopic.label })}\n\n${t('mailtoDetailsPrompt')}`;
    const body = encodeURIComponent(userMessage.trim() ? userMessage : defaultBody);
    return `mailto:${supportEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = () => {
    const defaultBody = `${t('mailtoGreeting')}\n\n${t('mailtoRegarding', { topic: selectedTopic.label })}`;
    const draftText = `${t('draftToLabel')}: ${supportEmail}\n${t('draftSubjectLabel')}: ${selectedTopic.subject}\n\n${userMessage || defaultBody}`;
    navigator.clipboard.writeText(draftText);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2500);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-16">
      {/* Hero Header */}
      <div className="text-center space-y-5 max-w-4xl mx-auto pt-2 sm:pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 shadow-xs">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span>{t('heroBadge')}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
          {t('title')}{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
            {t('titleHighlight')}
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
          {t('subtitle')}
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium border border-emerald-200/60 dark:border-emerald-800/40">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('pills.local')}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-200/60 dark:border-indigo-800/40">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('pills.sla')}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-medium border border-purple-200/60 dark:border-purple-800/40">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('pills.direct')}</span>
          </div>
        </div>
      </div>

      {/* 3 Key Contact Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-start">
        {/* Card 1: Email */}
        <div className="group relative bg-white dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xs hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {t('emailSupport')}
              </span>
              <h2 dir="ltr" className="text-lg font-bold text-gray-900 dark:text-white mt-1 break-all">
                {supportEmail}
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('emailDesc')}
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 dark:border-gray-700/60 flex items-center gap-2">
            <a
              href={`mailto:${supportEmail}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
            >
              <span>{t('emailBtn')}</span>
              <ExternalLink className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={t('copyEmailTitle')}
              aria-label={t('copyEmailTitle')}
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              <span className="hidden sm:inline">{copiedEmail ? commonT('copied') : commonT('copy')}</span>
            </button>
          </div>
        </div>

        {/* Card 2: Response Time */}
        <div className="group relative bg-white dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xs hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-600 transition-all duration-300 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Clock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {t('responseTime')}
              </span>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                {t('responseValue')}
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('responseDesc')}
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 dark:border-gray-700/60 flex items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block"></span>
              {t('supportStatus')}
            </span>
          </div>
        </div>

        {/* Card 3: Platform & Company */}
        <div className="group relative bg-white dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xs hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                {t('company')}
              </span>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                {t('companyName')}
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('companyDesc')}
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 dark:border-gray-700/60 flex items-center">
            <Link
              href="/file-privacy-security"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-colors"
            >
              <span>{t('viewPrivacyArch')}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Split Section: Interactive Composer & FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-start">
        {/* Start Column: Interactive Contact Composer (7 Cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-gray-200/80 dark:border-gray-700/80 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t('composerBadge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {t('composerTitle')}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t('composerSubtitle')}
            </p>
          </div>

          {/* Topic Selectors */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
              {t('inquiryTypeLabel')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {inquiryTopics.map((topic) => {
                const Icon = topic.icon;
                const isSelected = selectedTopic.id === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20 font-bold shadow-xs'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-gray-50/50 dark:bg-gray-900/40 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-1.5 ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`} aria-hidden="true" />
                    <span className="text-xs leading-tight">{topic.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Line Display */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
              {t('emailSubjectLabel')}
            </label>
            <div className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-800 dark:text-gray-200">
              {selectedTopic.subject}
            </div>
          </div>

          {/* Message Textarea */}
          <div className="space-y-1.5">
            <label htmlFor="contact-message-details" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
              {t('messageLabel')}
            </label>
            <textarea
              id="contact-message-details"
              rows={4}
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              placeholder={t('messagePlaceholder')}
              className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-hidden transition-all resize-y"
            />
          </div>

          {/* CTA Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <a
              href={getMailtoUrl()}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
            >
              <Send className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>{t('ctaBtn')}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold text-sm transition-all"
            >
              {copiedDraft ? <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              <span>{copiedDraft ? t('draftCopied') : t('copyDraft')}</span>
            </button>
          </div>

          <p className="text-xs text-center sm:text-start text-gray-500 dark:text-gray-400">
            {t('ctaTitle')} {t('privacyGuaranteeNote')}
          </p>
        </div>

        {/* End Column: Quick FAQs & Security Assurance (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* FAQ Card */}
          <div className="bg-white dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-100 dark:border-gray-700/60">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400">
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('quickAnswersTitle')}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('quickAnswersSubtitle')}</p>
              </div>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-gray-100 dark:border-gray-700/60 rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 p-4 text-start font-semibold text-xs sm:text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 flex-shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-indigo-600' : ''}`} aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="p-4 pt-0 text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-700/40 bg-gray-50/50 dark:bg-gray-900/30">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Privacy Transparency Callout */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 rounded-3xl p-6 border border-emerald-200/80 dark:border-emerald-800/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
              <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t('promiseTitle')}</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-900/80 dark:text-emerald-200/80 leading-relaxed">
              {t('promiseDesc')}
            </p>
            <div className="pt-2">
              <Link
                href="/file-privacy-security"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
              >
                <span>{t('readPrivacyLink')}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cross-Navigation Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-start">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('bannerTitle')}
          </h3>
          <p className="text-sm sm:text-base text-indigo-200 max-w-xl">
            {t('bannerDesc')}
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-indigo-900 font-extrabold text-sm sm:text-base hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
        >
          <span>{t('exploreAllTools')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

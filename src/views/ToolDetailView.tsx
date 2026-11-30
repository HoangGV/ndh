import React, { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Copy,
  Check,
  Trash2,
} from 'lucide-react';
import { TOOLS } from '../data/tools';

interface ToolDetailViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ToolDetailView: React.FC<ToolDetailViewProps> = ({ slug, onNavigate }) => {
  const tool = TOOLS.find((t) => t.slug === slug);

  // Word counter state
  const [text, setText] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  // Word counter metrics
  const cleanTrimmed = text.trim();
  const wordCount = cleanTrimmed ? cleanTrimmed.split(/\s+/).length : 0;
  const charWithSpaces = text.length;
  const charWithoutSpaces = text.replace(/\s+/g, '').length;
  const sentenceCount = cleanTrimmed
    ? (cleanTrimmed.match(/[^.!?]+[.!?]+(\s|$)/g) || []).length || 1
    : 0;
  const readingTimeMin = Math.ceil(wordCount / 200) || 1;
  const speakingTimeMin = Math.ceil(wordCount / 130) || 1;

  const copyTextToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  if (!tool) {
    return (
      <div className="max-w-lg mx-auto py-12 px-6 text-center bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          Công cụ không tồn tại
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('/tool')}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-[#4168E1] hover:bg-[#3154C4] dark:bg-[#5B7FF0] dark:hover:bg-[#7695F5] text-white transition-colors cursor-pointer"
        >
          Quay lại danh mục công cụ
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/tool')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#4168E1] dark:hover:text-[#5B7FF0] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về danh mục công cụ</span>
        </button>

        {tool.type === 'external' && (
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#4168E1] hover:bg-[#3154C4] dark:bg-[#5B7FF0] dark:hover:bg-[#7695F5] text-white transition-colors"
          >
            <span>Mở công cụ</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {/* Tool Information Header */}
      <section className="pb-5 border-b border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
        <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span className="font-medium text-[#4168E1] dark:text-[#5B7FF0]">
            {tool.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {tool.type === 'internal'
              ? 'Công cụ nội bộ Người Đồng Hành'
              : 'Công cụ trong hệ sinh thái Người Đồng Hành'}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {tool.name}
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8] max-w-3xl leading-relaxed">
          {tool.description}
        </p>
      </section>

      {/* Internal Tool: Word Counter */}
      {tool.slug === 'word-counter' && (
        <section className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Số từ', val: wordCount },
              { label: 'Ký tự (có khoảng trắng)', val: charWithSpaces },
              { label: 'Ký tự (không khoảng trắng)', val: charWithoutSpaces },
              { label: 'Số câu', val: sentenceCount },
              { label: 'Thời gian đọc', val: `~${readingTimeMin} phút` },
              { label: 'Thời gian nói', val: `~${speakingTimeMin} phút` },
            ].map((metric) => (
              <div
                key={metric.label}
                className="p-4 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl"
              >
                <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {metric.label}
                </div>
                <div className="text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] mt-1 tabular-nums">
                  {metric.val}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 sm:p-6 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                Nhập hoặc dán văn bản cần phân tích
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setText(text.toUpperCase())}
                  className="px-2.5 py-1 rounded-md border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4168E1] dark:hover:border-[#5B7FF0] transition-colors cursor-pointer"
                >
                  Chữ in hoa
                </button>
                <button
                  type="button"
                  onClick={() => setText(text.toLowerCase())}
                  className="px-2.5 py-1 rounded-md border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4168E1] dark:hover:border-[#5B7FF0] transition-colors cursor-pointer"
                >
                  Chữ thường
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const titleCase = text.replace(
                      /\w\S*/g,
                      (t) => t.charAt(0).toUpperCase() + t.substring(1).toLowerCase()
                    );
                    setText(titleCase);
                  }}
                  className="px-2.5 py-1 rounded-md border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4168E1] dark:hover:border-[#5B7FF0] transition-colors cursor-pointer"
                >
                  Viết hoa đầu từ
                </button>
                <button
                  type="button"
                  onClick={() => setText(text.replace(/\s+/g, ' ').trim())}
                  className="px-2.5 py-1 rounded-md border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4168E1] dark:hover:border-[#5B7FF0] transition-colors cursor-pointer"
                >
                  Dọn khoảng trắng
                </button>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={12}
              placeholder="Gõ hoặc dán nội dung bài viết, tiểu luận, văn bản vào đây để đếm số từ tức thì..."
              className="w-full p-4 bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#334155] rounded-lg text-sm leading-relaxed focus:border-[#4168E1] dark:focus:border-[#5B7FF0] outline-hidden resize-y transition-colors"
            />

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={copyTextToClipboard}
                disabled={!text}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#4168E1] hover:bg-[#3154C4] dark:bg-[#5B7FF0] dark:hover:bg-[#7695F5] text-white inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {copiedText ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedText ? 'Đã sao chép' : 'Sao chép'}</span>
              </button>

              <button
                type="button"
                onClick={() => setText('')}
                disabled={!text}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4168E1] dark:hover:border-[#5B7FF0] inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Xóa hết</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

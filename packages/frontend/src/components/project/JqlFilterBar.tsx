import React, { useState } from 'react';
import { IIssueFilter } from '@pro-platform/common';
import { Input } from '../common/Input';

interface JqlFilterBarProps {
  onFilter: (filter: IIssueFilter) => void;
}

export const JqlFilterBar: React.FC<JqlFilterBarProps> = ({ onFilter }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Parse JQL query and convert to IIssueFilter
    // For now, just parse basic queries like "status:todo,in-progress"
    const filter: IIssueFilter = {};
    onFilter(filter);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        type="text"
        placeholder='Enter JQL query (e.g., "status:todo priority:high")'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
      >
        Filter
      </button>
    </form>
  );
};

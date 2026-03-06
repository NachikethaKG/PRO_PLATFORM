import React from 'react';
import { IIssue } from '@pro-platform/common';
import { TicketCard } from './TicketCard';

interface BoardColumnProps {
  title: string;
  issues: IIssue[];
  onCardClick: (issue: IIssue) => void;
}

export const BoardColumn: React.FC<BoardColumnProps> = ({ title, issues, onCardClick }) => {
  return (
    <div className="flex-1 bg-gray-100 rounded-lg p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
      <h2 className="font-semibold text-gray-900 mb-4">{title}</h2>
      <div className="space-y-3">
        {issues.map((issue) => (
          <TicketCard key={issue.id} issue={issue} onClick={() => onCardClick(issue)} />
        ))}
      </div>
    </div>
  );
};

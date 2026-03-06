import React from 'react';
import { IIssue, IssuePriority, IssueStatus } from '@pro-platform/common';

interface TicketCardProps {
  issue: IIssue;
  onClick?: () => void;
}

const priorityColors: Record<IssuePriority, string> = {
  lowest: 'bg-blue-100 text-blue-800',
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  highest: 'bg-red-100 text-red-800',
};

const statusColors: Record<IssueStatus, string> = {
  backlog: 'bg-gray-100 text-gray-800',
  todo: 'bg-blue-100 text-blue-800',
  'in-progress': 'bg-purple-100 text-purple-800',
  'in-review': 'bg-indigo-100 text-indigo-800',
  done: 'bg-green-100 text-green-800',
};

export const TicketCard: React.FC<TicketCardProps> = ({ issue, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900">{issue.key}</h3>
        <span className={`px-2 py-1 text-xs font-medium rounded ${priorityColors[issue.priority]}`}>
          {issue.priority}
        </span>
      </div>
      <p className="text-gray-700 mb-3">{issue.title}</p>
      <div className="flex justify-between items-center">
        <span className={`px-2 py-1 text-xs font-medium rounded ${statusColors[issue.status]}`}>
          {issue.status}
        </span>
        {issue.assignee && <span className="text-sm text-gray-600">{issue.assignee.firstName}</span>}
      </div>
    </div>
  );
};

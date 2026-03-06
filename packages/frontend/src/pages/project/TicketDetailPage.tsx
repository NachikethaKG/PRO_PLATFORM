import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { apiClient } from '../../api/axios-client';
import { IIssue, IComment } from '@pro-platform/common';

export const TicketDetailPage: React.FC = () => {
  const { projectId, issueId } = useParams<{ projectId: string; issueId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [issue, setIssue] = useState<IIssue | null>(null);
  const [comments, setComments] = useState<IComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (issueId) {
      fetchIssue();
    }
  }, [issueId]);

  const fetchIssue = async () => {
    try {
      const response = await apiClient.get(`/issues/${issueId}`);
      setIssue(response.data);
      setComments(response.data.comments || []);
    } catch (err: any) {
      setError('Failed to load issue');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!issueId) return;
    try {
      const response = await apiClient.post(`/issues/${issueId}/status`, { status: newStatus });
      setIssue(response.data);
    } catch (err: any) {
      setError('Failed to update status');
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueId || !newComment.trim()) return;

    try {
      const response = await apiClient.post(`/issues/${issueId}/comments`, { content: newComment });
      setComments([...comments, response.data]);
      setNewComment('');
    } catch (err: any) {
      setError('Failed to add comment');
    }
  };

  if (isLoading) return <div className="p-6 text-gray-500">Loading issue...</div>;
  if (!issue) return <div className="p-6 text-red-500">Issue not found</div>;

  const priorityColors: { [key: string]: string } = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800',
  };

  const statusColors: { [key: string]: string } = {
    todo: 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    'in-review': 'bg-purple-100 text-purple-800',
    done: 'bg-green-100 text-green-800',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-4">
          <Button variant="secondary" onClick={() => navigate(`/projects/${projectId}/board`)}>
            &larr; Back to Board
          </Button>
        </div>
        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-sm font-mono text-gray-500">{issue.key}</span>
              <h1 className="text-3xl font-bold mt-2">{issue.title}</h1>
            </div>
            <div className="flex gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[issue.priority] || 'bg-gray-100'}`}>
                {issue.priority}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[issue.status] || 'bg-gray-100'}`}>
                {issue.status}
              </span>
            </div>
          </div>

          <p className="text-gray-600 mb-6">{issue.description}</p>

          <div className="grid grid-cols-2 gap-4 py-4 border-t border-b">
            <div>
              <label className="block text-sm font-medium text-gray-600">Status</label>
              <select
                value={issue.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="mt-1 px-3 py-2 border rounded w-full"
              >
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="in-review">In Review</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">Type</label>
              <div className="mt-1 px-3 py-2 bg-gray-50 rounded text-capitalize">{issue.type}</div>
            </div>
          </div>

          {issue.assignee && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-600">Assigned to</label>
              <div className="mt-1 px-3 py-2 bg-gray-50 rounded">{issue.assignee.email}</div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Comments</h2>

          <form onSubmit={handleAddComment} className="mb-6">
            <Input
              label="Add comment"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Type your comment..."
            />
            <div className="flex justify-end gap-2 mt-3">
              <Button variant="secondary" onClick={() => setNewComment('')}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={!newComment.trim()}>
                Comment
              </Button>
            </div>
          </form>

          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-gray-500 text-center py-6">No comments yet</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="p-4 bg-gray-50 rounded">
                  <div className="flex justify-between mb-2">
                    <strong className="text-sm">{comment.author?.email || 'Unknown'}</strong>
                    <span className="text-xs text-gray-500">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

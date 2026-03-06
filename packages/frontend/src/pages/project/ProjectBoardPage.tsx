import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { JqlFilterBar } from '../../components/project/JqlFilterBar';
import { BoardColumn } from '../../components/project/BoardColumn';
import { apiClient } from '../../api/axios-client';
import { IIssue } from '@pro-platform/common';

export const ProjectBoardPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [issues, setIssues] = useState<IIssue[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'task',
    priority: 'medium',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchIssues();
  }, [projectId]);

  const fetchIssues = async () => {
    if (!projectId) return;
    try {
      const response = await apiClient.get(`/issues/project/${projectId}`);
      setIssues(response.data);
    } catch (err: any) {
      setError('Failed to load issues');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId) return;

    try {
      const response = await apiClient.post(`/issues/project/${projectId}`, formData);
      setIssues([...issues, response.data]);
      setIsCreateModalOpen(false);
      setFormData({ title: '', description: '', type: 'task', priority: 'medium' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create issue');
    }
  };

  const handleCardClick = (issue: IIssue) => {
    navigate(`/projects/${projectId}/issues/${issue.id}`);
  };

  const todoIssues = issues.filter((i) => i.status === 'todo');
  const inProgressIssues = issues.filter((i) => i.status === 'in-progress');
  const inReviewIssues = issues.filter((i) => i.status === 'in-review');
  const doneIssues = issues.filter((i) => i.status === 'done');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Project Board</h1>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigate(`/projects/${projectId}/settings`)}>
              Settings
            </Button>
            <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
              + Create Issue
            </Button>
          </div>
        </div>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

        <JqlFilterBar onFilter={() => {}} />

        {isLoading ? (
          <div className="text-gray-500">Loading issues...</div>
        ) : (
          <div className="flex gap-4 overflow-x-auto mt-6">
            <BoardColumn title="Todo" issues={todoIssues} onCardClick={handleCardClick} />
            <BoardColumn title="In Progress" issues={inProgressIssues} onCardClick={handleCardClick} />
            <BoardColumn title="In Review" issues={inReviewIssues} onCardClick={handleCardClick} />
            <BoardColumn title="Done" issues={doneIssues} onCardClick={handleCardClick} />
          </div>
        )}
      </div>

      {isCreateModalOpen && (
        <Modal isOpen={isCreateModalOpen} title="Create New Issue" onClose={() => setIsCreateModalOpen(false)}>
          <form onSubmit={handleCreateIssue} className="space-y-4">
            <Input
              label="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Issue title"
              required
            />
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="task">Task</option>
                  <option value="bug">Bug</option>
                  <option value="feature">Feature</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            <Input
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Issue description"
            />
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Create Issue
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

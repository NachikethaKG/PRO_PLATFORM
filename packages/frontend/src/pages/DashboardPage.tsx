import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { apiClient } from '../api/axios-client';
import { IProject } from '@pro-platform/common';

export const DashboardPage: React.FC = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', key: '', description: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await apiClient.get('/projects');
      setProjects(response.data);
    } catch (err: any) {
      setError('Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await apiClient.post('/projects', formData);
      setProjects([...projects, response.data]);
      setIsCreateModalOpen(false);
      setFormData({ name: '', key: '', description: '' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create project');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Projects</h1>
          <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
            + New Project
          </Button>
        </div>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

        {isLoading ? (
          <div className="text-gray-500">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No projects yet</p>
            <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
              Create your first project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}/board`}
                className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer block no-underline text-inherit"
              >
                <h2 className="text-xl font-bold mb-2">{project.name}</h2>
                <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">{project.key}</span>
                  <span className="text-xs text-gray-500">Click to open</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {isCreateModalOpen && (
        <Modal isOpen={isCreateModalOpen} title="Create New Project" onClose={() => setIsCreateModalOpen(false)}>
          <form onSubmit={handleCreateProject} className="space-y-4">
            <Input
              label="Project Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="My Awesome Project"
              required
            />
            <Input
              label="Project Key"
              value={formData.key}
              onChange={(e) => setFormData({ ...formData, key: e.target.value })}
              placeholder="MAP"
              required
            />
            <Input
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What is this project about?"
            />
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Create Project
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { apiClient } from '../../api/axios-client';
import { IProject } from '@pro-platform/common';

export const ProjectSettingsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState<IProject | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('developer');
  const [addMemberError, setAddMemberError] = useState('');

  const fetchProject = () => {
    if (projectId) {
      apiClient.get(`/projects/${projectId}`)
        .then(res => setProject(res.data))
        .catch(err => console.error(err))
        .finally(() => setIsLoading(false));
    }
  };

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddMemberError('');
    try {
      await apiClient.post(`/projects/${projectId}/members`, { email: newMemberEmail, role: newMemberRole });
      setIsAddMemberModalOpen(false);
      setNewMemberEmail('');
      setNewMemberRole('developer');
      fetchProject(); // Refresh list
    } catch (err: any) {
      setAddMemberError(err.response?.data?.message || 'Failed to add member');
    }
  };

  const handleUpdateRole = async (userId: string, newRole: string) => {
    try {
      await apiClient.put(`/projects/${projectId}/members/${userId}`, { role: newRole });
      fetchProject();
    } catch (err) {
      console.error('Failed to update role', err);
    }
  };

  const handleRemoveMember = async (userId: string) => {
    if (!window.confirm('Are you sure you want to remove this member?')) return;
    try {
      await apiClient.delete(`/projects/${projectId}/members/${userId}`);
      fetchProject();
    } catch (err) {
      console.error('Failed to remove member', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Project Settings</h1>
          <Button variant="secondary" onClick={() => navigate(`/projects/${projectId}/board`)}>
            Back to Board
          </Button>
        </div>
        
        {isLoading ? (
          <div>Loading...</div>
        ) : project ? (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">General Settings</h2>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Project Name</label>
                  <div className="mt-1 p-2 bg-gray-50 rounded border">{project.name}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Key</label>
                  <div className="mt-1 p-2 bg-gray-50 rounded border">{project.key}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <div className="mt-1 p-2 bg-gray-50 rounded border">{project.description || 'No description'}</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Team Members</h2>
                <Button variant="primary" size="sm" onClick={() => setIsAddMemberModalOpen(true)}>
                  + Add Member
                </Button>
              </div>
              <div className="space-y-4">
                {project.members && project.members.length > 0 ? (
                  project.members.map(member => (
                    <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                          {member.firstName?.[0] || member.email[0].toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium">{member.firstName} {member.lastName}</div>
                          <div className="text-sm text-gray-500">{member.email}</div>
                          {member.lastLogin && (
                            <div className="text-xs text-gray-400">
                              Last login: {new Date(member.lastLogin).toLocaleDateString()} {new Date(member.lastLogin).toLocaleTimeString()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={member.role}
                          onChange={(e) => handleUpdateRole(member.id, e.target.value)}
                          className="text-sm border rounded px-2 py-1"
                        >
                          <option value="admin">Admin</option>
                          <option value="lead">Lead</option>
                          <option value="developer">Developer</option>
                          <option value="viewer">Viewer</option>
                        </select>
                        <button 
                          onClick={() => handleRemoveMember(member.id)}
                          className="text-red-600 hover:text-red-800 text-sm px-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No members found.</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div>Project not found</div>
        )}
      </div>

      {isAddMemberModalOpen && (
        <Modal isOpen={isAddMemberModalOpen} title="Add Team Member" onClose={() => setIsAddMemberModalOpen(false)}>
          <form onSubmit={handleAddMember} className="space-y-4">
            <Input
              label="User Email"
              type="email"
              value={newMemberEmail}
              onChange={(e) => setNewMemberEmail(e.target.value)}
              placeholder="colleague@example.com"
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select
                value={newMemberRole}
                onChange={(e) => setNewMemberRole(e.target.value)}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="admin">Admin</option>
                <option value="lead">Lead</option>
                <option value="developer">Developer</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
            {addMemberError && <div className="text-red-600 text-sm">{addMemberError}</div>}
            <div className="flex justify-end gap-2">
              <Button variant="secondary" type="button" onClick={() => setIsAddMemberModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Add Member
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

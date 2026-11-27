import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  AccessLevel,
  ActivityGraphData,
  PortfolioProjectData,
  ProfileData,
} from '../types/dashboard';
import { validateContractInput, validateInviteEmail } from '../utils/calendar';

interface InviteModalProps {
  open: boolean;
  onClose: () => void;
  onInvite: (email: string, role: AccessLevel) => void;
}

export function InviteModal({ open, onClose, onInvite }: InviteModalProps) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<AccessLevel>('Limited access');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setEmail('');
      setRole('Limited access');
      setError(null);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = validateInviteEmail(email);
    if (err) {
      setError(err);
      return;
    }
    onInvite(email.trim(), role);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D2338]/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-modal-title"
    >
      <div className="bg-white rounded-[24px] w-full max-w-md p-6 shadow-[0_24px_60px_rgba(29,35,56,0.2)]">
        <div className="flex items-center justify-between mb-4">
          <h2 id="invite-modal-title" className="text-[18px] font-bold text-[#1D2338]">
            Invite Collaborator
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss invite dialog"
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#787C8C] hover:bg-[#F5F6FA] hover:text-[#1D2338] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="invite-email" className="text-[12.5px] font-semibold text-[#1D2338]">
              Email Address
            </label>
            <input
              id="invite-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="colleague@studio.com"
              className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="invite-role" className="text-[12.5px] font-semibold text-[#1D2338]">
              Permission Level
            </label>
            <select
              id="invite-role"
              value={role}
              onChange={(e) => setRole(e.target.value as AccessLevel)}
              className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] bg-white focus:outline-none focus:border-[#6957D8]"
            >
              <option value="Limited access">Limited access</option>
              <option value="Full access">Full access</option>
              <option value="View only">View only</option>
            </select>
          </div>

          {error && (
            <p role="alert" className="text-[12px] font-medium text-[#DC2626]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-[13px] font-semibold text-[#5A5E6E] hover:bg-[#F5F6FA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-[13px] font-semibold bg-[#FFBD24] hover:bg-[#F5B014] text-[#1D2338] cursor-pointer"
            >
              Send Invite
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface AddContractModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string, role: string) => void;
}

export function AddContractModal({
  open,
  onClose,
  onAdd,
}: AddContractModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Product Designer');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName('');
      setRole('Product Designer');
      setError(null);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = validateContractInput(name, role);
    if (err) {
      setError(err);
      return;
    }
    onAdd(name.trim(), role.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D2338]/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-contract-title"
    >
      <div className="bg-white rounded-[24px] w-full max-w-md p-6 shadow-[0_24px_60px_rgba(29,35,56,0.2)]">
        <div className="flex items-center justify-between mb-4">
          <h2 id="add-contract-title" className="text-[18px] font-bold text-[#1D2338]">
            Add Contract
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss contract dialog"
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#787C8C] hover:bg-[#F5F6FA] hover:text-[#1D2338] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contract-name" className="text-[12.5px] font-semibold text-[#1D2338]">
              Contractor Name
            </label>
            <input
              id="contract-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g. Cameron Williamson"
              className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contract-role" className="text-[12.5px] font-semibold text-[#1D2338]">
              Role
            </label>
            <input
              id="contract-role"
              type="text"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Product Designer"
              className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
            />
          </div>

          {error && (
            <p role="alert" className="text-[12px] font-medium text-[#DC2626]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-[13px] font-semibold text-[#5A5E6E] hover:bg-[#F5F6FA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-[13px] font-semibold bg-[#FFBD24] hover:bg-[#F5B014] text-[#1D2338] cursor-pointer"
            >
              Save Contract
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export type EditTarget =
  | { kind: 'title'; value: string }
  | { kind: 'portfolio'; value: PortfolioProjectData }
  | { kind: 'profile'; value: ProfileData }
  | { kind: 'activity'; value: ActivityGraphData }
  | null;

interface EditModalProps {
  target: EditTarget;
  onClose: () => void;
  onSaveTitle: (title: string) => void;
  onSavePortfolio: (project: PortfolioProjectData) => void;
  onSaveProfile: (profile: ProfileData) => void;
  onSaveActivity: (activity: ActivityGraphData) => void;
}

export function EditModal({
  target,
  onClose,
  onSaveTitle,
  onSavePortfolio,
  onSaveProfile,
  onSaveActivity,
}: EditModalProps) {
  const [titleInput, setTitleInput] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projectTag, setProjectTag] = useState('');
  const [profileName, setProfileName] = useState('');
  const [profileRole, setProfileRole] = useState('');
  const [profileCompletion, setProfileCompletion] = useState(75);
  const [centerValue, setCenterValue] = useState('50M');
  const [rateText, setRateText] = useState('60/hour');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    if (!target) return;
    if (target.kind === 'title') {
      setTitleInput(target.value);
    } else if (target.kind === 'portfolio') {
      setProjectTitle(target.value.title);
      setProjectTag(target.value.tag);
    } else if (target.kind === 'profile') {
      setProfileName(target.value.name);
      setProfileRole(target.value.role);
      setProfileCompletion(target.value.completion);
    } else if (target.kind === 'activity') {
      setCenterValue(target.value.centerValue);
      setRateText(target.value.rateText);
    }
  }, [target]);

  if (!target) return null;

  const headingMap = {
    title: 'Edit Dashboard Title',
    portfolio: 'Edit Portfolio Project',
    profile: 'Edit Profile',
    activity: 'Edit Activity Graph',
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (target.kind === 'title') {
      if (!titleInput.trim()) {
        setError('Title cannot be empty.');
        return;
      }
      onSaveTitle(titleInput.trim());
    } else if (target.kind === 'portfolio') {
      if (!projectTitle.trim()) {
        setError('Project title cannot be empty.');
        return;
      }
      onSavePortfolio({
        ...target.value,
        title: projectTitle.trim(),
        tag: projectTag.trim() || '#webappdesign',
      });
    } else if (target.kind === 'profile') {
      if (!profileName.trim() || !profileRole.trim()) {
        setError('Name and role are required.');
        return;
      }
      onSaveProfile({
        ...target.value,
        name: profileName.trim(),
        role: profileRole.trim(),
        completion: Math.max(0, Math.min(100, Number(profileCompletion) || 0)),
      });
    } else if (target.kind === 'activity') {
      if (!centerValue.trim() || !rateText.trim()) {
        setError('Metric fields are required.');
        return;
      }
      onSaveActivity({
        ...target.value,
        centerValue: centerValue.trim(),
        rateText: rateText.trim(),
      });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D2338]/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
    >
      <div className="bg-white rounded-[24px] w-full max-w-md p-6 shadow-[0_24px_60px_rgba(29,35,56,0.2)]">
        <div className="flex items-center justify-between mb-4">
          <h2 id="edit-modal-title" className="text-[18px] font-bold text-[#1D2338]">
            {headingMap[target.kind]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit dialog"
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#787C8C] hover:bg-[#F5F6FA] hover:text-[#1D2338] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          {target.kind === 'title' && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-title-input" className="text-[12.5px] font-semibold text-[#1D2338]">
                Workspace Title
              </label>
              <input
                id="edit-title-input"
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
              />
            </div>
          )}

          {target.kind === 'portfolio' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-project-title" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Project Title
                </label>
                <input
                  id="edit-project-title"
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-project-tag" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Tag
                </label>
                <input
                  id="edit-project-tag"
                  type="text"
                  value={projectTag}
                  onChange={(e) => setProjectTag(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
            </>
          )}

          {target.kind === 'profile' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-profile-name" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Full Name
                </label>
                <input
                  id="edit-profile-name"
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-profile-role" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Role
                </label>
                <input
                  id="edit-profile-role"
                  type="text"
                  value={profileRole}
                  onChange={(e) => setProfileRole(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-profile-pct" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Completion (%)
                </label>
                <input
                  id="edit-profile-pct"
                  type="number"
                  min={0}
                  max={100}
                  value={profileCompletion}
                  onChange={(e) => setProfileCompletion(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
            </>
          )}

          {target.kind === 'activity' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-activity-center" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Total Metric
                </label>
                <input
                  id="edit-activity-center"
                  type="text"
                  value={centerValue}
                  onChange={(e) => setCenterValue(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-activity-rate" className="text-[12.5px] font-semibold text-[#1D2338]">
                  Rate Label
                </label>
                <input
                  id="edit-activity-rate"
                  type="text"
                  value={rateText}
                  onChange={(e) => setRateText(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1D2338] focus:outline-none focus:border-[#6957D8]"
                />
              </div>
            </>
          )}

          {error && (
            <p role="alert" className="text-[12px] font-medium text-[#DC2626]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-[13px] font-semibold text-[#5A5E6E] hover:bg-[#F5F6FA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-[13px] font-semibold bg-[#FFBD24] hover:bg-[#F5B014] text-[#1D2338] cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

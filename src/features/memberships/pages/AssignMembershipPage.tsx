import { useState, useCallback, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { FormField } from '@/components/FormField';
import {
  MembershipAssignmentSection,
  type SelectedMembership,
} from '@/components/MembershipAssignmentSection';
import { useSearchUsers } from '@/features/users/hooks/useSearchUsers';
import { useUserMemberships } from '@/features/memberships/hooks/useUserMemberships';
import { membershipKeys, membershipsApi } from '@/api/memberships.api';

import type { MembershipRoleType } from '@/types/user.types';

const REDIRECT_DELAY_MS = 1200;

export function AssignMembershipPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<{ id: string; username: string } | null>(null);
  const { data: usersData, isLoading: usersLoading } = useSearchUsers(userSearchQuery);

  const [selectedMemberships, setSelectedMemberships] = useState<SelectedMembership[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { data: userMembershipsData } = useUserMemberships(selectedUser?.id ?? null);

  // Pre-select existing memberships when data loads
  useEffect(() => {
    if (!userMembershipsData?.items || !selectedUser) return;
    const existing: SelectedMembership[] = userMembershipsData.items.map((m) => ({
      organizationId: m.organizationId,
      organizationName: m.organizationName,
      organizationCode: m.organizationCode,
      organizationType: m.organizationType,
      role: m.role as MembershipRoleType,
    }));
    setSelectedMemberships(existing);
  }, [userMembershipsData?.items, selectedUser]);

  const handleSelectUser = useCallback((user: { id: string; username: string }) => {
    setSelectedUser(user);
    setUserSearchQuery('');
    setSelectedMemberships([]);
    setSubmitError(null);
    setSubmitSuccess(false);
  }, []);

  const handleClearUser = useCallback(() => {
    setSelectedUser(null);
    setSelectedMemberships([]);
    setSubmitError(null);
    setSubmitSuccess(false);
  }, []);

  const handleMembershipsChange = useCallback((memberships: SelectedMembership[]) => {
    setSelectedMemberships(memberships);
    setSubmitError(null);
    setSubmitSuccess(false);
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setUserSearchQuery(e.target.value);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!selectedUser) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const memberships = selectedMemberships.map((s) => ({
        organizationId: s.organizationId,
        role: s.role,
        status: 'ACTIVE',
      }));
      await membershipsApi.replaceUserMemberships(selectedUser.id, { memberships });
      await queryClient.invalidateQueries({ queryKey: membershipKeys.userMemberships(selectedUser.id) });
      setSubmitSuccess(true);
      setTimeout(() => navigate({ to: '/' }), REDIRECT_DELAY_MS);
    } catch {
      setSubmitError('Failed to save memberships. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [selectedUser, selectedMemberships, navigate, queryClient]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Memberships"
        description="Assign, modify, or remove a user's organization memberships"
        backLink={
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        }
      />

      <div className="mx-auto max-w-2xl space-y-6">
        <UserSearchCard
          selectedUser={selectedUser}
          userSearchQuery={userSearchQuery}
          usersData={usersData}
          usersLoading={usersLoading}
          onSearchChange={handleSearchChange}
          onSelectUser={handleSelectUser}
          onClearUser={handleClearUser}
        />

        {selectedUser && (
          <>
            <MembershipAssignmentSection
              selected={selectedMemberships}
              onChange={handleMembershipsChange}
              title="Manage Memberships"
            />

            {submitError && <p className="text-sm text-destructive">{submitError}</p>}
            {submitSuccess && (
              <p className="text-sm text-green-600 dark:text-green-400">
                Memberships saved successfully! Redirecting...
              </p>
            )}

            <div className="flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => navigate({ to: '/' })}>
                Cancel
              </Button>
              <Button type="button" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Memberships'
                )}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────────────────── */

interface UserSearchCardProps {
  selectedUser: { id: string; username: string } | null;
  userSearchQuery: string;
  usersData: ReturnType<typeof useSearchUsers>['data'];
  usersLoading: boolean;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectUser: (user: { id: string; username: string }) => void;
  onClearUser: () => void;
}

function UserSearchCard({
  selectedUser,
  userSearchQuery,
  usersData,
  usersLoading,
  onSearchChange,
  onSelectUser,
  onClearUser,
}: UserSearchCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Select User</CardTitle>
      </CardHeader>
      <CardContent>
        <FormField label="Username" htmlFor="userSearch" required>
          <div className="relative">
            {selectedUser ? (
              <SelectedUserDisplay username={selectedUser.username} onClear={onClearUser} />
            ) : (
              <UserSearchInput
                query={userSearchQuery}
                results={usersData}
                isLoading={usersLoading}
                onChange={onSearchChange}
                onSelect={onSelectUser}
              />
            )}
          </div>
        </FormField>
      </CardContent>
    </Card>
  );
}

interface SelectedUserDisplayProps {
  username: string;
  onClear: () => void;
}

function SelectedUserDisplay({ username, onClear }: SelectedUserDisplayProps) {
  return (
    <div className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm">
      <span className="font-medium">{username}</span>
      <button
        type="button"
        onClick={onClear}
        className="rounded p-0.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Clear selected user"
      >
        <span aria-hidden>✕</span>
      </button>
    </div>
  );
}

interface UserSearchInputProps {
  query: string;
  results: ReturnType<typeof useSearchUsers>['data'];
  isLoading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelect: (user: { id: string; username: string }) => void;
}

function UserSearchInput({ query, results, isLoading, onChange, onSelect }: UserSearchInputProps) {
  return (
    <>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="userSearch"
          type="text"
          placeholder="Type at least 3 characters to search..."
          value={query}
          onChange={onChange}
          className="pl-9"
        />
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>
      {results && results.items.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-md border bg-popover shadow-md">
          {results.items.map((user) => (
            <li key={user.id}>
              <button
                type="button"
                onClick={() => onSelect(user)}
                className="w-full px-3 py-2 text-left text-sm hover:bg-accent"
              >
                {user.username}
              </button>
            </li>
          ))}
        </ul>
      )}
      {results && results.items.length === 0 && query.length >= 3 && (
        <p className="mt-1 text-xs text-muted-foreground">No users found</p>
      )}
    </>
  );
}

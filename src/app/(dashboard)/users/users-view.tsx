"use client";

import { BanIcon, CircleCheckIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { type Column, DataTable } from "@/components/data/data-table";
import { PageHeader } from "@/components/data/page-header";
import { PaginationBar } from "@/components/data/pagination-bar";
import { RowActions } from "@/components/data/row-actions";
import { SearchField } from "@/components/data/search-field";
import { SelectMenu } from "@/components/data/select-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { roleStore } from "@/data/roles";
import { type User, type UserStatus, userStore } from "@/data/users";
import { useSession } from "@/hooks/use-session";
import { useStore } from "@/hooks/use-store";
import { formatDate, initials } from "@/lib/format";
import { nextSort, paginate, sortRows, type SortState } from "@/lib/table";
import { UserDialog } from "./user-dialog";

const PAGE_SIZE = 8;

const STATUS_BADGE: Record<UserStatus, "success" | "info" | "destructive"> = {
  Active: "success",
  Invited: "info",
  Suspended: "destructive",
};

export function UsersView() {
  const users = useStore(userStore);
  const roles = useStore(roleStore);
  const { user: me } = useSession();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState<SortState | null>({ key: "name", order: "asc" });
  const [page, setPage] = useState(1);
  // null: closed. "new": inviting. A user: editing that user.
  const [editing, setEditing] = useState<User | "new" | null>(null);
  const [deleting, setDeleting] = useState<User | null>(null);

  const query = search.trim().toLowerCase();
  const found = users.filter(
    (user) =>
      (role === "all" || user.role === role) &&
      (status === "All" || user.status === status) &&
      (!query || `${user.name} ${user.email}`.toLowerCase().includes(query)),
  );
  const current = paginate(sortRows(found, sort), page, PAGE_SIZE);
  const isMe = (user: User) => user.email === me?.email || user.id === "u-1";

  // A new filter starts from the first page.
  const filter = (apply: () => void) => {
    apply();
    setPage(1);
  };

  function setSuspended(user: User) {
    const next: UserStatus = user.status === "Suspended" ? "Active" : "Suspended";
    userStore.update(user.id, { status: next });
    toast.add({
      title: `${user.name} ${next === "Active" ? "reactivated" : "suspended"}`,
      type: "success",
    });
  }

  const columns: Column<User>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      mobileTitle: true,
      cell: (user) => (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
      ),
    },
    { key: "role", header: "Role", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      cell: (user) => <Badge variant={STATUS_BADGE[user.status]}>{user.status}</Badge>,
    },
    {
      key: "lastActive",
      header: "Last active",
      sortable: true,
      cell: (user) => (user.lastActive ? formatDate(user.lastActive) : "Never"),
    },
    {
      key: "actions",
      header: "",
      cell: (user) => (
        <RowActions
          label={`Actions for ${user.name}`}
          actions={[
            { label: "Edit", icon: PencilIcon, onSelect: () => setEditing(user) },
            {
              label: user.status === "Suspended" ? "Reactivate" : "Suspend",
              icon: user.status === "Suspended" ? CircleCheckIcon : BanIcon,
              onSelect: () => setSuspended(user),
              disabled: isMe(user),
            },
            {
              label: "Delete",
              icon: Trash2Icon,
              onSelect: () => setDeleting(user),
              destructive: true,
              disabled: isMe(user),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Users"
        description="Who can sign in, and what they can do"
        actions={
          <Button onClick={() => setEditing("new")}>
            <PlusIcon data-icon="inline-start" />
            Invite user
          </Button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchField
          value={search}
          onChange={(value) => filter(() => setSearch(value))}
          placeholder="Search by name or email"
        />
        <SelectMenu
          label="Filter by role"
          value={role}
          onChange={(value) => filter(() => setRole(value))}
          options={[
            { value: "all", label: "All roles" },
            ...roles.map((entry) => ({ value: entry.name, label: entry.name })),
          ]}
          className="w-full lg:w-48"
        />
        <ToggleGroup
          aria-label="Filter by status"
          variant="outline"
          value={[status]}
          // One choice stays selected: pressing it again does nothing.
          onValueChange={(value) => value[0] && filter(() => setStatus(value[0]!))}
          className="flex-wrap"
        >
          {["All", "Active", "Invited", "Suspended"].map((entry) => (
            <ToggleGroupItem key={entry} value={entry}>
              {entry}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <DataTable
        caption="Users"
        columns={columns}
        rows={current.rows}
        getRowId={(user) => user.id}
        sort={sort}
        onSort={(key) => setSort((previous) => nextSort(previous, key))}
        emptyTitle="No users match"
        emptyDescription="Try another search or filter."
      />
      <PaginationBar
        page={current.page}
        pageSize={PAGE_SIZE}
        total={found.length}
        onPageChange={setPage}
      />

      {editing && (
        <UserDialog user={editing === "new" ? null : editing} onClose={() => setEditing(null)} />
      )}
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete ${deleting?.name}?`}
        description="They will no longer be able to sign in. This cannot be undone."
        confirmLabel="Delete user"
        tone="destructive"
        onConfirm={() => {
          if (!deleting) return;
          userStore.remove(deleting.id);
          toast.add({ title: `${deleting.name} deleted`, type: "success" });
          setDeleting(null);
        }}
      />
    </>
  );
}

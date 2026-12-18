"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { ACTIONS, permission, RESOURCES, type Role, roleStore } from "@/data/roles";

/** Resources down the side, actions across the top. Changes apply on Save. */
export function PermissionGrid({ role }: { role: Role }) {
  const [picked, setPicked] = useState(() => new Set(role.permissions));
  const changed =
    picked.size !== role.permissions.length || role.permissions.some((entry) => !picked.has(entry));

  function set(entry: string, on: boolean) {
    setPicked((current) => {
      const next = new Set(current);
      if (on) next.add(entry);
      else next.delete(entry);
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead scope="col">Resource</TableHead>
              {ACTIONS.map((action) => (
                <TableHead key={action} scope="col" className="text-center capitalize">
                  {action}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {RESOURCES.map((resource) => (
              <TableRow key={resource}>
                <TableHead scope="row" className="font-medium text-foreground">
                  {resource}
                </TableHead>
                {ACTIONS.map((action) => {
                  const entry = permission(resource, action);
                  return (
                    <TableCell key={action} className="text-center">
                      <Checkbox
                        aria-label={`${action} ${resource}`}
                        checked={picked.has(entry)}
                        disabled={role.locked}
                        onCheckedChange={(on) => set(entry, on)}
                      />
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {!role.locked && (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            disabled={!changed}
            onClick={() => setPicked(new Set(role.permissions))}
          >
            Undo changes
          </Button>
          <Button
            disabled={!changed}
            onClick={() => {
              roleStore.update(role.id, { permissions: [...picked] });
              toast.add({ title: `${role.name} permissions saved`, type: "success" });
            }}
          >
            Save changes
          </Button>
        </div>
      )}
    </div>
  );
}

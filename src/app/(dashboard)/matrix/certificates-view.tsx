"use client";

import { SearchXIcon } from "lucide-react";
import { useState } from "react";
import { MatrixTable } from "@/components/data/matrix-table";
import { PageHeader } from "@/components/data/page-header";
import { SearchField } from "@/components/data/search-field";
import { StatusFilter } from "@/components/data/status-filter";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { certificateStore, people, requirements } from "@/data/certificates";
import { DEMO_TODAY } from "@/data/demo";
import { useStore } from "@/hooks/use-store";
import { certificateStatus } from "@/lib/certificates";
import { formatDate } from "@/lib/format";
import {
  cellKey,
  filterByStatus,
  filterMatrix,
  type MatrixPerson,
  type MatrixRequirement,
  type StatusFilterValue,
} from "@/lib/matrix";
import { CertificateDialog } from "./certificate-dialog";

export function CertificatesView() {
  const certificates = useStore(certificateStore);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StatusFilterValue | null>(null);
  const [editing, setEditing] = useState<{
    person: MatrixPerson;
    requirement: MatrixRequirement;
  } | null>(null);

  const cells = new Map(
    certificates.map((certificate) => [
      certificate.id,
      {
        status: certificateStatus(certificate, DEMO_TODAY),
        note: certificate.expires ? formatDate(certificate.expires) : undefined,
      },
    ]),
  );
  const searched = filterMatrix(people, requirements, search);
  const shown = filterByStatus(searched.people, searched.requirements, cells, filter);

  return (
    <>
      <PageHeader
        title="Certificates"
        description="Who holds what, and when it runs out. Pick a cell to change it."
      />

      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Search people or requirements"
        />
        <StatusFilter value={filter} onChange={setFilter} />
      </div>

      {shown.people.length === 0 || shown.requirements.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>Nothing matches</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <MatrixTable
          caption="Certificates by person and requirement"
          people={shown.people}
          requirements={shown.requirements}
          cells={cells}
          filter={filter}
          onSelect={(person, requirement) => setEditing({ person, requirement })}
        />
      )}

      {editing && (
        <CertificateDialog
          {...editing}
          certificate={certificates.find(
            (entry) => entry.id === cellKey(editing.person.id, editing.requirement.id),
          )}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

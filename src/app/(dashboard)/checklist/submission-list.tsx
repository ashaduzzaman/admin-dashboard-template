import { CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { type Submission, submissionStore } from "@/data/checklists";
import { formatDate } from "@/lib/format";

export function SubmissionList({ submissions }: { submissions: Submission[] }) {
  function resolve(submission: Submission, index: number) {
    submissionStore.update(submission.id, {
      problems: submission.problems.map((problem, position) =>
        position === index ? { ...problem, resolved: true } : problem,
      ),
    });
    toast.add({ title: "Problem marked as resolved", type: "success" });
  }

  return (
    <ul className="flex flex-col gap-3">
      {submissions.map((submission) => {
        const open = submission.problems.filter((problem) => !problem.resolved).length;
        return (
          <li key={submission.id}>
            <Card size="sm" className="gap-3 px-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">{submission.template}</h2>
                  <p className="text-xs text-muted-foreground">
                    {submission.by} · {formatDate(submission.date)}
                  </p>
                </div>
                <Badge variant={open ? "warning" : "success"}>
                  {open ? `${open} open` : submission.problems.length ? "Resolved" : "All OK"}
                </Badge>
              </div>
              {submission.problems.length > 0 && (
                <ul className="flex flex-col divide-y rounded-lg border">
                  {submission.problems.map((problem, index) => (
                    <li
                      key={problem.item}
                      className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium">{problem.item}</p>
                        <p className="text-muted-foreground">{problem.note}</p>
                      </div>
                      {problem.resolved ? (
                        <Badge variant="secondary">Resolved</Badge>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => resolve(submission, index)}
                        >
                          <CheckIcon data-icon="inline-start" />
                          Resolve
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

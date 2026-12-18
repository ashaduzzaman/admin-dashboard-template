"use client";

import { KeyRoundIcon } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { PageHeader } from "@/components/data/page-header";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useSession } from "@/hooks/use-session";
import { useTheme } from "@/hooks/use-theme";
import { initials } from "@/lib/format";
import { type SessionUser, signIn } from "@/lib/session";

const PREFERENCES = [
  { id: "email-orders", label: "New orders", description: "Email me when an order is placed." },
  { id: "email-tickets", label: "Ticket replies", description: "Email me when someone answers." },
  { id: "email-summary", label: "Weekly summary", description: "A digest every Monday." },
];

function DetailsCard({ user }: { user: SessionUser }) {
  const [name, setName] = useState(user.name);
  const [about, setAbout] = useState("");
  const [error, setError] = useState("");

  function save(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return setError("Enter your name.");
    setError("");
    signIn({ ...user, name: name.trim() });
    toast.add({ title: "Profile saved", type: "success" });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your details</CardTitle>
        <CardDescription>Shown to other people in the workspace.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={save} noValidate className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarFallback className="text-lg">{initials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
              <Badge variant="primary">{user.role}</Badge>
            </div>
          </div>
          <FieldGroup>
            <Field data-invalid={Boolean(error)}>
              <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
              <Input
                id="profile-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(error)}
              />
              <FieldError>{error}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-about">About</FieldLabel>
              <Textarea
                id="profile-about"
                placeholder="What do you work on?"
                value={about}
                onChange={(event) => setAbout(event.target.value)}
              />
            </Field>
          </FieldGroup>
          <Button type="submit" className="self-end">
            Save changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function AppearanceCard() {
  const { theme, highContrast, toggleTheme, toggleHighContrast } = useTheme();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>Saved in this browser.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="dark-mode">Dark mode</FieldLabel>
              <FieldDescription>Easier on the eyes in low light.</FieldDescription>
            </FieldContent>
            <Switch id="dark-mode" checked={theme === "dark"} onCheckedChange={toggleTheme} />
          </Field>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="high-contrast">High contrast</FieldLabel>
              <FieldDescription>Stronger colours and outlined controls.</FieldDescription>
            </FieldContent>
            <Switch
              id="high-contrast"
              checked={highContrast}
              onCheckedChange={toggleHighContrast}
            />
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}

export function ProfileView() {
  const { user } = useSession();
  if (!user) return null;

  return (
    <>
      <PageHeader title="Profile" description="Your account and preferences" />
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <DetailsCard user={user} />
        <div className="flex flex-col gap-4">
          <AppearanceCard />
          <Card>
            <CardHeader>
              <CardTitle>Email notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                {PREFERENCES.map((preference, index) => (
                  <Field key={preference.id} orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor={preference.id}>{preference.label}</FieldLabel>
                      <FieldDescription>{preference.description}</FieldDescription>
                    </FieldContent>
                    <Switch id={preference.id} defaultChecked={index < 2} />
                  </Field>
                ))}
              </FieldGroup>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change it if you think someone else knows it.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/change-password" />}
              >
                <KeyRoundIcon data-icon="inline-start" />
                Change password
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

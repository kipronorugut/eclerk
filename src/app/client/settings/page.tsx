"use client";

import { Topbar } from "@/components/layout/topbar";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/lib/store/app-store";

export default function ClientSettingsPage() {
  const users = useAppStore((s) => s.users);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);

  return (
    <div>
      <Topbar
        title="Settings"
        description="Demo controls — switch persona to explore each portal experience."
      />
      <div className="max-w-md space-y-4 px-4 py-8 lg:px-8">
        <div className="space-y-2">
          <Label>Acting as</Label>
          <Select
            value={currentUserId}
            onValueChange={(v) => {
              if (v) setCurrentUser(v);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select user" />
            </SelectTrigger>
            <SelectContent>
              {users.map((u) => (
                <SelectItem key={u.id} value={u.id}>
                  {u.name} ({u.role})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

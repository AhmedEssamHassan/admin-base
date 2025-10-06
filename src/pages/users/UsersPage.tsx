import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UsersApi, type User } from "@/lib/api";
import { useTranslation } from "react-i18next";
import { type ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import UserForm from "./UserForm";
import { DataTable } from "../../components/layout/DataTable";

export default function UsersPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  const {
    data = [],
    isLoading,
    isError,
  } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await UsersApi.list({ page: 1, pageSize: 100 });
      return res.items;
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => UsersApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });

  const columns: ColumnDef<User>[] = [
    { header: t("name"), accessorKey: "name" },
    { header: t("email"), accessorKey: "email" },
    { header: t("role"), accessorKey: "role" },
    {
      header: t("actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setEditing(row.original);
              setOpen(true);
            }}
          >
            {t("edit")}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            disabled={del.isPending}
            onClick={() => {
              const ok = confirm(t("areYouSureDelete") ?? "Delete this user?");
              if (ok) del.mutate(row.original.id);
            }}
          >
            {del.isPending ? t("deleting") : t("delete")}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex items-center justify-between">
        <CardTitle>{t("users")}</CardTitle>

        <Dialog
          open={open}
          onOpenChange={(v) => {
            if (!v) setEditing(null);
            setOpen(v);
          }}
        >
          <DialogTrigger asChild>
            <Button onClick={() => setOpen(true)}>{t("add")}</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editing ? t("edit") : t("add")}</DialogTitle>
            </DialogHeader>

            <UserForm
              current={editing}
              onDone={() => {
                setOpen(false);
                setEditing(null);
                qc.invalidateQueries({ queryKey: ["users"] });
              }}
            />
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent>
        {isLoading && (
          <div className="text-sm text-muted-foreground">{t("loading")}</div>
        )}
        {isError && (
          <div className="text-sm text-destructive">
            {t("failedToLoadUsers")}
          </div>
        )}

        <DataTable<User> columns={columns} data={data} />
      </CardContent>
    </Card>
  );
}

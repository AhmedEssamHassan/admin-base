import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UsersApi, type User } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(["admin", "editor", "viewer"]),
});
type FormData = z.infer<typeof schema>;

export default function UserForm({
  current,
  onDone,
}: {
  current: User | null;
  onDone: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  useEffect(() => {
    if (current)
      reset({ name: current.name, email: current.email, role: current.role });
    else reset({ name: "", email: "", role: "viewer" });
  }, [current]);

  const createMut = useMutation({
    mutationFn: (d: FormData) => UsersApi.create(d as any),
    onSuccess: onDone,
  });
  const updateMut = useMutation({
    mutationFn: (d: FormData) => UsersApi.update(current!.id, d),
    onSuccess: onDone,
  });

  const onSubmit = (d: FormData) => {
    current ? updateMut.mutate(d) : createMut.mutate(d);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input {...register("name")} />
        {errors.name && (
          <p className="text-red-600 text-sm">{errors.name.message}</p>
        )}
      </div>
      <div>
        <Label>Email</Label>
        <Input {...register("email")} />
        {errors.email && (
          <p className="text-red-600 text-sm">{errors.email.message}</p>
        )}
      </div>
      <div>
        <Label>Role</Label>
        <select
          className="border rounded-lg px-3 py-2 w-full"
          {...register("role")}
        >
          <option value="admin">admin</option>
          <option value="editor">editor</option>
          <option value="viewer">viewer</option>
        </select>
      </div>
      <div className="flex gap-2 justify-end">
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}

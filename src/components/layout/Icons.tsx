import {
  LayoutDashboard,
  Users,
  Shield,
  Image,
  FileText,
  Settings,
} from "lucide-react";

export function resolveIcon(name: string) {
  switch (name) {
    case "dashboard":
      return <LayoutDashboard className="w-4 h-4" />;
    case "users":
      return <Users className="w-4 h-4" />;
    case "roles":
      return <Shield className="w-4 h-4" />;
    case "image":
      return <Image className="w-4 h-4" />;
    case "file-text":
      return <FileText className="w-4 h-4" />;
    case "settings":
      return <Settings className="w-4 h-4" />;
    default:
      return null;
  }
}

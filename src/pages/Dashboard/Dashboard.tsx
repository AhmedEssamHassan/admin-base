import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
function Dashboard() {
  const { t } = useTranslation();
  return (
    <Card className="shadow-soft bg-white dark:bg-zinc-900">
      <CardHeader>
        <CardTitle>{t("dashboard")}</CardTitle>
      </CardHeader>
      <CardContent>Welcome.</CardContent>
    </Card>
  );
}

export default Dashboard;

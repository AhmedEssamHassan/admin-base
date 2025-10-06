import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";

function LangToggle() {
  const { i18n, t } = useTranslation();
  return (
    <Button
      variant="outline"
      onClick={() => i18n.changeLanguage(i18n.language === "en" ? "ar" : "en")}
    >
      {i18n.language === "en" ? t("ar") : t("en")}
    </Button>
  );
}

export default LangToggle;

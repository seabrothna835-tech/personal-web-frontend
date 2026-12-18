import { useLanguage } from "../LanguageContext";

function Home() {
    const { t } = useLanguage();
    return <h1>{t("Home Page")}</h1>;
}

export default Home;

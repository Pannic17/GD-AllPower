import { createApp } from "vue";
import App from "./App.vue";
import { createArchiveRouter } from "./router";
import { normalizeLegacyHash } from "./router/legacy";
import "./styles/archive.css";
import "./styles/app.css";
import "./styles/city.css";
import "./styles/places.css";
import "./styles/map-editorial.css";
import "./styles/theme.css";
import "./styles/people.css";
import "./styles/parties.css";
import "./styles/simone.css";
import "./styles/factions.css";
import "./styles/merged-sections.css";
import "./styles/settings.css";
import "./styles/civic-symbols.css";
import "./styles/chapter-art.css";
import "./styles/storyline-art.css";
import "./styles/narrative-postcards.css";
import "./styles/navigation.css";
import "./styles/protagonist.css";
import "./styles/simone-feature.css";
import "./styles/simone-dossier.css";
import "./styles/relation-roles.css";
import "./styles/party-presentation.css";
import "./styles/party-timeline.css";
import "./styles/black-panther-history.css";
import "./styles/party-dynamics.css";
import "./styles/party-power.css";
import "./styles/party-votes.css";
import "./styles/rainbow-coalition.css";
import "./styles/gameplay.css";
import "./styles/action-resource-levels.css";
import "./styles/money-system.css";
import "./styles/construction-sandbox.css";

const legacyPath = normalizeLegacyHash(location.hash);
if (legacyPath)
  history.replaceState(
    null,
    "",
    `${location.pathname}${location.search}#${legacyPath}`,
  );
const router = createArchiveRouter();
createApp(App).use(router).mount("#app");

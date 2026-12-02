import { Switch, Route, Redirect, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AnimatePresence } from "framer-motion";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Home from "@/pages/Home";
import Opere from "@/pages/Opere";
import Placeholder from "@/pages/Placeholder";
import MichaelSpartano from "@/pages/MichaelSpartano";
import SpazioSorgente from "@/pages/SpazioSorgente";
import Contatti from "@/pages/Contatti";
import Educazione from "@/pages/Educazione";
import Musica from "@/pages/pratica/Musica";
import FioredellaVita from "@/pages/pratica/FioredellaVita";
import StoneBalancing from "@/pages/pratica/StoneBalancing";
import DipingereNaturalmente from "@/pages/pratica/DipingereNaturalmente";
import TracceDiFango from "@/pages/pratica/TracceDiFango";
import CorpoNatura from "@/pages/pratica/CorpoNatura";
import Meditazione from "@/pages/pratica/Meditazione";
import SessioneIndividuale from "@/pages/pratica/SessioneIndividuale";
import Seminario from "@/pages/pratica/Seminario";
import Performance from "@/pages/opere/Performance";
import ParoleCadute from "@/pages/opere/performance/ParoleCadute";
import DalDueAllUno from "@/pages/opere/performance/DalDueAllUno";
import SeiSenzaVolto from "@/pages/opere/performance/SeiSenzaVolto";
import Disegni from "@/pages/opere/Disegni";
import Poesie from "@/pages/opere/Poesie";
import Oggetti from "@/pages/opere/Oggetti";
import LandArt from "@/pages/opere/LandArt";
import AMetaNotte from "@/pages/opere/poesie/AMetaNotte";
import MappaVuota from "@/pages/opere/poesie/MappaVuota";
import CaraNatura from "@/pages/opere/poesie/CaraNatura";
import IoTe from "@/pages/opere/poesie/IoTe";
import ImmobileComeMe from "@/pages/opere/poesie/ImmobileComeMe";
import Innatura from "@/pages/opere/poesie/Innatura";
import IlSilenzioDelleParole from "@/pages/opere/poesie/IlSilenzioDelleParole";
import AllUno from "@/pages/opere/poesie/AllUno";
import CioCheSei from "@/pages/opere/poesie/CioCheSei";
import News from "@/pages/News";
import SoundHealingNews from "@/pages/news/SoundHealing";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/" component={Home} />
        <Route path="/michael-spartano" component={MichaelSpartano} />
        <Route path="/opere" component={Opere} />
        <Route path="/opere/performance" component={Performance} />
        <Route path="/opere/performance/parole-cadute" component={ParoleCadute} />
        <Route path="/opere/performance/dal-due-all-uno" component={DalDueAllUno} />
        <Route path="/opere/performance/parole-cadute/sei-senza-volto" component={SeiSenzaVolto} />
        <Route path="/opere/disegni" component={Disegni} />
        <Route path="/opere/poesie" component={Poesie} />
        <Route path="/opere/poesie/a-meta-notte" component={AMetaNotte} />
        <Route path="/opere/poesie/mappa-vuota" component={MappaVuota} />
        <Route path="/opere/poesie/cara-natura" component={CaraNatura} />
        <Route path="/opere/poesie/io-te" component={IoTe} />
        <Route path="/opere/poesie/immobile-come-me" component={ImmobileComeMe} />
        <Route path="/opere/poesie/innatura" component={Innatura} />
        <Route path="/opere/poesie/il-silenzio-delle-parole" component={IlSilenzioDelleParole} />
        <Route path="/opere/poesie/all-uno" component={AllUno} />
        <Route path="/opere/poesie/cio-che-sei" component={CioCheSei} />
        <Route path="/opere/oggetti" component={Oggetti} />
        <Route path="/pratica">
          {() => <Placeholder title="Pratica" />}
        </Route>
        <Route path="/pratica/non-dualismo">
          {() => <Redirect to="/pratica/non-dualismo/sessione-individuale" replace />}
        </Route>
        <Route path="/pratica/non-dualismo/sessione-individuale" component={SessioneIndividuale} />
        <Route path="/pratica/non-dualismo/seminario" component={Seminario} />
        <Route path="/pratica/non-dualismo/meditazione" component={Meditazione} />
        <Route path="/pratica/arte">
          {() => <Redirect to="/pratica/arte/il-fiore-della-vita" replace />}
        </Route>
        <Route path="/pratica/arte/il-fiore-della-vita" component={FioredellaVita} />
        <Route path="/opere/land-art" component={LandArt} />
        <Route path="/pratica/arte/corpo-natura" component={CorpoNatura} />
        <Route path="/pratica/arte/tracce-di-fango" component={TracceDiFango} />
        <Route path="/pratica/arte/dipingere-naturalmente" component={DipingereNaturalmente} />
        <Route path="/pratica/arte/stone-balancing" component={StoneBalancing} />
        <Route path="/pratica/musica" component={Musica} />
        <Route path="/educazione" component={Educazione} />
        <Route path="/spazio-sorgente" component={SpazioSorgente} />
        <Route path="/contatti" component={Contatti} />
        <Route path="/news" component={News} />
        <Route path="/news/il-fiore-della-vita">
          {() => <Redirect to="/news/sound-healing" replace />}
        </Route>
        <Route path="/news/la-voce-della-natura">
          {() => <Redirect to="/news/sound-healing" replace />}
        </Route>
        <Route path="/news/sound-healing" component={SoundHealingNews} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <Toaster />
        <Router />
        <div className="fixed inset-0 pointer-events-none opacity-[0.07] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150 mix-blend-multiply" />
      </QueryClientProvider>
    </LanguageProvider>
  );
}

export default App;

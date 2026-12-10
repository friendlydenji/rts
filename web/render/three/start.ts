import { showStartupError, startClient } from "../../ui/main";
import { ThreeRenderer } from "./renderer";

void startClient((element) => new ThreeRenderer(element)).catch(showStartupError);

import { useParams } from "react-router-dom";
import { getSeriesBySlug } from "../lib/contos";
import Conto from "./Conto";
import Serie from "./Serie";

// /fabulario/<slug> é a página de uma série ou um conto avulso. Se os dois
// tivessem o mesmo slug, o build falharia (build/staticPages.js).
export default function FabularioEntry() {
  const { slug } = useParams();
  return getSeriesBySlug(slug) ? <Serie /> : <Conto />;
}

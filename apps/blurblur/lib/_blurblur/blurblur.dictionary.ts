
import { serviceDictionary } from "akanjs/dictionary";

import type { BlurblurEndpoint } from "./blurblur.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<BlurblurEndpoint>((fn) => ({}))
  .translate({});

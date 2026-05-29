
import { endpoint, internal } from "akanjs/signal";

import * as srv from "../srv";

export class BlurblurInternal extends internal(srv.blurblur, () => ({})) {}

export class BlurblurEndpoint extends endpoint(srv.blurblur, () => ({})) {}
  
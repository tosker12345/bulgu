
import { serve } from "akanjs/service";

export class BlurblurService extends serve("blurblur" as const, { serverMode: "batch" }, () => ({})) {}

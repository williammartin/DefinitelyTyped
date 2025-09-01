import { MarkedExtension, Renderer } from "marked";
import type { TerminalRendererOptions } from "./index.cjs";

export { TerminalRendererOptions };

export interface HighlightOptions {
    language?: string | undefined;
    ignoreIllegals?: boolean | undefined;
    theme?: Record<string, string | string[]> | undefined;
}

export default class TerminalRenderer extends Renderer {
    constructor(options?: TerminalRendererOptions, highlightOptions?: HighlightOptions);
}

export function markedTerminal(
    options?: TerminalRendererOptions,
    highlightOptions?: HighlightOptions,
): MarkedExtension;

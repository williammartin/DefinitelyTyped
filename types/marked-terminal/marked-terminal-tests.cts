import TerminalRenderer, { markedTerminal } from "marked-terminal";

async function test() {
    const marked = await import("marked");

    // v7 API usage with marked.use()
    marked.marked.use(markedTerminal());

    marked.marked.use(markedTerminal({
        // Can also override color/styling by own functions.
        firstHeading: (text: string) => `*** ${text}`,
    }));

    marked.marked.use(markedTerminal({
        reflowText: true,
        width: 60,
    }));

    // Legacy API still supported
    marked.setOptions({
        renderer: new TerminalRenderer(),
    });

    marked.setOptions({
        renderer: new TerminalRenderer({
            firstHeading: (text: string) => `*** ${text}`,
        }),
    });
}

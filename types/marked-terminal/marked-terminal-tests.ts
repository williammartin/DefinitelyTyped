import chalk from "chalk";
import { marked } from "marked";
import TerminalRenderer, { markedTerminal } from "marked-terminal";
import "./marked-terminal-tests.cjs";

// v7 API usage with marked.use()
marked.use(markedTerminal());

marked.use(markedTerminal({
    // Change style for code
    codespan: chalk.underline.magenta,
    // Can also override color/styling by own functions.
    firstHeading: (text: string) => `*** ${text}`,
    // Image rendering
    image: (href: string, title: string, text: string) => `[Image: ${text}](${href})`,
    // Checkbox rendering
    checkbox: (checked: boolean) => checked ? '[X]' : '[ ]',
}));

marked.use(markedTerminal({
    reflowText: true,
    width: 60,
}));

// Legacy API still supported
marked.setOptions({
    renderer: new TerminalRenderer(),
});

marked.setOptions({
    renderer: new TerminalRenderer({
        codespan: chalk.underline.magenta,
        firstHeading: (text: string) => `*** ${text}`,
    }),
});

// Show the parsed data
console.log(marked.parse("# a basic string\nwith stuff"));

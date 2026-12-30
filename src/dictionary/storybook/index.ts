import enMessages from "../en.json";
import faMessages from "../fa.json";
import enExamples from "./en.json";
import faExamples from "./fa.json";

export const fa = { ...faMessages, Storybook: faExamples };
export const en = { ...enMessages, Storybook: enExamples satisfies typeof faExamples };

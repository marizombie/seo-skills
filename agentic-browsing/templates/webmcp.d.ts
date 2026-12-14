/**
 * Declarative WebMCP attributes.
 *
 * Lighthouse's Agentic Browsing category flags any `<form>` without `toolname`
 * and `tooldescription`: the attributes that let a browser agent call the form
 * as a tool instead of guessing at its fields. They are plain lowercase HTML
 * attributes, so React passes them straight through to the DOM — TypeScript is
 * the only thing that needs telling about them.
 *
 * https://developer.chrome.com/docs/lighthouse/agentic-browsing/forms-missing-declarative-webmcp
 */
import 'react'

declare module 'react' {
  interface FormHTMLAttributes<T> {
    /** Action-oriented tool name, for example `request_restore_link`. */
    toolname?: string
    /** What the tool does and when an agent should call it. */
    tooldescription?: string
  }

  interface InputHTMLAttributes<T> {
    /** What this field expects, written for an agent filling it in. */
    toolparamdescription?: string
  }

  interface SelectHTMLAttributes<T> {
    toolparamdescription?: string
  }

  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string
  }
}

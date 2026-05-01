/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Step Size (pixels) - How many pixels to grow or shrink per invocation */
  "stepSize": string,
  /** Minimum Width (pixels) - Stop shrinking when the window reaches this width */
  "minWidth": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `extend-left` command */
  export type ExtendLeft = ExtensionPreferences & {}
  /** Preferences accessible in the `extend-right` command */
  export type ExtendRight = ExtensionPreferences & {}
  /** Preferences accessible in the `retract-left` command */
  export type RetractLeft = ExtensionPreferences & {}
  /** Preferences accessible in the `retract-right` command */
  export type RetractRight = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `extend-left` command */
  export type ExtendLeft = {}
  /** Arguments passed to the `extend-right` command */
  export type ExtendRight = {}
  /** Arguments passed to the `retract-left` command */
  export type RetractLeft = {}
  /** Arguments passed to the `retract-right` command */
  export type RetractRight = {}
}


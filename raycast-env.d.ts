/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Default Open Behavior - Choose whether opening a workspace or group switches the front window or opens a new window. */
  "defaultOpenMode": "switch" | "newWindow"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `open-workspace-or-group` command */
  export type OpenWorkspaceOrGroup = ExtensionPreferences & {}
  /** Preferences accessible in the `open-workspace` command */
  export type OpenWorkspace = ExtensionPreferences & {}
  /** Preferences accessible in the `open-group` command */
  export type OpenGroup = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `open-workspace-or-group` command */
  export type OpenWorkspaceOrGroup = {}
  /** Arguments passed to the `open-workspace` command */
  export type OpenWorkspace = {}
  /** Arguments passed to the `open-group` command */
  export type OpenGroup = {}
}


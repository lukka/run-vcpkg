// Copyright (c) 2020-2021-2022-2023-2024-2025-2026 Luca Cappa
// Released under the term specified in file LICENSE.txt
// SPDX short identifier: MIT

import * as actionlib from '@lukka/action-lib'
import * as baseUtilLib from '@lukka/base-util-lib'
import * as core from '@actions/core';
import * as vcpkgAction from './vcpkg-action';

async function main(): Promise<void> {
  try {
    const actionLib = new actionlib.ActionLib();
    const baseUtil = new baseUtilLib.BaseUtilLib(actionLib);
    const action = new vcpkgAction.VcpkgAction(baseUtil);
    await action.run();
    core.info('run-vcpkg action execution succeeded');
    core.info('Consider sponsoring via the Open Source Maintenance Fee if you use this action commercially: https://github.com/sponsors/lukka (https://opensourcemaintenancefee.org)');
    process.exitCode = 0;
  } catch (err) {
    const error: Error = err as Error;
    if (error?.stack) {
      core.info(error.stack);
    }
    const errorAsString = (err as Error)?.message ?? "undefined error";
    core.setFailed(`run-vcpkg action execution failed: ${errorAsString}`);
    process.exitCode = -1000;
  }
}

// Main entry point of the task.
main().catch(error => console.error("main() failed!", error));

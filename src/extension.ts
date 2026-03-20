import * as vscode from 'vscode';
import { LayoutLogger, LogLevel } from './logger';

let logger: LayoutLogger | undefined;

/**
 * Called once VS Code activates the extension for the first time.
 * Initializes logging and registers the base commands.
 * @param context Extension context provided by VS Code.
 */
export function activate(context: vscode.ExtensionContext): void {
	const config = vscode.workspace.getConfiguration('layout-manager');
	const logLevel = resolveLogLevel(config.get<string>('logLevel', 'info'));
	logger = new LayoutLogger('Layout Manager', logLevel);
	context.subscriptions.push(logger);

	const enabled = config.get<boolean>('enable', true);

	if (!enabled) {
		logger.info('Layout Manager is disabled via configuration.');
		return;
	}

	logger.info('Layout Manager extension activated.');

	const disposable = vscode.commands.registerCommand('layout-manager.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from Layout Manager!');
		logger?.info('Hello World command executed.');
	});

	context.subscriptions.push(disposable);
}

/**
 * Invoked when VS Code unloads the extension.
 */
export function deactivate(): void {
	logger?.info('Layout Manager extension deactivated.');
	logger?.dispose();
	logger = undefined;
}

function resolveLogLevel(value: string | undefined): LogLevel {
	const allowed: LogLevel[] = ['info', 'warn', 'error'];
	return allowed.includes(value as LogLevel) ? (value as LogLevel) : 'info';
}


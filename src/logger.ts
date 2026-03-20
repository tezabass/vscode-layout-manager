import * as vscode from 'vscode';

/** Supported log levels ordered by severity. */
export type LogLevel = 'info' | 'warn' | 'error';

/**
 * Provides a lightweight wrapper around a VS Code output channel
 * so the extension can emit structured diagnostics.
 */
export class LayoutLogger implements vscode.Disposable {
	private readonly channel: vscode.OutputChannel;
	private readonly minLevel: LogLevel;

	/**
	 * Creates a new logger instance targeting the provided channel name.
	 * @param channelName Name that appears in the VS Code output dropdown.
	 * @param minLevel Minimum level that should be emitted.
	 */
	public constructor(channelName: string, minLevel: LogLevel) {
		this.channel = vscode.window.createOutputChannel(channelName);
		this.minLevel = minLevel;
	}

	/**
	 * Emits an informational log entry.
	 * @param message Message to write to the output channel.
	 */
	public info(message: string): void {
		this.append('info', message);
	}

	/**
	 * Emits a warning log entry.
	 * @param message Message to write to the output channel.
	 */
	public warn(message: string): void {
		this.append('warn', message);
	}

	/**
	 * Emits an error log entry.
	 * @param message Message to write to the output channel.
	 * @param error Optional error instance that should be stringified.
	 */
	public error(message: string, error?: unknown): void {
		const suffix = error ? ` :: ${this.stringify(error)}` : '';
		this.append('error', `${message}${suffix}`);
	}

	/**
	 * Makes the associated output channel visible to the user.
	 */
	public show(): void {
		this.channel.show(true);
	}

	/**
	 * Disposes the underlying output channel.
	 */
	public dispose(): void {
		this.channel.dispose();
	}

	private append(level: LogLevel, message: string): void {
		if (!this.shouldLog(level)) {
			return;
		}

		const timestamp = new Date().toISOString();
		this.channel.appendLine(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
	}

	private shouldLog(level: LogLevel): boolean {
		const order: LogLevel[] = ['info', 'warn', 'error'];
		return order.indexOf(level) >= order.indexOf(this.minLevel);
	}

	private stringify(value: unknown): string {
		if (value instanceof Error) {
			return `${value.message}\n${value.stack ?? ''}`.trim();
		}
		return typeof value === 'string' ? value : JSON.stringify(value);
	}
}


export class AppError extends Error {
  code?: number | string; // declare field 

  constructor(message: string, code?: number | string) {
    super(message);
    this.name = 'AppError';
    this.code = code; 
  }
}

export function logError(err: unknown): void {
  console.error(err);
}

export function showUserError(
  targetEl: HTMLElement | null,
  message: string = 'Something went wrong.'
): void {
  if (targetEl) targetEl.innerHTML = `<li>${message}</li>`;
}
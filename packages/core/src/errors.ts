export class PartNotFoundError extends Error {
  constructor(
    public readonly slot: string,
    public readonly id: string,
  ) {
    super(`No part registered for slot "${slot}" with id "${id}". Register it with registerPart().`);
    this.name = "PartNotFoundError";
  }
}

export class InvalidSpecError extends Error {
  constructor(public readonly errors: { path: string; message: string }[]) {
    super(`Invalid character spec: ${errors.map((e) => `${e.path} ${e.message}`).join("; ")}`);
    this.name = "InvalidSpecError";
  }
}

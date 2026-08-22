declare module "sharp" {
  interface Sharp {
    resize(width: number, height: number, options?: { fit?: string; position?: string }): Sharp;
    webp(options?: { quality?: number }): Sharp;
    toBuffer(): Promise<Buffer>;
    metadata(): Promise<{ width?: number; height?: number }>;
  }

  function sharp(input: Buffer | string): Sharp;
  export default sharp;
}

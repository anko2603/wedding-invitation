/// <reference types="vite/client" />

declare module "howler" {
  export class Howl {
    constructor(options: any);
    play(id?: number): number;
    pause(id?: number): this;
    stop(id?: number): this;
    mute(muted: boolean, id?: number): this;
    volume(vol?: number, id?: number): any;
    unload(): void;
    on(event: string, fn: Function): this;
  }
}

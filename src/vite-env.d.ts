/// <reference types="vite/client" />

declare module 'virtual:notes-manifest' {
  export interface NoteFileEntry {
    id: string;
    title: string;
    fileName: string;
    sizeBytes: number;
    url: string;
  }

  export const cNotes: NoteFileEntry[];
  export const cppNotes: NoteFileEntry[];
}

import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

interface NoteFileEntry {
  id: string;
  title: string;
  fileName: string;
  sizeBytes: number;
  url: string;
}

const VIRTUAL_NOTES_ID = 'virtual:notes-manifest';
const RESOLVED_VIRTUAL_NOTES_ID = '\0' + VIRTUAL_NOTES_ID;

function readCourseNotes(notesRoot: string, course: 'c' | 'cpp'): NoteFileEntry[] {
  if (!fs.existsSync(notesRoot)) return [];
  const folders = fs.readdirSync(notesRoot, { withFileTypes: true }).filter((d) => d.isDirectory());

  const targetFolder = folders.find((dir) => {
    const lower = dir.name.toLowerCase();
    return course === 'c'
      ? lower === 'c programming' || lower === 'c'
      : lower === 'c++ programming' || lower === 'cpp' || lower === 'c++';
  });

  if (!targetFolder) return [];

  const folderPath = path.join(notesRoot, targetFolder.name);
  const files = fs
    .readdirSync(folderPath, { withFileTypes: true })
    .filter((f) => f.isFile() && !f.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

  return files.map((file, idx) => {
    const fullPath = path.join(folderPath, file.name);
    const stats = fs.statSync(fullPath);
    const cleanTitle = file.name.replace(/\.[^/.]+$/, '');

    return {
      id: `${course}-note-${idx + 1}`,
      title: cleanTitle,
      fileName: file.name,
      sizeBytes: stats.size,
      url: `/notes/${encodeURIComponent(targetFolder.name)}/${encodeURIComponent(file.name)}`,
    };
  });
}

function localNotesPlugin(): Plugin {
  const notesRoot = path.resolve(__dirname, 'notes');

  return {
    name: 'local-notes-plugin',
    resolveId(id) {
      if (id === VIRTUAL_NOTES_ID) return RESOLVED_VIRTUAL_NOTES_ID;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_NOTES_ID) {
        const cNotes = readCourseNotes(notesRoot, 'c');
        const cppNotes = readCourseNotes(notesRoot, 'cpp');
        return `export const cNotes = ${JSON.stringify(cNotes)};\nexport const cppNotes = ${JSON.stringify(cppNotes)};`;
      }
    },
    configureServer(server) {
      server.middlewares.use('/notes', (req, res, next) => {
        const rawUrl = req.url?.split('?')[0] || '';
        const relativePath = decodeURIComponent(rawUrl.replace(/^\/+/, ''));
        const filePath = path.resolve(notesRoot, relativePath);

        if (!filePath.startsWith(notesRoot + path.sep) || !fs.existsSync(filePath)) {
          return next();
        }

        const stat = fs.statSync(filePath);
        if (!stat.isFile()) return next();

        if (filePath.toLowerCase().endsWith('.pdf')) {
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Content-Disposition', 'inline');
        }
        res.setHeader('Content-Length', stat.size);
        fs.createReadStream(filePath).pipe(res);
      });
    },
    closeBundle() {
      const distNotesDir = path.resolve(__dirname, 'dist', 'notes');
      if (fs.existsSync(notesRoot) && fs.existsSync(path.resolve(__dirname, 'dist'))) {
        fs.cpSync(notesRoot, distNotesDir, { recursive: true, force: true });
      }
    },
  };
}

function backendApiPlugin(): Plugin {
  let apiHandlerPromise: Promise<(req: any, res: any) => Promise<boolean>> | null = null;
  const getHandler = () => {
    if (!apiHandlerPromise) {
      apiHandlerPromise = import('./server/app.mjs').then((mod) => mod.createApiHandler());
    }
    return apiHandlerPromise;
  };

  const attachMiddleware = (middlewares: any) => {
    middlewares.use(async (req: any, res: any, next: any) => {
      if (!req.url || !req.url.startsWith('/api/')) {
        return next();
      }
      try {
        const handler = await getHandler();
        const handled = await handler(req, res);
        if (!handled) return next();
      } catch (err) {
        console.error('[Vite API Middleware Error]', err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ message: 'Backend API unavailable.' }));
      }
    });
  };

  return {
    name: 'codeviva-sqlite-api-plugin',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localNotesPlugin(), backendApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true,
    watch: {
      ignored: ['**/notes/**', '**/data/**', '**/*.apk'],
    },
  },
});

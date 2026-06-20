import { defineConfig } from 'vite';

const tailscaleHost = process.env.TAILSCALE_HOST || '100.96.1.70';

export default defineConfig({
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // Allow access via Tailscale IP and MagicDNS (*.ts.net)
    allowedHosts: ['.ts.net', tailscaleHost],
    hmr: {
      host: tailscaleHost,
      port: 5173,
    },
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
    allowedHosts: ['.ts.net', tailscaleHost],
  },
});

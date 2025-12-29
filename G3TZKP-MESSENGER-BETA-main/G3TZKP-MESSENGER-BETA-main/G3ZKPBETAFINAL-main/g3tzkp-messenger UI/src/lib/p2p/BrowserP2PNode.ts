import { createLibp2p, type Libp2p } from 'libp2p';
import { webRTC } from '@libp2p/webrtc';
import { webSockets } from '@libp2p/websockets';
import { all as wsAllFilter } from '@libp2p/websockets/filters';
import { noise } from '@chainsafe/libp2p-noise';
import { mplex } from '@libp2p/mplex';
import { identify } from '@libp2p/identify';
import { ping } from '@libp2p/ping';
import { pipe } from 'it-pipe';
import { fromString } from 'uint8arrays';

const PUBLIC_RELAYS = [
  '/dns4/wrtc-star1.par.dwebops.pub/tcp/443/wss/p2p-webrtc-star/',
  '/dns4/wrtc-star2.sjc.dwebops.pub/tcp/443/wss/p2p-webrtc-star/',
  '/dns4/webrtc-star.discovery.libp2p.io/tcp/443/wss/p2p-webrtc-star/'
];

export class BrowserP2PNode {
  private node: Libp2p | null = null;
  private peerConnections: Map<string, any> = new Map();
  private messageHandlers: Set<(peerId: string, message: string) => void> = new Set();

  async initialize(): Promise<string> {
    console.log('🌐 Initializing Browser P2P Node...');

    try {
      this.node = await createLibp2p({
        addresses: {
          listen: ['/webrtc', '/p2p-circuit/webrtc']
        },
        transports: [webRTC(), webSockets({ filter: wsAllFilter })],
        connectionEncryption: [noise()],
        streamMuxers: [mplex()],
        services: {
          identify: identify(),
          ping: ping()
        },
        connectionManager: {
          minConnections: 1,
          maxConnections: 25,
          pollInterval: 2000,
          autoDial: true,
          autoDialInterval: 10000
        }
      });

      await this.node.start();
      console.log('✅ Browser P2P Node started:', this.node.peerId.toString());

      this.registerProtocol();
      await this.connectToRelays();

      return this.node.peerId.toString();
    } catch (error) {
      console.error('❌ Browser P2P initialization failed:', error);
      throw error;
    }
  }

  private registerProtocol(): void {
    if (!this.node) return;

    this.node.handle('/g3zkp/1.0.0', async ({ stream, connection }) => {
      const peerId = connection.remotePeer.toString();
      const decoder = new TextDecoder();

      try {
        for await (const chunk of stream.source) {
          const message = decoder.decode(chunk);
          console.log(`📩 Received from ${peerId}:`, message);

          this.messageHandlers.forEach(handler => handler(peerId, message));

          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('g3zkp-p2p-message', {
                detail: { peerId, message }
              })
            );
          }

          const encoder = new TextEncoder();
          await stream.sink([encoder.encode('ACK')]);
        }
      } catch (error) {
        console.error('Protocol handler error:', error);
      } finally {
        try {
          await stream.close();
        } catch (e) {
          // Stream already closed
        }
      }
    });
  }

  private async connectToRelays(): Promise<void> {
    if (!this.node) return;

    for (const relay of PUBLIC_RELAYS) {
      try {
        const { multiaddr } = await import('@multiformats/multiaddr');
        const ma = multiaddr(relay);
        await this.node.dial(ma);
        console.log(`✅ Connected to relay: ${relay}`);
      } catch (error) {
        console.warn(`⚠️ Failed to connect to relay ${relay}:`, error instanceof Error ? error.message : String(error));
      }
    }
  }

  async sendMessage(peerId: string, message: string): Promise<boolean> {
    if (!this.node) {
      throw new Error('P2P node not initialized');
    }

    try {
      const { peerIdFromString } = await import('@libp2p/peer-id');
      const targetPeerId = peerIdFromString(peerId);

      const stream = await this.node.dialProtocol(targetPeerId, '/g3zkp/1.0.0', {
        signal: AbortSignal.timeout(10000)
      });

      const encoder = new TextEncoder();
      await pipe([encoder.encode(message)], stream.sink);

      const decoder = new TextDecoder();
      for await (const chunk of stream.source) {
        if (decoder.decode(chunk) === 'ACK') {
          console.log(`✅ Message delivered to ${peerId}`);
          return true;
        }
      }

      return false;
    } catch (error) {
      console.error(`❌ Failed to send to ${peerId}:`, error);
      return false;
    }
  }

  onMessage(handler: (peerId: string, message: string) => void): void {
    this.messageHandlers.add(handler);
  }

  getNodeId(): string {
    return this.node?.peerId.toString() || '';
  }

  async shutdown(): Promise<void> {
    if (this.node) {
      await this.node.stop();
      this.node = null;
      console.log('🌐 Browser P2P Node shutdown');
    }
  }
}

export const browserP2PNode = new BrowserP2PNode();

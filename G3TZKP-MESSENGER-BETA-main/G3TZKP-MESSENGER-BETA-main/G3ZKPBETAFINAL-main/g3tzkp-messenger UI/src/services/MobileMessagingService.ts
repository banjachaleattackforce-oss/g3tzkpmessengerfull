import { createLibp2p, type Libp2p } from 'libp2p';
import { noise } from '@chainsafe/libp2p-noise';
import { mplex } from '@libp2p/mplex';
import { webSockets } from '@libp2p/websockets';
import { all as wsAllFilter } from '@libp2p/websockets/filters';
import { webRTC } from '@libp2p/webrtc';
import { circuitRelayTransport } from '@libp2p/circuit-relay-v2';
import { bootstrap } from '@libp2p/bootstrap';
import { kadDHT } from '@libp2p/kad-dht';
import { gossipsub } from '@chainsafe/libp2p-gossipsub';
import { identify } from '@libp2p/identify';
import { ping } from '@libp2p/ping';
import { pipe } from 'it-pipe';
import { fromString } from 'uint8arrays';
import { cryptoService } from './CryptoService';
import { webRTCDirectService } from './WebRTCDirectService';
import { Message } from '../types';

const BOOTSTRAP_NODES = [
  '/dns4/ams-1.bootstrap.libp2p.io/tcp/443/wss/p2p/QmSoLer265NRgSp2LA3dPaeykiS1J6DifTC88f5uVQKNAd',
  '/dns4/lon-1.bootstrap.libp2p.io/tcp/443/wss/p2p/QmSoLMeWqB7YGVLJN3pNLQpmmEk35v6wYtsMGLzSr5QBU3',
  '/dns4/nyc-1.bootstrap.libp2p.io/tcp/443/wss/p2p/QmSoLueR4xBeUbY9WZ9xGUUxunbKWcrNFTDAadQJmocnWm',
  '/dns4/nyc-2.bootstrap.libp2p.io/tcp/443/wss/p2p/QmSoLV4Bbm51jM9C4gDYZQ9Cy3U6aXMJDAbzgu2fzaDs64'
];

const PROTOCOL = '/g3zkp/message/1.0.0';

export interface MobileMessagePayload {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  content?: string;
  encrypted?: any;
  timestamp: number;
  type: string;
  mediaUrl?: string;
  mediaType?: string;
  fileName?: string;
  fileSize?: number;
  isEncrypted: boolean;
}

interface PendingMessage {
  peerId: string;
  data: Uint8Array;
  timestamp: number;
  retryCount: number;
  maxRetries: number;
}

export type MessageHandler = (message: Message) => void;

class MobileMessagingService {
  private node: Libp2p | null = null;
  private isOnline: boolean = false;
  private localPeerId: string = '';
  private pendingMessages: PendingMessage[] = [];
  private messageHandlers: Set<MessageHandler> = new Set();
  private retryInterval: NodeJS.Timeout | null = null;

  async initialize(): Promise<boolean> {
    console.log('📱 Initializing Mobile P2P Messaging...');

    try {
      if (!cryptoService.isInitialized()) {
        await cryptoService.initialize();
      }

      this.node = await createLibp2p({
        addresses: {
          listen: ['/webrtc', '/p2p-circuit']
        },
        transports: [
          webSockets({ filter: wsAllFilter }),
          circuitRelayTransport({ discoverRelays: 1 }),
          webRTC()
        ],
        connectionEncryption: [noise()],
        streamMuxers: [mplex()],
        peerDiscovery: [
          bootstrap({
            list: BOOTSTRAP_NODES,
            timeout: 1000e3,
            tagName: 'bootstrap'
          })
        ],
        services: {
          identify: identify(),
          pubsub: gossipsub(),
          dht: kadDHT({
            clientMode: true,
            kBucketSize: 20,
            maxIncomingStreams: 1000
          }),
          ping: ping()
        },
        connectionManager: {
          minConnections: 1,
          maxConnections: 50,
          pollInterval: 2000,
          autoDial: true,
          autoDialInterval: 10000,
          maxParallelDials: 10,
          maxDialsPerPeer: 5,
          dialTimeout: 30000
        }
      });

      await this.node.start();
      this.localPeerId = this.node.peerId.toString();
      this.isOnline = true;

      this.registerProtocolHandler();
      this.setupNetworkDetection();
      this.startRetryProcessor();

      console.log('✅ Mobile P2P Node started:', this.localPeerId);
      return true;
    } catch (error) {
      console.error('❌ Failed to initialize mobile P2P:', error);
      this.isOnline = false;
      return false;
    }
  }

  private registerProtocolHandler(): void {
    if (!this.node) return;

    this.node.handle(PROTOCOL, async ({ stream, connection }) => {
      const peerId = connection.remotePeer.toString();
      const chunks: Uint8Array[] = [];

      try {
        for await (const chunk of stream.source) {
          chunks.push(chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk));
        }

        const data = new Uint8Array(chunks.reduce((a, b) => a + b.length, 0));
        let offset = 0;
        for (const chunk of chunks) {
          data.set(chunk, offset);
          offset += chunk.length;
        }

        this.handleMessagePayload(peerId, data);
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

  private handleMessagePayload(peerId: string, data: Uint8Array): void {
    try {
      const payload: MobileMessagePayload = JSON.parse(new TextDecoder().decode(data));

      let content = payload.content || '';
      if (payload.isEncrypted && payload.encrypted) {
        try {
          content = cryptoService.decrypt(payload.senderId, payload.encrypted);
        } catch (error) {
          console.error('Decryption failed:', error);
          content = '[Decryption failed]';
        }
      }

      const message: Message = {
        id: payload.id,
        sender: payload.senderName,
        recipient: payload.recipientId,
        content,
        timestamp: payload.timestamp,
        status: 'delivered',
        type: payload.type as any,
        isZkpVerified: false,
        isMe: false,
        mediaUrl: payload.mediaUrl,
        mediaType: payload.mediaType,
        fileName: payload.fileName,
        fileSize: payload.fileSize
      };

      this.messageHandlers.forEach(handler => handler(message));
      console.log('✅ Message received:', { from: peerId, id: payload.id });
    } catch (error) {
      console.error('Failed to handle message payload:', error);
    }
  }

  async sendMessage(peerId: string, plaintext: string): Promise<boolean> {
    if (!peerId || !plaintext) {
      throw new Error('Invalid message parameters');
    }

    try {
      const encrypted = cryptoService.encrypt(peerId, plaintext);
      const messageId = this.generateId(16);

      const payload: MobileMessagePayload = {
        id: messageId,
        senderId: this.localPeerId,
        senderName: 'LOCAL_OPERATOR',
        recipientId: peerId,
        content: undefined,
        encrypted,
        timestamp: Date.now(),
        type: 'text',
        isEncrypted: true
      };

      const data = new TextEncoder().encode(JSON.stringify(payload));

      return await this.sendDirect(peerId, data);
    } catch (error) {
      console.error('Failed to send message:', error);

      const encrypted = cryptoService.encrypt(peerId, plaintext);
      const messageId = this.generateId(16);
      const payload: MobileMessagePayload = {
        id: messageId,
        senderId: this.localPeerId,
        senderName: 'LOCAL_OPERATOR',
        recipientId: peerId,
        content: undefined,
        encrypted,
        timestamp: Date.now(),
        type: 'text',
        isEncrypted: true
      };

      this.queueMessage(peerId, new TextEncoder().encode(JSON.stringify(payload)));
      return false;
    }
  }

  private async sendDirect(peerId: string, data: Uint8Array): Promise<boolean> {
    if (!this.node || !this.isOnline) {
      this.queueMessage(peerId, data);
      return false;
    }

    try {
      const { peerIdFromString } = await import('@libp2p/peer-id');
      const targetPeerId = peerIdFromString(peerId);

      const stream = await this.node.dialProtocol(targetPeerId, PROTOCOL, {
        signal: AbortSignal.timeout(10000)
      });

      await pipe([data], stream.sink);
      await stream.close();

      console.log('✅ Message sent directly to:', peerId);
      return true;
    } catch (error) {
      console.warn('Direct send failed, trying relay...', error);

      try {
        await this.sendViaRelay(peerId, data);
        return true;
      } catch (relayError) {
        console.error('All send methods failed:', relayError);
        this.queueMessage(peerId, data);
        return false;
      }
    }
  }

  private async sendViaRelay(peerId: string, data: Uint8Array): Promise<void> {
    if (!this.node) throw new Error('Node not initialized');

    const pubsub = this.node.services.pubsub as any;
    if (!pubsub) throw new Error('PubSub not available');

    const wrappedMessage = {
      type: 'relay',
      targetPeer: peerId,
      data: Array.from(data),
      timestamp: Date.now(),
      from: this.localPeerId
    };

    await pubsub.publish('g3zkp-messages', new TextEncoder().encode(JSON.stringify(wrappedMessage)));
    console.log('✅ Message sent via relay to:', peerId);
  }

  private queueMessage(peerId: string, data: Uint8Array): void {
    this.pendingMessages.push({
      peerId,
      data,
      timestamp: Date.now(),
      retryCount: 0,
      maxRetries: 5
    });
    console.log(`📦 Message queued for ${peerId} (queue size: ${this.pendingMessages.length})`);
  }

  private startRetryProcessor(): void {
    this.retryInterval = setInterval(async () => {
      if (this.pendingMessages.length === 0) return;

      const toProcess = [...this.pendingMessages];
      this.pendingMessages = [];

      for (const message of toProcess) {
        const success = await this.sendDirect(message.peerId, message.data);

        if (!success && message.retryCount < message.maxRetries) {
          message.retryCount++;
          this.pendingMessages.push(message);
        } else if (!success) {
          console.error(`❌ Message dropped after ${message.maxRetries} retries:`, message.peerId);
        }
      }
    }, 3000);
  }

  private setupNetworkDetection(): void {
    if (typeof window === 'undefined') return;

    window.addEventListener('online', () => {
      this.isOnline = true;
      console.log('📡 Network online detected');
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      console.log('📡 Network offline detected');
    });
  }

  onMessage(handler: MessageHandler): () => void {
    this.messageHandlers.add(handler);
    return () => this.messageHandlers.delete(handler);
  }

  getLocalPeerId(): string {
    return this.localPeerId;
  }

  isReady(): boolean {
    return this.isOnline && !!this.node && !this.node.isStopped();
  }

  getQueueSize(): number {
    return this.pendingMessages.length;
  }

  async shutdown(): Promise<void> {
    if (this.retryInterval) {
      clearInterval(this.retryInterval);
    }

    if (this.node) {
      await this.node.stop();
    }

    this.messageHandlers.clear();
    console.log('📱 Mobile Messaging Service shutdown');
  }

  private generateId(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  }
}

export const mobileMessagingService = new MobileMessagingService();
export default mobileMessagingService;

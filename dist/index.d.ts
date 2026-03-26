declare module "index" {
    /**
     * WebRTC Core - 一個框架無關的 WebRTC (WHEP) 播放核心
     * 支援 Stats 監控與 API 連動。
     */
    export interface StreamStats {
        rtt: number;
        fps: number;
        bitrate: number;
        resolution: string;
        jitter: number;
        loss: number;
    }
    /**
     * WebRTC Core SDK - Framework-agnostic WebRTC (WHEP) player core.
     * Features: Auto-reconnect, Performance monitoring, and Latency optimization.
     */
    export interface StreamStats {
        rtt: number;
        fps: number;
        bitrate: number;
        resolution: string;
        jitter: number;
        loss: number;
    }
    export interface WebRTCConfig {
        whepUrl: string;
        videoElement: HTMLVideoElement;
        onStats?: (stats: StreamStats) => void;
        onConnectionStateChange?: (state: RTCPeerConnectionState) => void;
        autoReconnect?: boolean;
        iceServers?: RTCIceServer[];
    }
    export class WebRTCCore {
        private pc;
        private statsInterval;
        private config;
        private reconnectTimer;
        private reconnectAttempts;
        private maxReconnectDelay;
        private isIntentionalDisconnect;
        private lastBytesReceived;
        private lastTimestamp;
        constructor(config: WebRTCConfig);
        /**
         * Initialize the connection process.
         */
        connect(): Promise<void>;
        /**
         * Handle unexpected disconnections with exponential backoff.
         */
        private handleDisconnect;
        /**
         * Monitor stream performance metrics.
         */
        private startStats;
        /**
         * Internal resource cleanup.
         */
        private cleanup;
        /**
         * Shutdown the connection intentionally.
         */
        disconnect(): void;
    }
}

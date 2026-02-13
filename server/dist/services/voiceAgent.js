"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.voiceAgent = void 0;
const livekit_server_sdk_1 = require("livekit-server-sdk");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const LIVEKIT_URL = process.env.LIVEKIT_URL;
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_SIP_TRUNK_ID = process.env.LIVEKIT_SIP_TRUNK_ID; // Optional
class VoiceAgentService {
    constructor() {
        this.roomService = null;
        this.sipClient = null;
        if (LIVEKIT_URL && LIVEKIT_API_KEY && LIVEKIT_API_SECRET) {
            this.roomService = new livekit_server_sdk_1.RoomServiceClient(LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET);
            this.sipClient = new livekit_server_sdk_1.SipClient(LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET);
        }
        else {
            console.warn("LiveKit credentials not found. Voice Agent features will be simulated.");
        }
    }
    triggerDeliveryCall(orderId, phoneNumber) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log(`[VoiceAgent] Triggering delivery call for Order ${orderId} to ${phoneNumber}`);
            if (!this.roomService || !this.sipClient) {
                console.log("[VoiceAgent] Simulation: Call triggered successfully (No credentials provided).");
                return { success: true, simulated: true };
            }
            try {
                // 1. Create a room for the call
                const roomName = `delivery-call-${orderId}-${Date.now()}`;
                yield this.roomService.createRoom({
                    name: roomName,
                    emptyTimeout: 60, // 1 minute timeout
                });
                console.log(`[VoiceAgent] Room created: ${roomName}`);
                // 2. Dispatch SIP Participant to call the user
                // Note: This requires a configured SIP Trunk and Dispatch Rule in LiveKit
                if (LIVEKIT_SIP_TRUNK_ID) {
                    // If the user provided a SIP URI (sip:ID.sip.livekit.cloud), extract the ID part
                    // Assuming format sip:<trunk-id>.sip.livekit.cloud
                    let sipTrunkId = LIVEKIT_SIP_TRUNK_ID;
                    if (sipTrunkId.startsWith('sip:')) {
                        // Extract "1nahmg9fwjs" from "sip:1nahmg9fwjs.sip.livekit.cloud"
                        const match = sipTrunkId.match(/sip:([^.]+)\.sip\.livekit\.cloud/);
                        if (match && match[1]) {
                            sipTrunkId = match[1];
                            console.log(`[VoiceAgent] Extracted Trunk ID '${sipTrunkId}' from URI.`);
                        }
                        else {
                            console.warn(`[VoiceAgent] Could not extract ID from SIP URI '${LIVEKIT_SIP_TRUNK_ID}'. Using as is.`);
                        }
                    }
                    yield this.sipClient.createSipParticipant(sipTrunkId, phoneNumber, roomName, {
                        participantIdentity: `user-${phoneNumber}`,
                        participantName: "Customer"
                    });
                    console.log(`[VoiceAgent] SIP Call dispatched to ${phoneNumber}`);
                }
                else {
                    console.log("[VoiceAgent] No SIP Trunk ID configured. Skipping actual call dispatch.");
                }
                // 3. (Optional) Dispatch an AI Agent to the room to speak
                // This usually happens via a separate worker listening to room creation events
                // or via an explicit Egress/Ingress/Agent dispatch API depending on setup.
                // For now, we assume an agent is listening for rooms with prefix 'delivery-call-'
                return { success: true, roomId: roomName };
            }
            catch (error) {
                console.error("[VoiceAgent] Failed to trigger call:", error);
                return { success: false, error };
            }
        });
    }
}
exports.voiceAgent = new VoiceAgentService();

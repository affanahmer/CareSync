import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { Button } from '../../components/ui/Button';
import { PhoneOff, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { useToast } from '../../components/ui/Toast';

const TelemedicineRoom = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [stream, setStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    // 1. Setup Socket
    socketRef.current = io('http://localhost:5000');
    
    // 2. Setup Media Devices
    const setupMedia = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setStream(mediaStream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = mediaStream;
        }

        // 3. Join Room
        socketRef.current.emit('join-room', roomId);

        // 4. Setup WebRTC PeerConnection
        const configuration = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
        const peerConnection = new RTCPeerConnection(configuration);
        peerConnectionRef.current = peerConnection;

        // Add local tracks to peer connection
        mediaStream.getTracks().forEach(track => {
          peerConnection.addTrack(track, mediaStream);
        });

        // Listen for remote tracks
        peerConnection.ontrack = (event) => {
          if (!remoteStream) {
            setRemoteStream(event.streams[0]);
            if (remoteVideoRef.current) {
              remoteVideoRef.current.srcObject = event.streams[0];
            }
          }
        };

        // Handle ICE candidates
        peerConnection.onicecandidate = (event) => {
          if (event.candidate) {
            socketRef.current.emit('ice-candidate', { roomId, candidate: event.candidate });
          }
        };

        // 5. Socket Listeners
        socketRef.current.on('user-connected', async () => {
          // Send offer
          const offer = await peerConnection.createOffer();
          await peerConnection.setLocalDescription(offer);
          socketRef.current.emit('offer', { roomId, offer });
        });

        socketRef.current.on('offer', async (data) => {
          await peerConnection.setRemoteDescription(new RTCSessionDescription(data.offer));
          const answer = await peerConnection.createAnswer();
          await peerConnection.setLocalDescription(answer);
          socketRef.current.emit('answer', { roomId, answer });
        });

        socketRef.current.on('answer', async (data) => {
          if (!peerConnection.currentRemoteDescription) {
            await peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer));
          }
        });

        socketRef.current.on('ice-candidate', async (data) => {
          try {
            await peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
          } catch (e) {
            console.error('Error adding ice candidate', e);
          }
        });

      } catch (err) {
        addToast({ type: 'error', title: 'Media Error', description: 'Could not access camera/microphone.' });
      }
    };

    setupMedia();

    return () => {
      // Cleanup
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (peerConnectionRef.current) peerConnectionRef.current.close();
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [roomId]);

  const toggleMic = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setMicActive(audioTrack.enabled);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setVideoActive(videoTrack.enabled);
    }
  };

  const endCall = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col bg-gray-900 rounded-lg overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center bg-black">
        {/* Remote Video */}
        {remoteStream ? (
          <video 
            ref={remoteVideoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400 text-lg">Waiting for other participant to join...</div>
        )}

        {/* Local Video (PiP) */}
        <div className="absolute bottom-6 right-6 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700 shadow-xl z-10">
          <video 
            ref={localVideoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover transform scale-x-[-1]"
          />
          <div className="absolute bottom-1 left-2 text-xs text-white bg-black bg-opacity-50 px-2 py-0.5 rounded">You</div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="h-20 bg-gray-900 flex items-center justify-center space-x-6 border-t border-gray-800">
        <button 
          onClick={toggleMic}
          className={`p-4 rounded-full flex items-center justify-center transition-colors ${micActive ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
        >
          {micActive ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
        </button>
        
        <button 
          onClick={toggleVideo}
          className={`p-4 rounded-full flex items-center justify-center transition-colors ${videoActive ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
        >
          {videoActive ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
        </button>
        
        <button 
          onClick={endCall}
          className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors shadow-lg shadow-red-900/50"
        >
          <PhoneOff className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default TelemedicineRoom;

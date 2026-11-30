import React, { useState, useEffect, useRef } from 'react';

export function WebcamStream({ isVideoMode = true, candidateName = "Rahul Sharma", videoRef: externalVideoRef }) {
  const internalVideoRef = useRef(null);
  const videoRef = externalVideoRef || internalVideoRef;
  const streamRef = useRef(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);

  // Attach the live stream to the <video> element whenever both exist.
  const attachStream = () => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (video && stream && video.srcObject !== stream) {
      video.srcObject = stream;
      video.play().catch(() => {});
    }
  };

  useEffect(() => {
    let cancelled = false;
    let stream = null;

    async function initCamera() {
      if (!isVideoMode || !cameraActive) {
        setHasCameraPermission(false);
        return;
      }
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
            audio: false
          });
          if (cancelled) {
            stream.getTracks().forEach(track => track.stop());
            return;
          }
          streamRef.current = stream;
          attachStream();
          setHasCameraPermission(true);
        }
      } catch (err) {
        console.log("Webcam access fallback to clean simulated telemetry view.", err);
        setHasCameraPermission(false);
      }
    }

    initCamera();

    return () => {
      cancelled = true;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (streamRef.current === stream) {
        streamRef.current = null;
      }
    };
  }, [isVideoMode, cameraActive, videoRef]);

  // If the <video> element remounts after the stream is ready (for
  // example the camera was toggled off and back on), re-attach it.
  useEffect(() => {
    if (hasCameraPermission) attachStream();
  }, [hasCameraPermission, videoRef]);

  const toggleCamera = () => {
    setCameraActive(!cameraActive);
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'RS';
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      aspectRatio: '16/10',
      backgroundColor: '#0F172A',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {cameraActive ? (
        <>
          {/* The <video> must stay mounted while the camera is on: the
              stream is attached to it as soon as permission is granted.
              Hiding it with CSS until the stream is ready keeps the
              placeholder visible meanwhile without unmounting it. */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)', display: hasCameraPermission ? 'block' : 'none' }}
          />
          {!hasCameraPermission && (
        // Minimalist Clean Telemetry & Candidate Stream Box without external images
        <div style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1E293B',
          color: '#FFFFFF',
          padding: '1.5rem'
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: '#334155',
            border: '2px solid #64748B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: 800,
            color: '#F8FAFC',
            marginBottom: '0.75rem'
          }}>
            {getInitials(candidateName)}
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#F1F5F9' }}>
            {candidateName}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '2px' }}>
            Candidate Video Feed Active
          </div>

          {/* Telemetry Tracking Frame */}
          <div style={{
            position: 'absolute',
            top: '15%',
            left: '25%',
            width: '50%',
            height: '60%',
            border: '1px dashed rgba(52, 211, 153, 0.5)',
            borderRadius: '12px',
            pointerEvents: 'none'
          }}>
            <span style={{
              position: 'absolute',
              top: '-10px',
              left: '8px',
              background: '#059669',
              color: '#FFFFFF',
              fontSize: '0.62rem',
              fontWeight: 700,
              padding: '1px 6px',
              borderRadius: '4px'
            }}>
              FACE LOCK: 98%
            </span>
          </div>
        </div>
          )}
        </>
      ) : (
        <div style={{ color: '#94A3B8', textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F1F5F9' }}>Camera Disabled</div>
          <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '2px' }}>Video feed turned off by candidate</div>
        </div>
      )}

      {/* HUD Badges */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(15, 23, 42, 0.85)',
        padding: '3px 8px',
        borderRadius: 'var(--radius-full)',
        color: '#FFFFFF',
        fontSize: '0.72rem',
        fontWeight: 700
      }}>
        <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: cameraActive ? '#10B981' : '#EF4444' }} />
        <span>LIVE FEED</span>
      </div>

      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px'
      }}>
        <button
          onClick={toggleCamera}
          style={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#FFFFFF',
            padding: '4px 10px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.75rem',
            fontWeight: 600
          }}
        >
          {cameraActive ? "Turn Off Cam" : "Turn On Cam"}
        </button>
      </div>

      {/* Footer Bar */}
      <div style={{
        position: 'absolute',
        bottom: '0',
        left: '0',
        right: '0',
        background: 'rgba(15, 23, 42, 0.9)',
        padding: '0.65rem 0.85rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#FFFFFF',
        fontSize: '0.75rem'
      }}>
        <div style={{ fontWeight: 600 }}>
          {candidateName} (Candidate)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94A3B8', fontSize: '0.7rem' }}>
          <span>Posture: <strong style={{ color: '#34D399' }}>Good</strong></span>
          <span>Eye-Gaze: <strong style={{ color: '#38BDF8' }}>88%</strong></span>
        </div>
      </div>
    </div>
  );
}

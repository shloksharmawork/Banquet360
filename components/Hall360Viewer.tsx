"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import '@photo-sphere-viewer/markers-plugin/index.css';

// Types for Multi-Scene Tour
export interface Scene {
    id: string;
    image: string;
    fallbackImage?: string;
    hotspots: { x: number, y: number, label: string, description: string }[];
    arrows: { x: number, y?: number, label: string, targetSceneId: string, direction?: string }[];
}

interface Hall360ViewerProps {
    initialScene: Scene;
    scenes?: Record<string, Scene>;
}

export default function Hall360Viewer({ initialScene, scenes = {} }: Hall360ViewerProps) {
    const [currentScene, setCurrentScene] = useState<Scene>(initialScene);
    const [displayImage, setDisplayImage] = useState(initialScene.image);
    const psvRef = useRef<any>(null);
    const scenesRef = useRef(scenes);

    useEffect(() => {
        scenesRef.current = scenes;
    }, [scenes]);

    useEffect(() => {
        if (initialScene) {
            setCurrentScene(initialScene);
            setDisplayImage(initialScene.image);
        }
    }, [initialScene]);

    // Verify image existence and switch to fallback if needed
    useEffect(() => {
        if (!displayImage) return;

        // If it's a local path, try to pre-load it
        if (displayImage.startsWith('/halls')) {
            const img = new Image();
            img.src = displayImage;
            img.onerror = () => {
                if (currentScene.fallbackImage) {
                    console.warn(`Local image not found: ${displayImage}. Switching to fallback.`);
                    setDisplayImage(currentScene.fallbackImage);
                }
            };
        }
    }, [displayImage, currentScene.fallbackImage]);

    const handleNavigate = (targetSceneId: string) => {
        const nextScene = scenesRef.current?.[targetSceneId];

        if (nextScene) {
            setCurrentScene(nextScene);
            setDisplayImage(nextScene.image);

            // Imperatively set the new panorama with a FULL URL to avoid path resolving issues
            if (psvRef.current) {
                // Ensure we have a clean path
                const imagePath = nextScene.image.startsWith('/') ? nextScene.image : `/${nextScene.image}`;
                const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${imagePath}` : nextScene.image;

                console.log("Navigating to:", fullUrl); // Debug log

                psvRef.current.setPanorama(fullUrl)
                    .then(() => {
                        console.log("Transition complete");
                    })
                    .catch((err: any) => console.error("Transition failed", err));
            }
        }
    };

    // Convert our data model to PhotoSphereViewer Markers
    const markers = useMemo(() => {
        // ... (this part is unchanged, verified in view_file)
        if (!currentScene) return [];

        const arrowMarkers = (currentScene.arrows || []).map((arrow, idx) => {
            // ... (unchanged)
            const x = Number(arrow.x ?? 50);
            const y = Number(arrow.y ?? 50);

            // Add tiny epsilon to avoid 0 being treated as falsy/missing by the library
            const EPSILON = 0.000001;
            const yaw = (((x / 100) * 2 * Math.PI) - Math.PI) + EPSILON;
            const pitch = ((Math.PI / 2) - (y / 100) * Math.PI) + EPSILON;

            const rotationClass = {
                'up': 'rotate-0',
                'down': 'rotate-180',
                'left': '-rotate-90',
                'right': 'rotate-90'
            }[arrow.direction || 'up'] || 'rotate-0';

            return {
                id: `arrow-${idx}`,
                position: { yaw, pitch },
                html: `
                    <div class="group cursor-pointer flex flex-col items-center">
                        <div class="relative w-16 h-16 border-2 border-white/50 rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:bg-white/20 hover:scale-110 transition-all duration-300 ${rotationClass}">
                            <div class="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-white/80 transform -translate-y-1"></div>
                        </div>
                        <div class="mt-3 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest uppercase text-white border border-white/20">
                            ${arrow.label}
                        </div>
                    </div>
                `,
                width: 100,
                height: 100,
                anchor: 'center center',
                data: { target: arrow.targetSceneId }
            };
        });
        // ... hotspots logic unchanged

        // Reconstruct return to match exact file structure but logic unchanged
        const hotspotMarkers = (currentScene.hotspots || []).map((hotspot, idx) => {
            const x = Number(hotspot.x ?? 50);
            const y = Number(hotspot.y ?? 50);

            const EPSILON = 0.000001;
            const yaw = (((x / 100) * 2 * Math.PI) - Math.PI) + EPSILON;
            const pitch = ((Math.PI / 2) - (y / 100) * Math.PI) + EPSILON;

            return {
                id: `hotspot-${idx}`,
                position: { yaw, pitch },
                html: `
                     <div class="group relative">
                         <div class="w-8 h-8 bg-purple-500/30 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-purple-500/60 cursor-pointer shadow-[0_0_20px_rgba(199,164,255,0.4)] hover:scale-125 transition-transform">
                             <div class="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                         </div>
                         <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 bg-black/60 backdrop-blur-xl p-4 rounded-xl border border-white/10 hidden group-hover:block text-left z-50">
                             <h5 class="text-sm font-bold text-white mb-1">${hotspot.label}</h5>
                             <p class="text-xs text-white/70">${hotspot.description}</p>
                         </div>
                     </div>
                 `,
                width: 50,
                height: 50,
                anchor: 'center center'
            };
        });

        console.log("Generated Markers:", { arrowMarkers, hotspotMarkers });
        return [...arrowMarkers, ...hotspotMarkers];
    }, [currentScene]);

    const handleReady = (instance: any) => {
        psvRef.current = instance;
        const markersPlugin = instance.getPlugin(MarkersPlugin);
        if (markersPlugin) {
            markersPlugin.addEventListener('select-marker', ({ marker }: any) => {
                if (marker.data?.target) {
                    handleNavigate(marker.data.target);
                }
            });
        }
    };

    const plugins: any = useMemo(() => ([
        [MarkersPlugin, {
            markers: markers
        }]
    ]), [markers]);

    // Force markers update when scene changes (React wrapper might not handle plugin strict updates perfectly)
    useEffect(() => {
        if (psvRef.current) {
            const markersPlugin = psvRef.current.getPlugin(MarkersPlugin);
            if (markersPlugin) {
                markersPlugin.setMarkers(markers);
            }
        }
    }, [markers]);

    if (!currentScene) return <div className="w-full h-full flex items-center justify-center text-white/50">Loading Scene...</div>;

    return (
        <div className="w-full h-[600px] relative rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <ReactPhotoSphereViewer
                src={displayImage}
                height={'100%'}
                width={'100%'}
                container={""}
                plugins={plugins}
                onReady={handleReady}
                defaultZoomLvl={10}
                navbar={['zoom', 'fullscreen']}
            />

            {/* Overlay for "Live 360" */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-2 rounded-full border border-white/20 text-xs font-bold tracking-widest text-white/80 flex items-center gap-2 pointer-events-none z-10">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                LIVE 360° TOUR
            </div>

            {/* Hint if local image is probably missing */}
            <div className="absolute top-6 left-6 z-20 text-[10px] text-white/40 italic">
                {displayImage.startsWith('/halls') ? "Source: Local File" : "Source: Fallback Preview"}
            </div>
        </div>
    );
}

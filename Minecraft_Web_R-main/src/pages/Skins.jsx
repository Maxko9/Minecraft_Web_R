import { useEffect, useRef } from 'react';
import * as skinview3d from 'skinview3d';

const SKINS_DATA = [
    { id: 1, name: 'Knight', fileName: 'white-knight.png' },
    { id: 2, name: 'Creeper', fileName: 'creeper.png' },
    { id: 3, name: 'Zombie', fileName: 'zombie.png' },
    { id: 4, name: 'Space_marine', fileName: 'spacemarine.png' },
    { id: 5, name: 'Waltuh', fileName: 'waltuh.png' },
    { id: 6, name: 'Komando', fileName: 'comando.png' },
    { id: 7, name: 'Wood', fileName: 'wud.png' },
    { id: 8, name: 'RBG', fileName: 'rbg.png' },
    { id: 9, name: 'Mekáč', fileName: 'mcedonald.png' },
    { id: 10, name: 'Kfc', fileName: 'kfc.png' },
    { id: 11, name: 'Jokerinou', fileName: 'joker.png' },
    { id: 12, name: 'Cookie', fileName: 'cokie.png' },
];

function SkinCard({ name, fileName }) {
    const canvasRef = useRef(null);
    const skinPath = `src/assets/skins/${fileName}`;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const viewer = new skinview3d.SkinViewer({
            canvas: canvas,
            width: 190,
            height: 250,
            skin: skinPath,
        });

        viewer.animation = new skinview3d.WalkingAnimation();
        viewer.animation.speed = 0.5;

        const observer = new IntersectionObserver(
            ([entry]) => {
                viewer.renderPaused = !entry.isIntersecting;
            },
            { rootMargin: '100px' }
        );

        observer.observe(canvas);

        return () => {
            observer.disconnect();
            viewer.dispose();
        };
    }, [skinPath]);

    return (
        <div className="minecraft-card skin-item-card">
            <h3>{name}</h3>

            {/* 3D náhled skinu (dá se jím otáčet myší) */}
            <canvas ref={canvasRef} className="skin-canvas" />

            {/* Tlačítko stáhnout s ikonou */}
            <a href={skinPath} download={fileName} className="download-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Stáhnout skin
            </a>
        </div>
    );
}

export default function Skins() {
    return (
        <div className="container-skins">
            <h1>Stahování skinů</h1>
            <p>Tady budou k dispozici ke stažení skiny.</p>

            {/* Mřížka obdélníčků (využívá tvoji třídu card-grid) */}
            <div className="card-grid">
                {SKINS_DATA.map((skin) => (
                    <SkinCard
                        key={skin.id}
                        name={skin.name}
                        fileName={skin.fileName}
                    />
                ))}
            </div>
        </div>
    );
}
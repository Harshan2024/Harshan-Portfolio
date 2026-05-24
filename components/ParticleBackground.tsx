"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export function ParticleBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (mounted) {
        setReady(true);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      detectRetina: true,
      fpsLimit: 60,
      background: { color: "transparent" },
      particles: {
        number: {
          value: 14,
          density: {
            enable: true,
            width: 1200,
            height: 900
          }
        },
        color: {
          value: ["#00D9FF", "#7C3AED", "#FFFFFF"]
        },
        opacity: {
          value: { min: 0.06, max: 0.16 }
        },
        size: {
          value: { min: 1, max: 2.2 }
        },
        links: {
          enable: true,
          distance: 150,
          color: "#00D9FF",
          opacity: 0.035,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.18,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out"
          }
        }
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "repulse"
          },
          resize: {
            enable: true
          }
        },
        modes: {
          repulse: {
            distance: 86,
            duration: 0.45,
            speed: 0.45
          }
        }
      },
      responsive: [
        {
          maxWidth: 768,
          options: {
            fpsLimit: 45,
            particles: {
              number: { value: 0 },
              links: { enable: false },
              move: { speed: 0.1 }
            },
            interactivity: {
              events: {
                onHover: { enable: false }
              }
            }
          }
        }
      ]
    }),
    []
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#f6f7fb]" />
      <div className="aurora-field absolute inset-0" />
      <div className="absolute inset-0 bg-premium-radial" />
      <div className="grid-mask absolute inset-0 opacity-45" />
      {ready ? <Particles id="portfolio-particles" className="absolute inset-0" options={options} /> : null}
    </div>
  );
}

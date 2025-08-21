import React from 'react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const HeartParticles = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: {
            value: 'transparent',
          },
        },
        fullScreen: {
          enable: false,
          zIndex: 0,
        },
        particles: {
          number: {
            value: 20,
          },
          shape: {
            type: 'image',
            image: {
              src: '/icons/rose.png', // Ganti dengan ikon love/bunga lokalmu
              width: 20,
              height: 20,
            },
          },
          size: {
            value: 20,
            random: true,
          },
          opacity: {
            value: 0.6,
            random: true,
          },
          move: {
            enable: true,
            speed: 1,
            direction: 'bottom',
            outModes: {
              default: 'out',
            },
          },
        },
      }}
    />
  );
};

export default HeartParticles;
